import { PARTIES } from "../data/parties.js";

function voteCount(value) {
    const count = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value;
    if (!Number.isSafeInteger(count) || count < 0) {
        throw new Error("Invalid vote count");
    }
    return count;
}

export function getVoteResults(summary) {
    if (!Array.isArray(summary?.candidates)) {
        throw new Error("Missing candidates");
    }

    const seen = new Set();
    const mappedParties = summary.candidates.map(candidate => {
        const party = PARTIES.find(p => p.id === candidate?.tag);
        if (!party || seen.has(party.id)) {
            throw new Error("Unknown or duplicate party");
        }
        seen.add(party.id);
        return {
            tag: party.id,
            votes: voteCount(candidate.votes),
            name: party.name,
            color: party.icon,
            image: party.img,
        };
    });

    mappedParties.push({
        tag: "N/A",
        votes: voteCount(summary.noVote === undefined ? 0 : summary.noVote),
        name: "ไม่ประสงค์ลงคะแนน",
        color: "#94a3b8",
    });
    mappedParties.sort((a, b) => b.votes - a.votes);
    const totalVotes = mappedParties.reduce((sum, p) => sum + p.votes, 0);
    return { mappedParties, totalVotes: voteCount(totalVotes) };
}
