import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AudioController } from './components/AudioController';
import { OPEN_SEQUENCE_MS, type GatePhase } from './components/LaceEnvelope';
import { brandConfig } from './config/brand.config';
import { invitationConfig } from './config/invitation.config';
import { validateTemplateConfigs } from './config/validateConfig';
import { ClosingSection } from './sections/ClosingSection';
import { CountdownSection } from './sections/CountdownSection';
import { DressCodeSection } from './sections/DressCodeSection';
import { GateSection } from './sections/GateSection';
import { HeroSection } from './sections/HeroSection';
import { LocationSection } from './sections/LocationSection';
import { ScheduleSection } from './sections/ScheduleSection';
import { WelcomeSection } from './sections/WelcomeSection';

export default function App() {
  const [gatePhase, setGatePhase] = useState<GatePhase>('sealed');
  const [gateRemoved, setGateRemoved] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAudio = Boolean(invitationConfig.music.audioUrl.trim());
  const heroRevealed = gatePhase === 'opened' || gateRemoved;

  const validation = useMemo(
    () => validateTemplateConfigs(invitationConfig, brandConfig),
    [],
  );

  // Manage body scroll lock while Opening Gate is active
  useEffect(() => {
    if (!gateRemoved) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [gateRemoved]);

  // Clean up optional HTMLAudioElement on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleOpenInvitation = useCallback(() => {
    if (gatePhase !== 'sealed') return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setGatePhase('opened');
      setGateRemoved(true);
      return;
    }

    // seal lifts -> flap unfolds -> card rises -> gate dissolves into the hero
    setGatePhase('opening');
    window.setTimeout(() => {
      setGatePhase('opened');
      window.setTimeout(() => {
        setGateRemoved(true);
      }, 1100);
    }, OPEN_SEQUENCE_MS);
  }, [gatePhase]);

  const ensureAudioInstance = useCallback(() => {
    if (!hasAudio) return null;
    if (!audioRef.current) {
      const audio = new Audio(invitationConfig.music.audioUrl);
      audio.loop = true;
      audio.muted = isMuted;
      audio.addEventListener('ended', () => setIsPlaying(false));
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [hasAudio, isMuted]);

  const handleTogglePlay = useCallback(() => {
    const audio = ensureAudioInstance();
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (audio.muted) {
        audio.muted = false;
        setIsMuted(false);
      }
      void audio.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false),
      );
    }
  }, [ensureAudioInstance, isPlaying]);

  const handleToggleMute = useCallback(() => {
    const audio = ensureAudioInstance();
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [ensureAudioInstance, isMuted]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Warm ivory outer desktop canvas balancing the burgundy/ivory editorial column */}
      <div className="min-h-screen w-full text-[#2a060d] selection:bg-[#5c1426] selection:text-[#faf7f1]" style={{ background: "radial-gradient(ellipse at 50% 0%, #4a0f1f 0%, #2a060d 55%, #1a0308 100%)", backgroundAttachment: "fixed" }}>
        {/* Section 0 — Opening Gate */}
        {!gateRemoved && (
          <GateSection
            config={invitationConfig}
            phase={gatePhase}
            onOpen={handleOpenInvitation}
          />
        )}

        {/* Centered Editorial Invitation Canvas */}
        <main className="w-full max-w-[680px] mx-auto bg-[#faf7f1] shadow-[0_0_120px_rgba(8,0,3,0.7)]">
          {/* Section 1 — Hero Collage */}
          <HeroSection
            config={invitationConfig}
            isRevealed={heroRevealed}
            hasAudio={hasAudio}
            isPlaying={isPlaying}
            onToggleAudio={handleTogglePlay}
          />

          {/* Section 2 — Welcome (Warm White Canvas) */}
          <WelcomeSection config={invitationConfig} />

          {/* Section 3 — Countdown (Burgundy Velvet) */}
          <CountdownSection config={invitationConfig} />

          {/* Section 4 — Location (Warm White Canvas + Silk Waves) */}
          <LocationSection
            config={invitationConfig}
            safeMapUrl={validation.safeMapUrl}
          />

          {/* Section 5 — Schedule (Burgundy Card) */}
          <ScheduleSection config={invitationConfig} />

          {/* Section 6 — Dress Code (Optional, Warm White Canvas) */}
          <DressCodeSection config={invitationConfig} />

          {/* Section 7 — Closing (Warm White) & MVITE Silk Footer */}
          <ClosingSection
            invitation={invitationConfig}
            brand={brandConfig}
            validation={validation}
          />
        </main>

        {/* Optional floating audio controls (hidden until audioUrl is set) */}
        <AudioController
          audioUrl={invitationConfig.music.audioUrl}
          trackTitle={invitationConfig.music.trackTitle}
          isPlaying={isPlaying}
          isMuted={isMuted}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
        />
      </div>
    </MotionConfig>
  );
}
