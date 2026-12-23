import test from 'node:test';
import assert from 'node:assert/strict';
import { songs, defaults, songOrder, visibleSongOrder, nextSong } from '../public/game/playlist/playlist.js';

const data = library => ({ settings: defaults, history: [], lastRound: {}, cursor: { index: 0, round: 1, completed: 0 }, library });

test('saved ID order ignores removed IDs and duplicates and appends new catalog songs', () => {
  const saved = JSON.parse(JSON.stringify({ order: [songs[2].id, 'removed', songs[0].id, songs[2].id], hidden: [songs[1].id] }));
  assert.deepEqual(songOrder(saved).slice(0, 4), [2, 0, 16, 5]);
  assert.equal(songOrder(saved).length, songs.length);
  assert.deepEqual(visibleSongOrder(saved).slice(0, 3), [2, 0, 16]);
  assert.equal(visibleSongOrder({}).length, songs.length);
});

test('default order places learning songs without changing catalog indexes or saved order', () => {
  const ids = songOrder().map(index => songs[index].id);
  assert.equal(ids[1], 'ZDCivKXPVLw');
  assert.equal(ids[2], 'vKe6Vtfcyb8');
  assert.equal(ids[3], 'MWbqDo34rSs');
  assert.equal(ids[ids.indexOf('Q9ocYaQs3g4') + 1], 'm-xZhz8yeqw');
  assert.equal(ids[ids.indexOf('m-xZhz8yeqw') + 1], 'p8dQVYxVMlw');
  assert.equal(ids.at(-1), '1-Ae5Deniqc');
  assert.equal(ids.indexOf('DDb7-MSpy14') - ids.indexOf('LqxbNVC0S-8'), 3);
  assert.equal(ids[ids.indexOf('LqxbNVC0S-8') + 1], 'FAcL1CGivx0');
  assert.equal(ids[ids.indexOf('3zTnn11cQz8') + 1], '3Ik_5vr1xpg');
  assert.equal(ids[26], 'b1-Q9IS9aOY');
  assert.equal(new Set(ids).size, songs.length);
  const saved = songs.map(song => song.id);
  assert.deepEqual(songOrder({ order: saved }).map(index => songs[index].id), saved);
  assert.equal(nextSong(data({})).index, songs.findIndex(song => song.id === 'ZDCivKXPVLw'));
});

test('automatic playback follows custom order and skips hidden and unavailable songs', () => {
  const state = data({ order: [songs[0].id, songs[3].id, songs[2].id, songs[1].id], hidden: [songs[3].id] });
  assert.equal(nextSong(state).index, 2);
  assert.equal(nextSong(state, new Set([songs[2].id])).index, 1);
  state.library.hidden = songs.map(song => song.id);
  assert.equal(nextSong(state), null);
  state.library.hidden = state.library.hidden.filter(id => id !== songs[3].id);
  assert.equal(nextSong(state).index, 3);
});

test('custom order wraps rounds without changing saved catalog indexes or rating intervals', () => {
  const state = data({ order: songs.map(song => song.id).reverse() });
  assert.deepEqual(nextSong(state), { index: songs.length - 1, round: 2, completed: 0 });
  state.library.hidden = songs.slice(1).map(song => song.id);
  state.history = [{ id: songs[0].id, level: 2 }];
  state.lastRound[songs[0].id] = 1;
  assert.deepEqual(nextSong(state), { index: 0, round: 5, completed: 0 });
});
