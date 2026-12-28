export type SittingState = "scheduled" | "opening" | "in_session" | "paused" | "adjourning" | "completed" | "error";
const transitions: Record<SittingState, SittingState[]> = {
  scheduled: ["opening", "error"],
  opening: ["in_session", "paused", "error"],
  in_session: ["paused", "adjourning", "error"],
  paused: ["in_session", "adjourning", "error"],
  adjourning: ["completed", "error"],
  completed: [],
  error: ["paused"]
};
export function transitionSitting(current: SittingState, next: SittingState): SittingState {
  if (!transitions[current].includes(next)) throw new Error(`Invalid sitting transition: ${current} -> ${next}`);
  return next;
}
export const defaultAgenda = [
  { key:"opening", label:"Opening and announcements", minutes:4 },
  { key:"ministerial_statements", label:"Ministerial statements", minutes:10 },
  { key:"question_time", label:"Question Time", minutes:20 },
  { key:"government_business", label:"Government business", minutes:10 },
  { key:"second_reading", label:"Second reading debate", minutes:30 },
  { key:"committee", label:"Committee proceedings", minutes:15 },
  { key:"divisions", label:"Amendments and divisions", minutes:15 },
  { key:"private_members", label:"Private members' business", minutes:10 },
  { key:"adjournment", label:"Adjournment", minutes:2 }
] as const;
