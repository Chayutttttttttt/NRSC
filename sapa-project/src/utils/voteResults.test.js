import assert from "node:assert/strict";
import test from "node:test";
import { getVoteResults } from "./voteResults.js";

test("adds numeric strings as counts and ranks no-vote alongside parties", () => {
    const { mappedParties, totalVotes } = getVoteResults({
        candidates: [{ tag: "p1", votes: "100" }, { tag: "p2", votes: 120 }],
        noVote: "110",
    });
    assert.equal(totalVotes, 330);
    assert.deepEqual(mappedParties.map(p => p.tag), ["p2", "N/A", "p1"]);
});

test("preserves a zero count when noVote is omitted", () => {
    assert.equal(getVoteResults({ candidates: [{ tag: "p1", votes: 0 }] }).totalVotes, 0);
});

test("rejects malformed and ambiguous results", () => {
    const candidate = { tag: "p1", votes: 1 };
    assert.throws(() => getVoteResults({}), /Missing candidates/);
    assert.throws(() => getVoteResults({ candidates: [candidate, candidate] }), /duplicate/);
    assert.throws(() => getVoteResults({ candidates: [{ tag: "unknown", votes: 10 }] }), /Unknown/);
    for (const votes of [null, false, -1, 0.5, "abc", "", Number.MAX_SAFE_INTEGER + 1]) {
        assert.throws(() => getVoteResults({ candidates: [{ tag: "p1", votes }] }), /Invalid/);
        assert.throws(() => getVoteResults({ candidates: [], noVote: votes }), /Invalid/);
    }
});
