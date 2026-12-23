import { songs, songOrder, visibleSongOrder, levels, defaults, latest, repeatTarget, nextSong, captions } from './playlist.js?build=__VERSION__';

const key = 'know-your-attention.playlist.v1';
const resumeKey = 'know-your-attention.playlist.resume.v1';
const resumeMaxAge = 30 * 60 * 1000;
const byId = id => document.getElementById(id);
const ui = Object.fromEntries([...document.querySelectorAll('[id]')].map(node => [node.id, node]));

let data = {
  settings: structuredClone(defaults),
  cursor: { index: 0, round: 1, completed: 0 },
  lastRound: {},
  history: [],
};
let storageError = false;
try {
  const saved = localStorage.getItem(key);
  if (saved) data = JSON.parse(saved);
} catch {
  storageError = true;
}
data.settings = { ...defaults, ...data.settings };

let phase = 'idle';
let player;
let playerReady = false;
let playRequest = 0;
let apiPromise;
let deadline = 0;
let pendingMinutes = data.settings.minutes;
let switchingAt = 0;
let loadTimeout = 0;
let hasStartedPass = false;
let bonus = false;
let feedbackClosed = false;
let html5RecoveryAttempts = 0;
let questionAnswer;
let verified = false;
let captionLanguage = 'en';
let lastCaptionKey = '';
let resumePosition;
let lastResumeSave = 0;
let cssFullscreenActive = false;
const unavailable = new Set();
const playerErrorText = {
  2: '视频参数无效，当前视频地址无法解析。',
  5: 'YouTube HTML5 播放器无法在当前浏览器继续播放。',
  100: '视频不存在、已删除或已设为私密。',
  101: '视频作者不允许在外部网站嵌入播放。',
  150: '视频作者不允许在外部网站嵌入播放。',
  153: 'YouTube 没有收到有效的来源标识，可能与浏览器隐私策略或网络拦截有关。',
};
const song = () => songs[data.cursor.index];
const due = () => deadline && Date.now() >= deadline;

try {
  captionLanguage = localStorage.getItem('know-your-attention.caption-language') === 'zh' ? 'zh' : 'en';
} catch {}

try {
  const saved = JSON.parse(localStorage.getItem(resumeKey) || 'null');
  if (saved && typeof saved.id === 'string' && Number.isFinite(saved.seconds) && Number.isFinite(saved.savedAt)
    && Date.now() - saved.savedAt < resumeMaxAge && saved.seconds > 2) {
    resumePosition = saved;
  } else {
    localStorage.removeItem(resumeKey);
  }
} catch {}

function clearResumePosition() {
  resumePosition = undefined;
  lastResumeSave = 0;
  try { localStorage.removeItem(resumeKey); } catch {}
}

function saveResumePosition(force = false, currentTime = NaN) {
  if (!player || !['loading', 'playing', 'blocked'].includes(phase)) return;
  const now = Date.now();
  if (!force && now - lastResumeSave < 1000) return;
  let seconds;
  if (Number.isFinite(currentTime)) seconds = currentTime;
  else {
    try { seconds = Number(player.getCurrentTime?.()); } catch { return; }
  }
  if (!Number.isFinite(seconds) || seconds <= 2) return;
  const next = { id: song().id, seconds, savedAt: now };
  resumePosition = next;
  lastResumeSave = now;
  try { localStorage.setItem(resumeKey, JSON.stringify(next)); } catch {}
}

function takeResumeStart(id) {
  if (!resumePosition || resumePosition.id !== id || Date.now() - resumePosition.savedAt >= resumeMaxAge) {
    if (resumePosition && resumePosition.id === id) clearResumePosition();
    return 0;
  }
  const seconds = Math.max(0, Math.floor(resumePosition.seconds));
  clearResumePosition();
  return seconds;
}

function loadCurrentVideo(target) {
  const startSeconds = takeResumeStart(song().id);
  target.loadVideoById(startSeconds > 0 ? { videoId: song().id, startSeconds } : song().id);
}

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    storageError = false;
  } catch {
    storageError = true;
  }
  ui.status.textContent = storageError ? '浏览器暂时无法保存设置和反馈。' : '';
}

