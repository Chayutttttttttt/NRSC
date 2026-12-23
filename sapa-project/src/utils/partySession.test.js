import assert from 'node:assert/strict';
import test from 'node:test';
import { readPartyId, savePartyId } from './partySession.js';

test('restores the document ID and keeps only that ID in partyData', () => {
  const data = new Map([['partyData', '{"id":"doc1","UID":"p1"}'], ['isPartyLoggedIn', 'true']]);
  const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
  assert.equal(readPartyId(storage), 'doc1');
  savePartyId(storage, 'doc1');
  assert.deepEqual(JSON.parse(data.get('partyData')), { id: 'doc1' });
  data.set('isPartyLoggedIn', 'false');
  assert.equal(readPartyId(storage), null);
});

test('ignores broken or incomplete sessions', () => {
  for (const partyData of [null, '{', '{}', '{"UID":"p1"}', '{"id":1}']) {
    assert.equal(readPartyId({ getItem: key => key === 'partyData' ? partyData : 'true' }), null);
  }
});
