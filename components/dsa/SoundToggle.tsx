import { Button } from "@/components/ui/button";
import { useArenaSound } from "@/hooks/useArenaSound";

export function SoundToggle() {
  const { enabled, setEnabled } = useArenaSound();
  return <Button
    type="button"
    variant="ghost"
    size="sm"
    className="font-mono text-[11px]"
    aria-pressed={enabled}
    aria-label={`${enabled ? "Disable" : "Enable"} arena sound effects`}
    onClick={() => setEnabled(!enabled)}
  >SFX {enabled ? "ON" : "OFF"}</Button>;
}
