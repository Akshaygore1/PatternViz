import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { challenges } from "@/lib/cases";
import { emptyProgress, readProgress, writeProgress, type DetectiveProgress } from "@/lib/case-storage";
import { ensureDailyWorkout, getDivision, getPatternBadges, leaguePoints, weeklyTrainingDays } from "@/lib/league";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";

const patternOrder = ["hashing", "two-pointers", "sliding-window", "stack", "binary-search"] as const;
const patternMeta: Record<(typeof patternOrder)[number], { label: string; mark: string; skill: string }> = {
  hashing: { label: "Hash tables", mark: "#", skill: "Fast lookup" },
  "two-pointers": { label: "Two pointers", mark: "↔", skill: "Coordinated movement" },
  "sliding-window": { label: "Sliding window", mark: "▱", skill: "Dynamic ranges" },
  stack: { label: "Stacks", mark: "≡", skill: "Order & state" },
  "binary-search": { label: "Binary search", mark: "½", skill: "Search boundaries" },
};

export function CaseHub() {
  const [progress, setProgress] = useState<DetectiveProgress>(emptyProgress);

  useEffect(() => {
    const saved = readProgress();
    ensureDailyWorkout(saved, challenges);
    writeProgress(saved);
    setProgress(saved);
  }, []);

  const workout = ensureDailyWorkout(progress, challenges);
  const workoutChallenges = workout.challengeIds.map((id) => challenges.find((item) => item.id === id)).filter((item): item is (typeof challenges)[number] => Boolean(item));
  const points = leaguePoints(progress);
  const division = getDivision(points);
  const badges = getPatternBadges(progress, challenges);
  const trainingDays = weeklyTrainingDays(progress);
  const complete = Object.keys(progress.results).length;
  const nextChallenge = useMemo(() => workoutChallenges.find((item) => !workout.completedIds.includes(item.id)) ?? workoutChallenges[0] ?? challenges[0], [workoutChallenges, workout.completedIds]);
  const nextSession = progress.sessions[nextChallenge.id];
  const isResuming = nextSession && nextSession.stage !== "evidence" && nextSession.stage !== "result";

  return <div className="league-shell min-h-dvh bg-background">
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="PatternViz Algorithm League home"><span className="league-logo" aria-hidden>PV</span><span><span className="block text-sm font-bold tracking-tight">PatternViz</span><span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:block">Algorithm League</span></span></Link>
        <div className="ml-auto flex items-center gap-3"><span className="hidden text-xs font-semibold text-muted-foreground sm:block">{points.toLocaleString()} league points</span><ThemeToggle /></div>
      </div>
    </header>

    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="league-hero overflow-hidden border border-primary/15 bg-card">
        <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(19rem,.8fr)]">
          <div className="relative px-5 py-8 sm:px-9 sm:py-10">
            <div className="league-rings" aria-hidden />
            <p className="text-xs font-bold uppercase tracking-[.16em] text-primary">Today’s training · about 12 minutes</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-black tracking-[-.045em] text-balance sm:text-6xl">Build the instincts interview problems demand.</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">Three focused matches: learn the pattern, predict the move, then explain the solution. Your league tracks what you can actually do.</p>
            <div className="mt-7 flex flex-wrap gap-3"><Button size="lg" className="league-cta h-11 px-5 text-sm" render={<Link to={`/cases/${nextChallenge.id}`} />} nativeButton={false}>{isResuming ? "Resume today’s match" : "Start today’s training"}<HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2.2} data-icon="inline-end" /></Button><a href="#training-library" className="inline-flex h-11 items-center border border-border bg-background px-5 text-sm font-semibold transition-colors hover:border-primary/40 hover:text-primary">Browse all challenges</a></div>
          </div>
          <div className="border-t border-primary/15 bg-primary/[.035] p-5 lg:border-l lg:border-t-0 lg:p-7">
            <div className="flex items-start justify-between gap-4"><div><p className="text-[11px] font-bold uppercase tracking-[.16em] text-primary">Current division</p><h2 className="mt-2 text-3xl font-black tracking-tight">{division.current.name}</h2></div><span className="division-crest" style={{ "--division": division.current.accent } as CSSProperties}>{division.current.name.slice(0, 1)}</span></div>
            <div className="mt-7"><div className="flex justify-between text-xs font-semibold"><span>{points.toLocaleString()} points</span><span>{division.next ? `${division.next.name} · ${division.next.threshold.toLocaleString()}` : "Top division"}</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-700" style={{ width: `${division.progress}%` }} /></div>{division.next && <p className="mt-2 text-xs text-muted-foreground">{Math.max(0, division.next.threshold - points).toLocaleString()} points to promotion</p>}</div>
            <div className="mt-7 grid grid-cols-3 gap-2 border-t border-primary/15 pt-5"><div><strong className="block text-lg font-black">{complete}</strong><span className="text-[11px] text-muted-foreground">Matches played</span></div><div><strong className="block text-lg font-black">{badges.length}</strong><span className="text-[11px] text-muted-foreground">Badges earned</span></div><div><strong className="block text-lg font-black">{trainingDays}/5</strong><span className="text-[11px] text-muted-foreground">Training days</span></div></div>
          </div>
        </div>
      </section>

      <section className="mt-12"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-primary">Daily workout</p><h2 className="mt-1 text-2xl font-bold tracking-tight">Three matches. One sharper you.</h2></div><p className="max-w-md text-sm leading-6 text-muted-foreground">Complete any match in today’s set to count a training day. Missed days never reset your progress.</p></div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">{workoutChallenges.map((item, index) => { const done = workout.completedIds.includes(item.id); const result = progress.results[item.id]; return <Link key={item.id} to={`/cases/${item.id}`} className={cn("daily-match group", done && "daily-match-complete")}><div className="flex items-start justify-between"><span className="match-number">Match {index + 1}</span><span className="text-xs font-bold">{done ? "✓ Complete" : result ? `${result.total}/100 best` : "Ready"}</span></div><h3 className="mt-8 text-lg font-bold tracking-tight">{item.title}</h3><p className="mt-2 text-sm text-muted-foreground">{patternMeta[item.patternId].label}</p><span className="mt-6 inline-flex text-sm font-bold text-primary transition-transform group-hover:translate-x-1">Play match →</span></Link>; })}</div>
      </section>

      <section className="mt-14"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-primary">Pattern mastery</p><h2 className="mt-1 text-2xl font-bold tracking-tight">Train the skill, not just the question.</h2></div><p className="text-sm text-muted-foreground">Earn a badge by completing every challenge in a pattern.</p></div><div className="mt-6 grid gap-4 lg:grid-cols-5">{patternOrder.map((patternId) => { const patternChallenges = challenges.filter((item) => item.patternId === patternId); const cleared = patternChallenges.filter((item) => progress.results[item.id]).length; const percent = Math.round((cleared / patternChallenges.length) * 100); const badge = badges.find((item) => item.patternId === patternId); const next = patternChallenges.find((item) => !progress.results[item.id]) ?? patternChallenges[0]; const meta = patternMeta[patternId]; return <Link key={patternId} to={`/cases/${next.id}`} className="mastery-lane group"><div className="flex items-start justify-between gap-3"><span className="mastery-mark">{meta.mark}</span><span className="text-[10px] font-bold uppercase tracking-[.13em] text-muted-foreground">{badge ? badge.elite ? "Elite" : "Mastered" : `${cleared}/${patternChallenges.length}`}</span></div><h3 className="mt-5 font-bold">{meta.label}</h3><p className="mt-1 text-xs text-muted-foreground">{meta.skill}</p><div className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${percent}%` }} /></div><p className="mt-2 text-[11px] text-muted-foreground">{percent}% mastered</p></Link>; })}</div></section>

      <section id="training-library" className="mt-14 scroll-mt-24"><div className="flex items-baseline justify-between gap-4 border-b pb-4"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-primary">Training library</p><h2 className="mt-1 text-2xl font-bold tracking-tight">Choose any challenge</h2></div><p className="hidden text-sm text-muted-foreground sm:block">Every challenge is open for practice</p></div><div className="divide-y">{challenges.map((item) => { const result = progress.results[item.id]; const session = progress.sessions[item.id]; const inProgress = session && session.stage !== "evidence" && session.stage !== "result"; const meta = patternMeta[item.patternId]; return <Link key={item.id} to={`/cases/${item.id}`} className="mission-row group"><span className="mission-number">{item.caseNumber}</span><span className="mission-pattern" aria-hidden>{meta.mark}</span><div className="min-w-0"><div className="flex flex-wrap items-center gap-x-2 gap-y-1"><h3 className="font-bold">{item.title}</h3><span className="text-[11px] font-semibold text-primary">{meta.label}</span></div><p className="mt-1 truncate text-sm text-muted-foreground">{item.brief}</p></div><span className={cn("mission-state", result && "mission-state-cleared", inProgress && "mission-state-active")}>{result ? `${result.total}/100` : inProgress ? "In progress" : "Ready"}</span><span className="hidden font-bold text-primary transition-transform group-hover:translate-x-1 sm:block" aria-hidden>→</span></Link>; })}</div></section>
    </main>
  </div>;
}
