export type SpeechContext = {
  memberName: string;
  party: string;
  role: string;
  policyPositions: Record<string, number>;
  currentQuestion: string;
  previousArguments: string[];
};
export type GeneratedSpeech = { content: string; position: "support"|"oppose"|"neutral"; arguments: string[] };

// Safe deterministic fallback. Replace with a server-only model adapter.
// The model must never decide legal status, count votes, or alter constitutional rules.
export async function generateSpeech(context: SpeechContext): Promise<GeneratedSpeech> {
  const positionScore = context.policyPositions.infrastructure ?? 50;
  const position = positionScore >= 60 ? "support" : positionScore <= 40 ? "oppose" : "neutral";
  return {
    position,
    content: `${context.memberName}, representing ${context.party}, addresses the House in their capacity as ${context.role}. The House should examine the proposal against its stated objectives, delivery timetable, fiscal implications and effect on constituents. ${context.previousArguments.length ? "The member also responds to the arguments already raised in this debate." : "The member asks that the relevant evidence be placed on the parliamentary record."} This is fallback demonstration text and must be replaced by a configured AI provider for realistic debate.`,
    arguments: ["Policy objectives", "Implementation and cost", "Constituency impact"]
  };
}
