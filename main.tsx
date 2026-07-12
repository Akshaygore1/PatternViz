import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CaseHub } from "@/components/dsa/CaseHub";
import { CasePlayer } from "@/components/dsa/CasePlayer";
import { getCaseFile } from "@/lib/cases";
import "./globals.css";

function CaseRoute() {
  const { caseId = "" } = useParams();
  const caseFile = getCaseFile(caseId);
  if (!caseFile) return <Navigate to="/" replace />;
  return <CasePlayer caseFile={caseFile} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<CaseHub />} />
            <Route path="/cases/:caseId" element={<CaseRoute />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>
);