function renderQueue() {
  const order = visibleSongOrder(data.library);
  ui.total.textContent = `${order.length} 首`;
  ui.songs.replaceChildren(...order.map(index => {
    const { id, title } = songs[index];
    const row = document.createElement('li');
    const rating = latest(data.history, id);
    let content = row;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'song-select';
    button.dataset.songIndex = String(index);
    button.textContent = title;
    row.append(button);
    content = button;
    if (index === data.cursor.index) row.setAttribute('aria-current', 'true');
    if (rating !== undefined) {
      const detail = document.createElement('small');
      const best = data.history.reduce((max, record) => record.id === id ? Math.max(max, record.level) : max, 0);
      const label = (prefix, level) => {
        const span = document.createElement('span');
        span.className = `level-${level}`;
        span.textContent = `${prefix} ${levels[level]}`;
        return span;
      };
      detail.append(label('最近', rating), ' · ', label('最佳', best));
      content.append(detail);
    }
    return row;
  }));
  if (!order.length) {
    const empty = document.createElement('p');
    empty.textContent = '所有歌曲已隐藏，可在设置 → 更多设置中恢复。';
    ui.songs.append(empty);
  }
}

function selectSong(index) {
  if (phase === 'gate') return;
  if (due()) return openGate();
  if (phase === 'idle') {
    pendingMinutes = data.settings.minutes;
    unavailable.clear();
  }
  clearResumePosition();
  unavailable.delete(songs[index].id);
  html5RecoveryAttempts = 0;
  data.cursor = { index, round: data.cursor.round, completed: 0 };
  bonus = false;
  save();
  playPass();
}

// Tap handling is delegated to `document` in the capture phase so a single
// listener survives queue re-renders and keeps working even when a HarmonyOS
// WebView stops synthesizing `click` on per-button listeners after the YouTube
// iframe has been interacted with. pointerup + touchend + click cover modern,
// legacy, and keyboard/mouse paths; a short window dedupes the follow-up click.
let lastQueueSelection = 0;
let queueGesture;

function queuePoint(event) {
  const point = event.touches?.[0] || event.changedTouches?.[0] || event;
  return { x: Number(point.clientX) || 0, y: Number(point.clientY) || 0 };
}

function queuePressStart(event) {
  const button = event.target.closest?.('.song-select');
  if (!button) return;
  const { x, y } = queuePoint(event);
  queueGesture = { button, x, y, moved: false };
}

function queuePressMove(event) {
  if (!queueGesture) return;
  const { x, y } = queuePoint(event);
  if (Math.hypot(x - queueGesture.x, y - queueGesture.y) > 10) queueGesture.moved = true;
}

function queueSelection(event) {
  if (event.type === 'pointerup' && event.button !== 0) return;
  if (queueGesture && (event.type === 'pointerup' || event.type === 'touchend')) {
    const { x, y } = queuePoint(event);
    if (Math.hypot(x - queueGesture.x, y - queueGesture.y) > 10) queueGesture.moved = true;
  }
  if (queueGesture?.moved) {
    lastQueueSelection = Date.now();
    queueGesture = undefined;
    return;
  }
  const button = event.target.closest?.('.song-select');
  if (!button) return;
  queueGesture = undefined;
  const now = Date.now();
  if (now - lastQueueSelection < 500) return;
  lastQueueSelection = now;
  selectSong(Number(button.dataset.songIndex));
}

function renderTrack() {
  ui.track.textContent = song().title;
  const target = repeatTarget(data, song().id);
  const current = Math.min(data.cursor.completed + 1, target);
  ui.repetition.textContent = bonus ? '加播一遍' : `第 ${current} 遍 / 共 ${target} 遍`;
  renderQueue();
  renderCaptions();
}

function showStage(message, { start = '', next = false, replay = false } = {}) {
  ui['player-shell'].hidden = true;
  ui['stage-message'].hidden = false;
  ui.feedback.hidden = true;
  ui.message.textContent = message;
  ui.start.hidden = !start;
  ui.start.textContent = start;
  ui.next.hidden = !next;
  ui.replay.hidden = !replay;
}

