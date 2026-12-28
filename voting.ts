export type Choice = "aye" | "no" | "abstain" | "absent" | "paired";
export type MemberVote = { memberId: string; choice: Choice; eligible: boolean };
export type DivisionResult = {
  ayes: number; noes: number; abstentions: number; absent: number;
  validVotes: number; passed: boolean; quorumMet: boolean;
};

export function calculateDivision(
  votes: MemberVote[],
  options: { requiredQuorum: number; requiredMajority?: number }
): DivisionResult {
  const eligible = votes.filter(v => v.eligible);
  const ayes = eligible.filter(v => v.choice === "aye").length;
  const noes = eligible.filter(v => v.choice === "no").length;
  const abstentions = eligible.filter(v => v.choice === "abstain" || v.choice === "paired").length;
  const absent = eligible.filter(v => v.choice === "absent").length;
  const validVotes = ayes + noes;
  const quorumMet = eligible.length - absent >= options.requiredQuorum;
  const requiredMajority = options.requiredMajority ?? Math.floor(validVotes / 2) + 1;
  return {
    ayes, noes, abstentions, absent, validVotes, quorumMet,
    passed: quorumMet && validVotes > 0 && ayes >= requiredMajority
  };
}
