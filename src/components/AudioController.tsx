import React from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface AudioControllerProps {
  audioUrl: string;
  trackTitle: string;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

/**
 * Optional floating audio control.
 * Stays completely unmounted whenever `audioUrl` is empty so no dead controls appear.
 * When configured, starts paused & muted by default and responds only to explicit user clicks.
 */
export const AudioController: React.FC<AudioControllerProps> = ({
  audioUrl,
  trackTitle,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}) => {
  if (!audioUrl.trim()) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full bg-[#2a060d]/92 border border-[#c9a87c]/40 px-3 py-1.5 shadow-[0_12px_28px_rgba(10,1,3,0.65)] backdrop-blur-sm">
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? `Pause ${trackTitle}` : `Play ${trackTitle}`}
        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-full text-[#f4efe6] hover:text-[#c9a87c] transition-colors cursor-pointer"
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>

      <span className="font-display text-xs tracking-[0.14em] uppercase text-[#f4efe6]/90 max-w-[120px] truncate pr-1">
        {trackTitle}
      </span>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-full text-[#c9a87c] hover:text-[#f4efe6] transition-colors cursor-pointer"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
    </div>
  );
};