function showPlayerError(message, { code = '', canRetry = true } = {}) {
  const dialog = ui['player-error'];
  if (!dialog?.showModal) return;
  const reason = code && playerErrorText[code] ? playerErrorText[code] : message;
  ui['player-error-message'].textContent = code ? `${reason}（错误码 ${code}）` : reason;
  ui['player-error-detail'].textContent = code === '5'
    ? '通常不需要刷新页面，系统会先自动重连；如果仍无法播放，请点击“仅重试播放器”。'
    : code === '101' || code === '150'
      ? '刷新页面无法解除嵌入限制，请点击“关闭提示”后跳过这首。'
      : code === '100'
        ? '刷新页面无法恢复已删除或私密视频，请点击“关闭提示”后跳过这首。'
        : '可以先点击“仅重试播放器”；只有重试后仍然失败时，再考虑刷新页面。';
  ui['player-error-retry'].hidden = !canRetry;
  if (!dialog.open) {
    try { dialog.showModal(); } catch {}
  }
}

function closePlayerError() {
  if (ui['player-error']?.open) ui['player-error'].close();
}

function renderCaptions(currentTime = -1) {
  const lines = captions[song().id];
  if (!lines) {
    lastCaptionKey = '';
    ui.captions.hidden = true;
    ui.fullscreen.hidden = false;
    ui.fullscreen.textContent = '全屏播放（暂无字幕）';
    ui['fullscreen-caption'].replaceChildren();
    ui.captions.replaceChildren();
    return;
  }
  ui.captions.hidden = false;
  ui.fullscreen.hidden = false;
  ui.fullscreen.textContent = '全屏播放 + 字幕';
  if (ui.captions.childElementCount !== lines.length) {
    ui.captions.replaceChildren(...lines.map(line => {
      const item = document.createElement('div');
      item.className = 'caption-line';
      const time = document.createElement('time');
      time.textContent = `${Math.floor(line.start / 60)}:${String(line.start % 60).padStart(2, '0')}`;
      const ja = document.createElement('strong');
      ja.textContent = line.ja;
      const en = document.createElement('span');
      en.textContent = line[captionLanguage] || line.en;
      item.append(time, ja, en);
      return item;
    }));
  }
  [...ui.captions.children].forEach((item, index) => {
    const translation = item.querySelector('span');
    if (translation) translation.textContent = lines[index][captionLanguage] || lines[index].en;
  });
  let activeIndex = -1;
  [...ui.captions.children].forEach((item, index) => {
    const active = currentTime >= lines[index].start && currentTime < lines[index].end;
    if (active) activeIndex = index;
    if (active) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  });
  const active = lines[activeIndex];
  const captionKey = `${song().id}:${activeIndex}`;
  if (active && captionKey !== lastCaptionKey && !nativeFullscreenElement() && !ui['player-shell'].classList.contains('caption-mode')) {
    const activeItem = ui.captions.children[activeIndex];
    activeItem?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }
  lastCaptionKey = captionKey;
  ui['fullscreen-caption'].replaceChildren();
  if (active) {
    const ja = document.createElement('strong');
    ja.textContent = active.ja;
    const en = document.createElement('span');
    en.textContent = active[captionLanguage] || active.en;
    ui['fullscreen-caption'].append(ja, en);
  }
}

function setCaptionLanguage(language) {
  captionLanguage = language === 'zh' ? 'zh' : 'en';
  try { localStorage.setItem('know-your-attention.caption-language', captionLanguage); } catch {}
  for (const button of document.querySelectorAll('[data-caption-language]')) {
    const selected = button.dataset.captionLanguage === captionLanguage;
    button.setAttribute('aria-pressed', String(selected));
  }
  renderCaptions(Number(player?.getCurrentTime?.()) || -1);
}

function updateClock(now = Date.now()) {
  const seconds = deadline ? Math.max(0, Math.ceil((deadline - now) / 1000)) : pendingMinutes * 60;
  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  if (ui.clock.value !== clock) ui.clock.value = clock;
}

function leaveVideoFullscreen() {
  cssFullscreenActive = false;
  ui['player-shell'].classList.remove('caption-mode');
  const fullscreen = document.fullscreenElement || document.webkitFullscreenElement;
  if (!fullscreen || !ui['player-shell'].contains(fullscreen)) return;
  const exit = document.exitFullscreen || document.webkitExitFullscreen;
  if (exit) Promise.resolve(exit.call(document)).catch(() => {});
}

function nativeFullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement;
}

function leaveCaptionMode() {
  cssFullscreenActive = false;
  const fullscreen = nativeFullscreenElement();
  const exit = document.exitFullscreen || document.webkitExitFullscreen;
  if (fullscreen && exit) Promise.resolve(exit.call(document)).catch(() => {});
  ui['player-shell'].classList.remove('caption-mode');
}

