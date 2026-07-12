"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  PauseIcon,
  PlayIcon,
  RefreshIcon,
} from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface PlaybackControlsProps {
  isPlaying: boolean;
  isFirstStep: boolean;
  isLastStep: boolean;
  speed: number;
  onSpeedChange: (speed: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onReset: () => void;
}

const speeds = [
  { label: "0.5×", value: 2400 },
  { label: "1×", value: 1500 },
  { label: "1.5×", value: 1000 },
  { label: "2×", value: 700 },
];

export function PlaybackControls(props: PlaybackControlsProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Reset animation" onClick={props.onReset} disabled={props.isFirstStep && !props.isPlaying} />}>
          <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} />
        </TooltipTrigger>
        <TooltipContent>Reset</TooltipContent>
      </Tooltip>
      <Button variant="outline" onClick={props.onPrev} disabled={props.isFirstStep} aria-label="Previous step">
        <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} data-icon="inline-start" />
        <span className="hidden sm:inline">Previous</span>
      </Button>
      <Button className="min-w-24" onClick={props.onTogglePlay}>
        <HugeiconsIcon icon={props.isPlaying ? PauseIcon : PlayIcon} strokeWidth={2} data-icon="inline-start" />
        {props.isPlaying ? "Pause" : props.isLastStep ? "Replay" : "Play"}
      </Button>
      <Button variant="outline" onClick={props.onNext} disabled={props.isLastStep} aria-label="Next step">
        <span className="hidden sm:inline">Next</span>
        <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} data-icon="inline-end" />
      </Button>
      <Select value={String(props.speed)} onValueChange={(value) => props.onSpeedChange(Number(value))}>
        <SelectTrigger className="w-20" aria-label="Playback speed">
          <SelectValue>{speeds.find((item) => item.value === props.speed)?.label}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {speeds.map((speed) => (
              <SelectItem key={speed.value} value={String(speed.value)}>{speed.label}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
