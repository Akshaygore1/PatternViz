import type { CaseOption } from "../case-types";

export function option(
  id: string,
  label: string,
  feedback: string,
  supportingClue?: string,
  conflictingClue?: string,
): CaseOption {
  return { id, label, feedback, supportingClue, conflictingClue };
}