function enterCaptionMode() {
  cssFullscreenActive = true;
  ui['player-shell'].classList.add('caption-mode');
  renderCaptions(Number(player?.getCurrentTime?.()) || -1);
}

function syncFullscreenState() {
  const fullscreen = nativeFullscreenElement();
  if (cssFullscreenActive) {
    if (fullscreen && fullscreen !== ui['player-shell'] && ui['player-shell'].contains(fullscreen)) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) Promise.resolve(exit.call(document)).catch(() => {});
    }
    return;
  }
  if (fullscreen && fullscreen !== ui['player-shell'] && ui['player-shell'].contains(fullscreen) && useCssFullscreen()) {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) Promise.resolve(exit.call(document)).catch(() => {});
    enterCaptionMode();
    return;
  }
  // A YouTube iframe can request its own fullscreen mode. Do not leave our
  // CSS fallback layer covering it, otherwise the default YouTube zoom/exit
  // control cannot return the page to its normal size on tablet browsers.
  if (fullscreen && fullscreen !== ui['player-shell'] && ui['player-shell'].contains(fullscreen)) {
    ui['player-shell'].classList.remove('caption-mode');
  }
}

function useCssFullscreen() {
  const ua = navigator.userAgent || '';
  const tabletBrowser = /Android|HarmonyOS|HUAWEI|HuaweiBrowser|ArkWeb|iPad|iPhone/i.test(ua);
  const touchDevice = navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
  return tabletBrowser || (touchDevice && Math.min(window.innerWidth, window.innerHeight) < 1100);
}

function loadApi() {
  if (window.YT?.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timer = setTimeout(fail, 12000);
    function fail() {
      clearTimeout(timer);
      script.remove();
      reject(new Error('YouTube 播放器加载失败'));
    }
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timer);
      resolve();
    };
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = fail;
    document.head.append(script);
  }).catch(error => {
    apiPromise = undefined;
    throw error;
  });
  return apiPromise;
}

async function playPass() {
  if (due()) return openGate();
  if (!visibleSongOrder(data.library).includes(data.cursor.index)) return advance();
  const request = ++playRequest;
  phase = 'loading';
  hasStartedPass = false;
  feedbackClosed = false;
  renderTrack();
  ui.feedback.hidden = true;
  ui.start.hidden = true;
  ui['stage-message'].hidden = true;
  ui['player-shell'].hidden = false;
  try {
    await loadApi();
    if (request !== playRequest || phase !== 'loading') return;
    if (due()) return openGate();
    clearTimeout(loadTimeout);
    loadTimeout = setTimeout(() => {
      if (phase === 'loading') handleError('加载超时，请重试或跳到下一首。', false, 'timeout');
    }, 18000);
    if (player) {
      if (playerReady) loadCurrentVideo(player);
      return;
    }
    player = new window.YT.Player('player', {
      videoId: song().id,
      playerVars: { playsinline: 1, rel: 0, origin: location.origin },
      events: {
        onReady: ({ target }) => {
          playerReady = true;
          if (phase === 'loading' && !due()) loadCurrentVideo(target);
        },
        onStateChange: playerState,
        onAutoplayBlocked: () => {
          if (phase !== 'loading') return;
          clearTimeout(loadTimeout);
          phase = 'blocked';
          ui.status.textContent = '请点击视频上的播放按钮继续。';
        },
        onError: ({ data: code }) => {
          if (Number(code) === 5) return handleHtml5Error();
          handleError(`这首暂时无法嵌入播放（${code}）。`, true, String(code));
        },
      },
    });
  } catch {
    if (request !== playRequest || phase !== 'loading') return;
    handleError('YouTube 播放器加载失败，请检查网络后重试。', false, 'load');
  }
}

function resetPlayer() {
  clearTimeout(loadTimeout);
  const oldPlayer = player;
  player = undefined;
  playerReady = false;
  try { oldPlayer?.destroy?.(); } catch {}
  const mount = document.createElement('div');
  mount.id = 'player';
  ui['player-shell'].replaceChildren(mount);
}

