import { useCallback, useEffect, useState } from "react";
import { readProgress, writeProgress } from "@/lib/case-storage";

type Cue = "run" | "success" | "failure" | "rank-up";
const SOUND_EVENT = "patternviz-sound-change";

function tone(cue: Cue) {
  const AudioContext = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContext) return;
  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const config = {
    run: [280, 0.045],
    success: [660, 0.09],
    failure: [150, 0.08],
    "rank-up": [880, 0.14],
  } as const;
  const [frequency, duration] = config[cue];
  oscillator.type = cue === "failure" ? "square" : "sine";
  oscillator.frequency.setValueAtTime(frequency, context.currentTime);
  if (cue === "rank-up") oscillator.frequency.exponentialRampToValueAtTime(1320, context.currentTime + duration);
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + duration);
  oscillator.addEventListener("ended", () => void context.close(), { once: true });
}

declare global {
  interface Window { webkitAudioContext?: typeof AudioContext; }
}

export function useArenaSound() {
  const [enabled, setEnabledState] = useState(false);

  useEffect(() => {
    const sync = () => setEnabledState(readProgress().settings.soundEnabled);
    sync();
    window.addEventListener(SOUND_EVENT, sync);
    return () => window.removeEventListener(SOUND_EVENT, sync);
  }, []);

  const setEnabled = useCallback((next: boolean) => {
    const progress = readProgress();
    progress.settings.soundEnabled = next;
    writeProgress(progress);
    setEnabledState(next);
    window.dispatchEvent(new Event(SOUND_EVENT));
    if (next) tone("success");
  }, []);

  const play = useCallback((cue: Cue) => {
    if (enabled) tone(cue);
  }, [enabled]);

  return { enabled, setEnabled, play };
}
