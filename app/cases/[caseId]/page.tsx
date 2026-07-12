import { notFound } from "next/navigation";
import { CasePlayer } from "@/components/dsa/CasePlayer";
import { getCaseFile } from "@/lib/cases";

export default async function CasePage({ params }: { params: Promise<{ caseId: string }> }) {
  const { caseId } = await params;
  const caseFile = getCaseFile(caseId);
  if (!caseFile) notFound();
  return <CasePlayer caseFile={caseFile} />;
}