function handleHtml5Error() {
  if (!['loading', 'playing', 'blocked'].includes(phase)) return;
  saveResumePosition(true);
  html5RecoveryAttempts++;
  resetPlayer();
  phase = 'error';
  hasStartedPass = false;
  // HarmonyOS browsers occasionally leave the YouTube HTML5 iframe in a bad
  // state after several tracks. Rebuilding it is more reliable than reusing it.
  const retryAutomatically = html5RecoveryAttempts <= 2;
  showStage(retryAutomatically ? '播放器正在重新连接…' : '播放器连接中断，请点击重试。', {
    start: retryAutomatically ? '' : '重试',
  });
  showPlayerError('播放器连接中断。', { code: '5' });
  if (retryAutomatically) {
    setTimeout(() => {
      if (phase === 'error') playPass();
    }, 500);
  }
}

function handleError(message, canSkip = false, code = '') {
  if (!['loading', 'playing', 'blocked'].includes(phase)) return;
  clearTimeout(loadTimeout);
  phase = 'error';
  player?.stopVideo?.();
  // An iframe that never reported readiness cannot accept another load command.
  if (player && !playerReady) resetPlayer();
  if (canSkip) unavailable.add(song().id);
  showStage(message, { start: '重试', next: canSkip });
  showPlayerError(message, { code, canRetry: code !== '101' && code !== '150' && code !== '100' });
  if (due()) openGate();
}

function playerState({ data: state, target }) {
  if (state === 1) {
    closePlayerError();
    if (!['playing', 'loading', 'blocked'].includes(phase)) {
      target.stopVideo();
      return;
    }
    if (due() && !hasStartedPass) return openGate();
    clearTimeout(loadTimeout);
    if (!deadline) deadline = Date.now() + pendingMinutes * 60000;
    phase = 'playing';
    html5RecoveryAttempts = 0;
    hasStartedPass = true;
    ui.status.textContent = storageError ? '浏览器暂时无法保存设置和反馈。' : '';
    updateClock();
  }
  if (state === 0 && phase === 'playing' && hasStartedPass) completePass();
}

function completePass() {
  clearResumePosition();
  leaveVideoFullscreen();
  const { cursor, lastRound } = data;
  cursor.completed++;
  const finished = bonus || cursor.completed >= repeatTarget(data, song().id);
  bonus = false;
  if (finished) lastRound[song().id] = cursor.round;
  save();
  if (due()) return openGate();
  if (!finished) {
    ui.status.textContent = '正在准备下一遍。';
    return playPass();
  }

  phase = 'switching';
  switchingAt = Date.now() + 5000;
  showSwitch(5);
}

function showSwitch(seconds) {
  const upcoming = nextSong(data, unavailable);
  const label = upcoming ? `${seconds} 秒后播放《${songs[upcoming.index].title}》` : '歌单中暂时没有可播放的曲目。';
  if (ui.message.textContent !== label) showStage(label, { next: !!upcoming, replay: true });
}

function advance() {
  if (due()) return openGate();
  const next = nextSong(data, unavailable);
  if (!next) {
    phase = 'idle';
    deadline = 0;
    showStage('歌单中暂时没有可播放的曲目。', { start: '重新尝试' });
    return;
  }
  data.cursor = next;
  bonus = false;
  save();
  playPass();
}

function resumeQueue() {
  if (bonus) return playPass();
  const { cursor, lastRound } = data;
  if (lastRound[song().id] === cursor.round) return advance();
  playPass();
}

function openGate() {
  if (phase === 'gate') return;
  phase = 'gate';
  clearTimeout(loadTimeout);
  hasStartedPass = false;
  player?.stopVideo?.();
  updateClock();
  showStage('本次播放时间到了。');
  for (const id of ['settings', 'history']) if (ui[id].open) ui[id].close();

  const left = 2 + Math.floor(Math.random() * 8);
  const right = 2 + Math.floor(Math.random() * 8);
  questionAnswer = left * right;
  verified = false;
  ui.question.textContent = `${left} × ${right} = ?`;
  ui['answer-form'].reset();
  ui['extend-form'].reset();
  ui['answer-error'].textContent = '';
  ui['answer-form'].hidden = false;
  ui['extend-form'].hidden = true;
  ui.gate.showModal();
  ui['answer-form'].elements.answer.focus();
}

function extend(minutes) {
  if (phase !== 'gate' || !verified || !Number.isInteger(minutes) || minutes < 1 || minutes > 180) return;
  deadline = Date.now() + minutes * 60000;
  phase = 'idle';
  ui.gate.close();
  resumeQueue();
}

