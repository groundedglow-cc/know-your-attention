import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import * as playlist from '../public/game/playlist/playlist.js';

test('selection while the iframe initializes plays the latest song once ready', async () => {
  const element = () => ({
    children: [], hidden: false, dataset: {},
    append(...children) { this.children.push(...children); },
    replaceChildren(...children) { this.children = children; },
    addEventListener(type, handler) { this.listeners ??= {}; (this.listeners[type] ??= []).push(handler); },
    setAttribute() {}, removeAttribute() {}, querySelectorAll() { return []; },
  });
  const html = readFileSync(new URL('../public/game/playlist/index.html', import.meta.url), 'utf8');
  const nodes = Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(([, id]) => [id, { ...element(), id }]));
  let events;
  let ready = false;
  const loaded = [];
  const player = {
    loadVideoById(id) {
      assert.ok(ready, 'must not send commands before iframe readiness');
      loaded.push(id);
    },
  };
  const context = vm.createContext({
    ...playlist, structuredClone, Date, Intl, Set,
    localStorage: { getItem() { return null; }, setItem() {} },
    document: {
      querySelectorAll(selector) { return selector === '[id]' ? Object.values(nodes) : []; },
      createElement: element,
    },
    window: { YT: { Player: function (id, options) { events = options.events; return player; } } },
    location: { origin: 'http://localhost' },
    setTimeout() { return 1; }, clearTimeout() {}, setInterval() {},
  });
  const source = readFileSync(new URL('../public/game/playlist/player.js', import.meta.url), 'utf8');
  vm.runInContext(source.replace(/^import .*;\n/, ''), context);
  const clickSong = index => nodes.songs.children[index].children[0].listeners.click[0]({ type: 'click' });
  clickSong(1);
  await Promise.resolve();
  clickSong(2);
  await Promise.resolve();
  assert.deepEqual(loaded, []);
  ready = true;
  events.onReady({ target: player });
  assert.deepEqual(loaded, [playlist.songs[2].id]);
  clickSong(3);
  clickSong(4);
  await Promise.resolve();
  assert.deepEqual(loaded, [playlist.songs[2].id, playlist.songs[4].id]);
  assert.equal(nodes.track.textContent, playlist.songs[4].title);
  vm.runInContext('data.history.push({ id: songs[4].id, level: 1 }); renderQueue();', context);
  assert.equal(nodes.songs.children[4].children[0].children.length, 1, 'rating is inside the clickable button');
  vm.runInContext('renderQueue(); selectSong(5);', context);
  await Promise.resolve();
  assert.equal(nodes.songs.children[4].children[0].textContent, playlist.songs[4].title);
  assert.equal(loaded.length, 3, 'selection remains available without a setting toggle');
});
