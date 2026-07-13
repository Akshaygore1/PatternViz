import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowRight01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { challenges } from "@/lib/cases";
import {
  createEmptyProgress,
  getMissionStatus,
  readProgress,
  writeProgress,
  type DetectiveProgress,
} from "@/lib/case-storage";
import { ensureDailyWorkout, getDivision, getPatternBadges, leaguePoints, weeklyTrainingDays } from "@/lib/league";
import type { MissionStatus } from "@/lib/case-types";
import type { PatternId } from "@/lib/patterns";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { Button } from "@/components/ui/button";

const patternOrder: PatternId[] = ["hashing", "two-pointers", "sliding-window", "stack", "binary-search"];
const patternMeta: Record<PatternId, { label: string; mark: string; skill: string; signal: string }> = {
  hashing: { label: "Hash tables", mark: "#", skill: "Fast lookup", signal: "signal-violet" },
  "two-pointers": { label: "Two pointers", mark: "↔", skill: "Coordinated movement", signal: "signal-cyan" },
  "sliding-window": { label: "Sliding window", mark: "▱", skill: "Dynamic ranges", signal: "signal-green" },
  stack: { label: "Stacks", mark: "≡", skill: "Order & state", signal: "signal-amber" },
  "binary-search": { label: "Binary search", mark: "½", skill: "Search boundaries", signal: "signal-red" },
};

const statusLabel: Record<MissionStatus, string> = {
  "not-started": "Ready",
  "theory-in-progress": "Theory in progress",
  "theory-cleared": "Theory cleared",
  "coding-in-progress": "Code in progress",
  mastered: "Mastered",
};