function tick() {
  const now = Date.now();
  updateClock(now);
  if (phase === 'gate' || phase === 'idle') return;
  if (due() && !(phase === 'playing' && hasStartedPass)) return openGate();
  if (phase === 'switching') {
    if (now >= switchingAt) advance();
    else showSwitch(Math.ceil((switchingAt - now) / 1000));
  }
  let currentTime = NaN;
  if (['loading', 'playing', 'blocked'].includes(phase) && player) {
    try { currentTime = Number(player.getCurrentTime?.()); } catch {}
  }
  if (phase === 'playing' && !feedbackClosed && player?.getPlayerState() === 1) {
    const duration = player.getDuration();
    const remaining = duration - currentTime;
    const showFeedback = duration > 0 && remaining <= 10 && remaining > 0;
    ui.feedback.hidden = !showFeedback;
    if (showFeedback) leaveVideoFullscreen();
  }
  // HarmonyOS WebView and some iPad WebKit versions occasionally report -1
  // from getPlayerState() while the iframe is visibly playing. The clock is
  // still available, so use currentTime directly to keep the local captions
  // highlighted instead of coupling subtitles to the state callback.
  if (['loading', 'playing', 'blocked'].includes(phase) && player) {
    saveResumePosition(false, currentTime);
    if (Number.isFinite(currentTime)) renderCaptions(currentTime);
  }
}

for (const event of ['pagehide', 'beforeunload']) {
  window.addEventListener(event, () => saveResumePosition(true), { passive: true });
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveResumePosition(true);
});

ui.start.onclick = () => {
  if (phase === 'error') {
    unavailable.delete(song().id);
    return playPass();
  }
  if (phase !== 'idle') return;
  pendingMinutes = data.settings.minutes;
  unavailable.clear();
  resumeQueue();
};
ui.next.onclick = () => advance();
ui.replay.onclick = () => {
  if (phase !== 'switching') return;
  if (due()) return openGate();
  bonus = true;
  playPass();
};
ui.fullscreen.onclick = async () => {
  const shell = ui['player-shell'];
  try {
    if (useCssFullscreen()) {
      if (shell.classList.contains('caption-mode')) return leaveCaptionMode();
      const fullscreen = nativeFullscreenElement();
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (fullscreen && exit) {
        try { await exit.call(document); } catch {}
      }
      enterCaptionMode();
    } else if (nativeFullscreenElement()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      await exit?.call(document);
      shell.classList.remove('caption-mode');
    } else if (shell.classList.contains('caption-mode')) {
      leaveCaptionMode();
    } else {
      const enter = shell.requestFullscreen || shell.webkitRequestFullscreen;
      if (!enter) {
        shell.classList.add('caption-mode');
        renderCaptions(Number(player?.getCurrentTime?.()) || -1);
        return;
      }
      await enter.call(shell);
      // Some tablet browsers expose the WebKit method but silently refuse
      // element fullscreen. Keep the feature usable with a CSS viewport mode.
      setTimeout(() => {
        if (!nativeFullscreenElement()) {
          shell.classList.add('caption-mode');
          renderCaptions(Number(player?.getCurrentTime?.()) || -1);
        }
      }, 350);
    }
  } catch {
    shell.classList.add('caption-mode');
    renderCaptions(Number(player?.getCurrentTime?.()) || -1);
  }
};
ui['fullscreen-exit'].onclick = () => leaveCaptionMode();
for (const event of ['fullscreenchange', 'webkitfullscreenchange']) {
  document.addEventListener(event, syncFullscreenState);
}

ui['dismiss-feedback'].onclick = () => {
  feedbackClosed = true;
  ui.feedback.hidden = true;
};
for (const button of ui.feedback.querySelectorAll('[data-level]')) {
  button.onclick = () => {
    if (phase !== 'playing' || feedbackClosed) return;
    data.history.push({ id: song().id, level: Number(button.dataset.level), at: Date.now() });
    save();
    ui['dismiss-feedback'].click();
    renderTrack();
  };
}

let libraryDraft;
let libraryDrag;

function moveLibrarySong(id, targetId, before = true) {
  const order = libraryDraft.order;
  const from = order.indexOf(id);
  const to = order.indexOf(targetId);
  if (from < 0 || to < 0 || from === to) return;
  order.splice(from, 1);
  order.splice(order.indexOf(targetId) + (before ? 0 : 1), 0, id);
}

function renderSongManager() {
  ui['song-manager'].replaceChildren(...libraryDraft.order.map(id => {
    const track = songs.find(item => item.id === id);
    const hidden = libraryDraft.hidden.includes(id);
    const row = document.createElement('li');
    row.dataset.id = id;
    row.className = hidden ? 'managed-song is-hidden' : 'managed-song';
    const handle = document.createElement('button');
    handle.type = 'button';
    handle.className = 'song-drag';
    handle.textContent = '⠿';
    handle.setAttribute('aria-label', `拖动排序：${track.title}，也可按上下方向键移动`);
    handle.onkeydown = event => {
      if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      const index = libraryDraft.order.indexOf(id);
      const target = libraryDraft.order[index + (event.key === 'ArrowUp' ? -1 : 1)];
      if (!target) return;
      moveLibrarySong(id, target);
      renderSongManager();
      [...ui['song-manager'].children].find(item => item.dataset.id === id)?.querySelector('button').focus();
    };
    handle.onpointerdown = event => {
      if (event.button !== 0) return;
      libraryDrag = { id, pointerId: event.pointerId, handle, targetId: undefined, before: true };
      handle.setPointerCapture(event.pointerId);
      row.classList.add('dragging');
      ui['library-status'].textContent = `正在移动：${track.title}。拖到目标位置后松开鼠标。`;
    };
    handle.onpointermove = event => {
      if (libraryDrag?.handle !== handle) return;
      const list = ui['song-manager'];
      const bounds = list.getBoundingClientRect();
      if (event.clientY < bounds.top + 35) list.scrollTop -= 14;
      if (event.clientY > bounds.bottom - 35) list.scrollTop += 14;
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('#song-manager li');
      if (!target || target === row) return;
      const rowIndex = [...list.children].indexOf(row);
      const targetIndex = [...list.children].indexOf(target);
      const before = rowIndex > targetIndex;
      list.insertBefore(row, before ? target : target.nextSibling);
      list.querySelectorAll('.drag-target').forEach(item => item.classList.remove('drag-target'));
      target.classList.add('drag-target');
      libraryDrag.targetId = target.dataset.id;
      libraryDrag.before = before;
      const position = [...list.children].indexOf(row) + 1;
      ui['library-status'].textContent = `正在移动：${track.title} → 第 ${position} 首（松开鼠标放置）`;
    };
    const finish = () => {
      if (libraryDrag?.handle !== handle) return;
      const drag = libraryDrag;
      const target = drag.targetId ? songs.find(item => item.id === drag.targetId) : null;
      if (target) moveLibrarySong(id, drag.targetId, drag.before);
      libraryDrag = undefined;
      row.classList.remove('dragging');
      ui['song-manager'].querySelectorAll('.drag-target').forEach(item => item.classList.remove('drag-target'));
      ui['library-status'].textContent = target
        ? `已放置：${track.title}（当前第 ${libraryDraft.order.indexOf(id) + 1} 首）`
        : `显示 ${visibleSongOrder(libraryDraft).length} / ${songs.length} 首`;
    };
    handle.onpointerup = finish;
    handle.onpointercancel = finish;
    handle.onlostpointercapture = finish;
    const title = document.createElement('span');
    title.textContent = track.title;
    const eye = document.createElement('button');
    eye.type = 'button';
    eye.className = 'song-visibility';
    eye.title = `${hidden ? '恢复显示' : '隐藏'}：${track.title}`;
    eye.setAttribute('aria-label', eye.title);
    eye.setAttribute('aria-pressed', String(hidden));
    eye.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>${hidden ? '<path d="m3 3 18 18"/>' : ''}</svg>`;
    eye.onclick = () => {
      libraryDraft.hidden = hidden ? libraryDraft.hidden.filter(item => item !== id) : [...libraryDraft.hidden, id];
      renderSongManager();
      [...ui['song-manager'].children].find(item => item.dataset.id === id)?.querySelector('.song-visibility').focus();
    };
    row.append(handle, title, eye);
    return row;
  }));
  ui['library-status'].textContent = `显示 ${visibleSongOrder(libraryDraft).length} / ${songs.length} 首`;
}

const openSettings = () => {
  libraryDraft = { order: songOrder(data.library).map(index => songs[index].id), hidden: [...(data.library?.hidden || [])] };
  ui['more-settings'].open = false;
  renderSongManager();
  const { minutes, repeats } = data.settings;
  const fields = ui['settings-form'].elements;
  for (const [name, value] of Object.entries({ minutes, new: repeats[0], middle: repeats[1], known: repeats[2] })) {
    fields.namedItem(name).value = value;
  }
  ui.settings.showModal();
};
for (const button of document.querySelectorAll('[data-open-settings]')) button.onclick = openSettings;
ui['settings-form'].onsubmit = event => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  data.library = libraryDraft;
  data.settings = { minutes: Number(values.get('minutes')), repeats: ['new', 'middle', 'known'].map(name => Number(values.get(name))) };
  if (phase === 'idle') pendingMinutes = data.settings.minutes;
  save();
  renderTrack();
  updateClock();
  ui.settings.close();
};

ui['show-history'].onclick = () => {
  const time = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short' });
  const items = data.history.slice().reverse().map(({ id, level, at }) => {
    const row = document.createElement('li');
    row.textContent = `${songs.find(item => item.id === id)?.title ?? id} · ${levels[level]} · ${time.format(at)}`;
    return row;
  });
  if (!items.length) {
    const row = document.createElement('li');
    row.textContent = '还没有反馈记录。';
    items.push(row);
  }
  ui.records.replaceChildren(...items);
  ui.history.showModal();
};
for (const button of document.querySelectorAll('[data-close]')) button.onclick = () => byId(button.dataset.close).close();
ui['player-error-retry'].onclick = () => {
  closePlayerError();
  if (phase !== 'error') return;
  unavailable.delete(song().id);
  playPass();
};
ui['player-error-reload'].onclick = () => window.location.reload();
ui['player-error-close'].onclick = closePlayerError;
for (const button of document.querySelectorAll('[data-caption-language]')) {
  button.onclick = () => setCaptionLanguage(button.dataset.captionLanguage);
}

ui['answer-form'].onsubmit = event => {
  event.preventDefault();
  if (phase !== 'gate' || verified) return;
  if (Number(new FormData(event.currentTarget).get('answer')) !== questionAnswer) {
    ui['answer-error'].textContent = '答案不对，再试一次。';
    return;
  }
  verified = true;
  ui['answer-form'].hidden = true;
  ui['extend-form'].hidden = false;
  ui['extend-form'].querySelector('button').focus();
};
for (const button of ui['extend-form'].querySelectorAll('[data-minutes]')) {
  button.onclick = () => extend(Number(button.dataset.minutes));
}
ui['extend-form'].onsubmit = event => {
  event.preventDefault();
  extend(Number(new FormData(event.currentTarget).get('custom')));
};
ui.gate.oncancel = event => event.preventDefault();
ui.end.onclick = () => {
  phase = 'idle';
  deadline = 0;
  bonus = false;
  pendingMinutes = data.settings.minutes;
  ui.gate.close();
  showStage('下次可以接着听。', { start: '开始播放' });
  updateClock();
};

for (const type of ['pointerdown', 'touchstart']) {
  document.addEventListener(type, queuePressStart, { capture: true, passive: true });
}
for (const type of ['pointermove', 'touchmove']) {
  document.addEventListener(type, queuePressMove, { capture: true, passive: true });
}
for (const type of ['pointercancel', 'touchcancel']) {
  document.addEventListener(type, () => { queueGesture = undefined; }, { capture: true, passive: true });
}
ui.songs.addEventListener('scroll', () => {
  if (queueGesture) queueGesture.moved = true;
  lastQueueSelection = Date.now();
}, { passive: true });
for (const type of ['pointerup', 'touchend', 'click']) {
  document.addEventListener(type, queueSelection, { capture: true, passive: true });
}
const buildHash = window.__GIT_HASH__;
ui.version.textContent = '版本 ' + (buildHash || 'dev-未构建');

renderTrack();
setCaptionLanguage(captionLanguage);
updateClock();
if (storageError) ui.status.textContent = '浏览器暂时无法读取已保存的设置和反馈。';
showStage('准备好就开始听歌。', { start: '开始播放' });
setInterval(tick, 500);