export function CaseHub() {
  const [progress, setProgress] = useState<DetectiveProgress>(createEmptyProgress);

  useEffect(() => {
    const saved = readProgress();
    ensureDailyWorkout(saved, challenges);
    writeProgress(saved);
    setProgress(saved);
  }, []);

  const workout = ensureDailyWorkout(progress, challenges);
  const workoutChallenges = workout.challengeIds
    .map((id) => challenges.find((item) => item.id === id))
    .filter((item): item is (typeof challenges)[number] => Boolean(item));
  const points = leaguePoints(progress);
  const division = getDivision(points);
  const badges = getPatternBadges(progress, challenges);
  const trainingDays = weeklyTrainingDays(progress);
  const theoryCleared = Object.keys(progress.results).length;
  const mastered = Object.values(progress.code).filter((entry) => entry.masteredAt).length;
  const weakPattern = progress.weakPatterns[0];
  const nextChallenge = useMemo(() => {
    const daily = workoutChallenges.find((item) => getMissionStatus(progress, item.id) !== "mastered");
    const weak = weakPattern ? challenges.find((item) => item.patternId === weakPattern && getMissionStatus(progress, item.id) !== "mastered") : undefined;
    return daily ?? weak ?? challenges.find((item) => getMissionStatus(progress, item.id) !== "mastered") ?? challenges[0];
  }, [progress, weakPattern, workoutChallenges]);
  const nextStatus = getMissionStatus(progress, nextChallenge.id);

  return <div className="arena-shell min-h-dvh bg-background">
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="PatternViz Arena home"><span className="league-logo" aria-hidden>PV</span><span><span className="block text-sm font-bold tracking-tight">PatternViz</span><span className="hidden font-mono text-[10px] text-muted-foreground sm:block">CYBER ARENA // ONLINE</span></span></Link>
        <div className="ml-auto hidden items-center gap-5 text-xs md:flex"><span><b className="font-mono text-foreground">{points.toLocaleString()}</b> XP</span><span><b className="font-mono text-foreground">{mastered}/33</b> mastered</span><span className="arena-online"><i /> systems ready</span></div>
        <div className="ml-auto flex items-center gap-1 md:ml-0"><SoundToggle/><ThemeToggle /></div>
      </div>
    </header>

    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-9">
      <section className="command-deck" aria-labelledby="command-title">
        <div className="command-primary">
          <div className="flex flex-wrap items-center gap-2 text-xs"><span className="arena-status-dot"/><span className="font-semibold text-primary">NEXT MISSION</span><span className="text-muted-foreground">{patternMeta[nextChallenge.patternId].label}</span></div>
          <h1 id="command-title" className="mt-5 max-w-3xl text-3xl font-black tracking-[-.035em] text-balance sm:text-5xl">{nextChallenge.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">{nextChallenge.brief}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3"><Button size="lg" className="arena-primary-action" render={<Link to={`/cases/${nextChallenge.id}`} />} nativeButton={false}>{nextStatus === "not-started" ? "Launch mission" : nextStatus === "mastered" ? "Replay mission" : "Resume run"}<HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" /></Button><span className={cn("mission-state", `mission-state-${nextStatus}`)}>{statusLabel[nextStatus]}</span></div>
        </div>
        <aside className="command-telemetry">
          <div className="flex items-start justify-between gap-4"><div><p className="font-mono text-[10px] text-muted-foreground">CURRENT RANK</p><h2 className="mt-2 text-2xl font-black">{division.current.name}</h2></div><span className="division-crest" style={{ "--division": division.current.accent } as CSSProperties}>{division.current.name[0]}</span></div>
          <div className="mt-7"><div className="flex justify-between font-mono text-[11px]"><span>{points.toLocaleString()} XP</span><span>{division.next ? division.next.name : "MAX RANK"}</span></div><div className="arena-progress mt-2"><i style={{ width: `${division.progress}%` }} /></div>{division.next && <p className="mt-2 text-xs text-muted-foreground">{division.next.threshold - points} XP until promotion</p>}</div>
          <dl className="mt-7 grid grid-cols-3 gap-3 border-t pt-5"><div><dt>Theory</dt><dd>{theoryCleared}</dd></div><div><dt>Mastered</dt><dd>{mastered}</dd></div><div><dt>Training</dt><dd>{trainingDays}/7</dd></div></dl>
          <div className="mt-6 border-t pt-5"><p className="text-xs font-semibold">Recommended calibration</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{weakPattern ? `Revisit ${patternMeta[weakPattern].label}; recent runs show room to recover XP.` : mastered ? "Keep converting theory clears into verified code." : "Start with today’s first mission to establish your baseline."}</p></div>
        </aside>
      </section>

      <section className="arena-section" aria-labelledby="daily-ops-title">
        <div className="arena-section-heading"><div><h2 id="daily-ops-title">Daily ops</h2><p>Three focused missions selected from new, weak, and review protocols.</p></div><span className="font-mono text-xs text-muted-foreground">{workout.completedIds.length}/3 THEORY CLEARS</span></div>
        <div className="daily-ops-list">{workoutChallenges.map((mission, index) => { const status = getMissionStatus(progress, mission.id); return <Link key={mission.id} to={`/cases/${mission.id}`} className="daily-op group"><span className="daily-op-index">0{index + 1}</span><span className={cn("sector-signal", patternMeta[mission.patternId].signal)}>{patternMeta[mission.patternId].mark}</span><span className="min-w-0"><b className="block truncate">{mission.title}</b><small>{patternMeta[mission.patternId].label}</small></span><span className={cn("mission-state", `mission-state-${status}`)}>{statusLabel[status]}</span><span className="daily-op-arrow" aria-hidden>→</span></Link>; })}</div>
      </section>

      <section className="arena-section" aria-labelledby="sector-map-title">
        <div className="arena-section-heading"><div><h2 id="sector-map-title">Sector map</h2><p>Master every node to secure its pattern core. Bosses are marked at each lane’s edge.</p></div><span className="font-mono text-xs text-muted-foreground">{badges.length}/5 CORES</span></div>
        <div className="sector-map">{patternOrder.map((patternId) => {
          const missions = challenges.filter((item) => item.patternId === patternId);
          const masteredCount = missions.filter((item) => getMissionStatus(progress, item.id) === "mastered").length;
          const meta = patternMeta[patternId];
          return <div className="sector-lane" key={patternId}><div className="sector-label"><span className={cn("sector-signal", meta.signal)}>{meta.mark}</span><span><b>{meta.label}</b><small>{meta.skill} · {masteredCount}/{missions.length}</small></span></div><div className="sector-track">{missions.map((mission, index) => { const status = getMissionStatus(progress, mission.id); const boss = index === missions.length - 1; return <Link to={`/cases/${mission.id}`} key={mission.id} className={cn("sector-node", `sector-node-${status}`, boss && "sector-node-boss")} aria-label={`${mission.title}: ${statusLabel[status]}${boss ? ", boss mission" : ""}`} title={mission.title}>{status === "mastered" ? <HugeiconsIcon icon={CheckmarkCircle02Icon} /> : mission.caseNumber}{boss && <em>BOSS</em>}</Link>; })}</div></div>;
        })}</div>
      </section>

      <section id="training-library" className="arena-section scroll-mt-24" aria-labelledby="mission-library-title">
        <div className="arena-section-heading"><div><h2 id="mission-library-title">Mission library</h2><p>Every protocol stays open. Choose the skill you need now.</p></div><span className="font-mono text-xs text-muted-foreground">33 MISSIONS</span></div>
        <div className="mission-library">{challenges.map((mission) => { const status = getMissionStatus(progress, mission.id); const meta = patternMeta[mission.patternId]; return <Link key={mission.id} to={`/cases/${mission.id}`} className="mission-row group"><span className="mission-number">{mission.caseNumber}</span><span className={cn("sector-signal", meta.signal)} aria-hidden>{meta.mark}</span><div className="min-w-0"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><h3 className="font-bold">{mission.title}</h3><span className="text-[11px] font-semibold text-primary">{meta.label}</span></div><p className="mt-1 truncate text-sm text-muted-foreground">{mission.brief}</p></div><span className={cn("mission-state", `mission-state-${status}`)}>{statusLabel[status]}</span><span className="hidden font-bold text-primary transition-transform group-hover:translate-x-1 sm:block" aria-hidden>→</span></Link>; })}</div>
      </section>
    </main>
  </div>;
}
