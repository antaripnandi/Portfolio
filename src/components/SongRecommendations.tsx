import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useVelocity, useSpring, useTransform } from 'motion/react';
import { SongTrack } from '../types';
import { SONGS_DATA } from '../data/portfolioData';
import { WordRiseText } from './WordRiseText';

const HOVER_DWELL_MS = 500;
const SCROLL_SUPPRESS_MS = 220;
const TARGET_VOLUME = 0.55;
const AUTO_SPEED_PX_PER_SEC = 55;

interface TiltedSongCardProps {
  song: SongTrack;
  idx: number;
  hoveredIdx: number | null;
  playingIdx: number | null;
  onHoverEnter: (idx: number, song: SongTrack) => void;
  onHoverLeave: () => void;
  onClick: () => void;
}

const TiltedSongCard: React.FC<TiltedSongCardProps> = ({
  song,
  idx,
  hoveredIdx,
  playingIdx,
  onHoverEnter,
  onHoverLeave,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isHovered = hoveredIdx === idx;
  const isPlaying = playingIdx === idx;
  const isSiblingHovered = hoveredIdx !== null && hoveredIdx !== idx;

  const isLeftSibling = hoveredIdx !== null && idx < hoveredIdx;
  const isRightSibling = hoveredIdx !== null && idx > hoveredIdx;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !isHovered) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const relativeY = e.clientY - rect.top;

    const magX = (relativeX - rect.width / 2) * 0.18;
    const magY = (relativeY - rect.height / 2) * 0.18;

    const normX = (relativeX - rect.width / 2) / (rect.width / 2);
    const normY = (relativeY - rect.height / 2) / (rect.height / 2);
    const rotateY = normX * 5;
    const rotateX = -normY * 4;

    cardRef.current.style.transform = `translate3d(${magX.toFixed(2)}px, ${magY.toFixed(2)}px, 0) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.08)`;
  };

  const resetCardTransform = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  let siblingTransform = 'translate3d(0px, 0px, 0px) scale(1)';
  if (isLeftSibling) {
    siblingTransform = 'translate3d(-36px, 0px, 0px) scale(1)';
  } else if (isRightSibling) {
    siblingTransform = 'translate3d(36px, 0px, 0px) scale(1)';
  }

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHoverEnter(idx, song)}
      onMouseLeave={() => {
        onHoverLeave();
        resetCardTransform();
      }}
      data-hovered={isHovered ? 'true' : undefined}
      data-playing={isPlaying ? 'true' : undefined}
      title={`${song.title} - ${song.artist}`}
      style={{
        transform: isHovered ? undefined : siblingTransform,
        transition: isHovered
          ? 'transform 0.12s ease-out'
          : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease',
        opacity: isSiblingHovered ? 0.85 : 1,
        willChange: 'transform, opacity',
      }}
      className={`group relative shrink-0 cursor-pointer pointer-events-auto py-3 select-none ${
        isHovered ? 'z-30' : 'z-20'
      }`}
    >
      <div
        data-cursor-morph="true"
        className={`w-[200px] sm:w-[240px] md:w-[270px] aspect-[16/11] rounded-xl sm:rounded-2xl overflow-hidden bg-[#232028] shadow-[0_14px_34px_rgba(0,0,0,0.5)] relative transition-shadow duration-300 ${
          isHovered ? 'shadow-[0_22px_48px_rgba(0,0,0,0.75)]' : ''
        }`}
      >
        <img
          src={song.coverUrl}
          alt={`${song.title} - ${song.artist}`}
          draggable={false}
          className="w-full h-full object-cover object-center scale-100 pointer-events-none transition-transform duration-500 ease-out"
        />
      </div>
    </div>
  );
};

export const SongRecommendations: React.FC = () => {
  const songs: SongTrack[] = SONGS_DATA;
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragLastXRef = useRef(0);
  const dragLastTimeRef = useRef(0);

  // Per-track audio pool prevents stale fade-outs or src-swaps from racing across cards
  const audioPoolRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimersRef = useRef<WeakMap<HTMLAudioElement, number>>(new WeakMap());
  const playTokenRef = useRef(0);

  const dwellTimerRef = useRef<number | null>(null);
  const scrollSettleTimerRef = useRef<number | null>(null);
  const lastScrollAtRef = useRef(0);
  const pointerOverRef = useRef<{ idx: number; song: SongTrack } | null>(null);
  const pendingBlockedHoverRef = useRef<{ idx: number; song: SongTrack } | null>(null);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-4.5, 4.5]);

  const marqueeItems = [...songs, ...songs];

  const clearDwellTimer = useCallback(() => {
    if (dwellTimerRef.current !== null) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
  }, []);

  const clearScrollSettleTimer = useCallback(() => {
    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current);
      scrollSettleTimerRef.current = null;
    }
  }, []);

  const clearElementFade = useCallback((audio: HTMLAudioElement) => {
    const id = fadeTimersRef.current.get(audio);
    if (id !== undefined) {
      window.clearInterval(id);
      fadeTimersRef.current.delete(audio);
    }
  }, []);

  const getOrCreateAudio = useCallback((song: SongTrack): HTMLAudioElement | null => {
    if (!song.audioUrl) return null;
    let audio = audioPoolRef.current.get(song.id);
    if (!audio) {
      audio = new Audio(song.audioUrl);
      audio.preload = 'auto';
      audio.loop = true;
      audioPoolRef.current.set(song.id, audio);
    }
    return audio;
  }, []);

  const fadeOutAudio = useCallback(
    (audio: HTMLAudioElement | null) => {
      if (!audio) return;
      clearElementFade(audio);
      if (audio.paused) return;

      const startVol = audio.volume;
      const steps = 8;
      let tick = 0;
      const id = window.setInterval(() => {
        tick += 1;
        const ratio = Math.max(0, 1 - tick / steps);
        audio.volume = startVol * ratio;
        if (tick >= steps) {
          clearElementFade(audio);
          audio.pause();
          try {
            if (audio.readyState >= 1) {
              audio.currentTime = 0;
            }
          } catch {
            // Ignore unseekable state transitions during quick pauses.
          }
        }
      }, 28);
      fadeTimersRef.current.set(audio, id);
    },
    [clearElementFade]
  );

  const fadeInAudio = useCallback(
    (audio: HTMLAudioElement) => {
      clearElementFade(audio);
      audio.volume = 0;
      const steps = 10;
      let tick = 0;
      const id = window.setInterval(() => {
        tick += 1;
        audio.volume = Math.min(TARGET_VOLUME, (tick / steps) * TARGET_VOLUME);
        if (tick >= steps) {
          clearElementFade(audio);
        }
      }, 35);
      fadeTimersRef.current.set(audio, id);
    },
    [clearElementFade]
  );

  const stopActiveAudio = useCallback(() => {
    setPlayingIdx(null);
    if (activeAudioRef.current) {
      fadeOutAudio(activeAudioRef.current);
      activeAudioRef.current = null;
    }
  }, [fadeOutAudio]);

  const startTrackPlayback = useCallback(
    (idx: number, song: SongTrack, token: number) => {
      if (playTokenRef.current !== token) return;
      if (pointerOverRef.current?.idx !== idx || isDraggingRef.current) return;
      if (Date.now() - lastScrollAtRef.current < SCROLL_SUPPRESS_MS) return;

      const audio = getOrCreateAudio(song);
      if (!audio) return;

      if (activeAudioRef.current && activeAudioRef.current !== audio) {
        fadeOutAudio(activeAudioRef.current);
      }

      clearElementFade(audio);
      try {
        if (audio.readyState >= 1) {
          audio.currentTime = 0;
        }
      } catch {
        // Safe guard before metadata finishes buffering.
      }
      audio.volume = 0;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (
              playTokenRef.current !== token ||
              pointerOverRef.current?.idx !== idx ||
              isDraggingRef.current
            ) {
              audio.pause();
              return;
            }
            activeAudioRef.current = audio;
            pendingBlockedHoverRef.current = null;
            setPlayingIdx(idx);
            fadeInAudio(audio);
          })
          .catch(() => {
            if (playTokenRef.current === token && pointerOverRef.current?.idx === idx) {
              pendingBlockedHoverRef.current = { idx, song };
              setPlayingIdx(null);
            }
          });
      } else {
        activeAudioRef.current = audio;
        pendingBlockedHoverRef.current = null;
        setPlayingIdx(idx);
        fadeInAudio(audio);
      }
    },
    [clearElementFade, fadeInAudio, fadeOutAudio, getOrCreateAudio]
  );

  const startHoverDwell = useCallback(
    (idx: number, song: SongTrack) => {
      playTokenRef.current += 1;
      const token = playTokenRef.current;

      clearDwellTimer();
      pendingBlockedHoverRef.current = null;
      setHoveredIdx(idx);

      if (!song.audioUrl || isDraggingRef.current) return;

      // Pre-buffer cleanly during the 500ms dwell so audio starts instantly once cooldown completes
      getOrCreateAudio(song);

      dwellTimerRef.current = window.setTimeout(() => {
        dwellTimerRef.current = null;
        startTrackPlayback(idx, song, token);
      }, HOVER_DWELL_MS);
    },
    [clearDwellTimer, getOrCreateAudio, startTrackPlayback]
  );

  const scheduleSettleCheck = useCallback(() => {
    clearScrollSettleTimer();
    scrollSettleTimerRef.current = window.setTimeout(() => {
      scrollSettleTimerRef.current = null;
      const hovered = pointerOverRef.current;
      if (
        hovered &&
        !isDraggingRef.current &&
        Date.now() - lastScrollAtRef.current >= SCROLL_SUPPRESS_MS - 10
      ) {
        startHoverDwell(hovered.idx, hovered.song);
      }
    }, SCROLL_SUPPRESS_MS);
  }, [clearScrollSettleTimer, startHoverDwell]);

  const applyTrackTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0) {
      offsetRef.current = ((offsetRef.current % halfWidth) + halfWidth) % halfWidth;
    }
    track.style.transform = `translate3d(${-offsetRef.current.toFixed(2)}px, 0, 0)`;
    track.dataset.offset = String(Math.round(offsetRef.current));
  }, []);

  // Continuous seamless marquee animation loop supporting horizontal scrub & pointer drag
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
      lastTs = now;

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 1) {
          offsetRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.exp(-7 * dt);
        } else if (!prefersReducedMotion && pointerOverRef.current === null) {
          velocityRef.current = 0;
          offsetRef.current += AUTO_SPEED_PX_PER_SEC * dt;
        }
      }

      applyTrackTransform();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTrackTransform]);

  // Retry autoplay-blocked track seamlessly as soon as the user interacts with the page
  useEffect(() => {
    const handleUnlock = () => {
      const blocked = pendingBlockedHoverRef.current;
      const current = pointerOverRef.current;
      if (blocked && current && blocked.idx === current.idx && !isDraggingRef.current) {
        playTokenRef.current += 1;
        startTrackPlayback(current.idx, current.song, playTokenRef.current);
      }
    };

    window.addEventListener('pointerdown', handleUnlock, { capture: true, passive: true });
    window.addEventListener('keydown', handleUnlock, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlock, { capture: true });
      window.removeEventListener('keydown', handleUnlock, { capture: true });
    };
  }, [startTrackPlayback]);

  // Horizontal wheel / trackpad swipe + Shift+wheel scrolling across the marquee
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const isShiftWheel = e.shiftKey && Math.abs(e.deltaY) > 0;
      if (!isHorizontal && !isShiftWheel) return;

      e.preventDefault();
      const delta = isHorizontal ? e.deltaX : e.deltaY;
      offsetRef.current += delta;
      velocityRef.current = delta * 3.5;
      applyTrackTransform();

      playTokenRef.current += 1;
      lastScrollAtRef.current = Date.now();
      clearDwellTimer();
      pendingBlockedHoverRef.current = null;
      setHoveredIdx(null);
      stopActiveAudio();
      if (pointerOverRef.current) {
        scheduleSettleCheck();
      }
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', handleWheel);
  }, [applyTrackTransform, clearDwellTimer, scheduleSettleCheck, stopActiveAudio]);

  // Suppress activation while fast-scrolling vertically, then re-arm once scroll settles
  useEffect(() => {
    const handleScroll = () => {
      playTokenRef.current += 1;
      lastScrollAtRef.current = Date.now();
      clearDwellTimer();
      pendingBlockedHoverRef.current = null;
      setHoveredIdx(null);
      stopActiveAudio();
      if (pointerOverRef.current) {
        scheduleSettleCheck();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [clearDwellTimer, scheduleSettleCheck, stopActiveAudio]);

  // Cleanup entire audio pool & timers on unmount
  useEffect(() => {
    const pool = audioPoolRef.current;
    return () => {
      playTokenRef.current += 1;
      clearDwellTimer();
      clearScrollSettleTimer();
      pool.forEach((audio) => {
        clearElementFade(audio);
        audio.pause();
        audio.src = '';
      });
      pool.clear();
      activeAudioRef.current = null;
    };
  }, [clearDwellTimer, clearElementFade, clearScrollSettleTimer]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragLastXRef.current = e.clientX;
    dragLastTimeRef.current = performance.now();
    velocityRef.current = 0;

    const handleMove = (ev: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = ev.clientX - dragLastXRef.current;
      const totalDx = Math.abs(ev.clientX - dragStartXRef.current);

      if (totalDx > 6 && !didDragRef.current) {
        didDragRef.current = true;
        playTokenRef.current += 1;
        clearDwellTimer();
        pendingBlockedHoverRef.current = null;
        setHoveredIdx(null);
        stopActiveAudio();
      }

      if (didDragRef.current) {
        offsetRef.current -= dx;
        applyTrackTransform();
        const now = performance.now();
        const dt = Math.max(0.008, (now - dragLastTimeRef.current) / 1000);
        velocityRef.current = (-dx / dt) * 0.45;
        dragLastTimeRef.current = now;
      }
      dragLastXRef.current = ev.clientX;
    };

    const handleEnd = () => {
      isDraggingRef.current = false;
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleEnd);
      window.removeEventListener('pointercancel', handleEnd);
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 0);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerup', handleEnd, { passive: true });
    window.addEventListener('pointercancel', handleEnd, { passive: true });
  };

  const handleHoverEnter = useCallback(
    (idx: number, song: SongTrack) => {
      if (isDraggingRef.current) return;
      pointerOverRef.current = { idx, song };
      if (Date.now() - lastScrollAtRef.current < SCROLL_SUPPRESS_MS) {
        scheduleSettleCheck();
        return;
      }
      startHoverDwell(idx, song);
    },
    [scheduleSettleCheck, startHoverDwell]
  );

  const handleHoverLeave = useCallback(() => {
    playTokenRef.current += 1;
    pointerOverRef.current = null;
    pendingBlockedHoverRef.current = null;
    clearDwellTimer();
    clearScrollSettleTimer();
    setHoveredIdx(null);
    stopActiveAudio();
  }, [clearDwellTimer, clearScrollSettleTimer, stopActiveAudio]);

  const handleRedirect = (spotifyUrl?: string) => {
    if (didDragRef.current) return;
    if (spotifyUrl) {
      window.open(spotifyUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="w-full py-28 sm:py-36 md:py-44 relative overflow-hidden select-none bg-[#1b191f]"
    >
      {/* Infinite scrollable & draggable marquee stream */}
      <motion.div
        ref={viewportRef}
        style={{ skewX, touchAction: 'pan-y' }}
        onPointerDown={handlePointerDown}
        className="relative w-full overflow-hidden py-2 will-change-transform cursor-grab active:cursor-grabbing"
      >
        <div
          ref={trackRef}
          className="flex w-max gap-10 sm:gap-14 md:gap-16 lg:gap-20 px-6 items-center will-change-transform"
        >
          {marqueeItems.map((song, idx) => (
            <TiltedSongCard
              key={`rec-${song.id}-${idx}`}
              song={song}
              idx={idx}
              hoveredIdx={hoveredIdx}
              playingIdx={playingIdx}
              onHoverEnter={handleHoverEnter}
              onHoverLeave={handleHoverLeave}
              onClick={() => handleRedirect(song.spotifyUrl)}
            />
          ))}
        </div>

        {/* Soft edge blur overlays */}
        <div className="absolute top-0 bottom-0 left-0 w-12 md:w-28 bg-gradient-to-r from-[#1b191f] to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 bottom-0 right-0 w-12 md:w-28 bg-gradient-to-l from-[#1b191f] to-transparent pointer-events-none z-10" />
      </motion.div>

      <div className="mt-8 text-center px-6">
        <WordRiseText
          as="p"
          text="A FEW SONGS I CAN RECOMMEND IF YOU'RE LOOKING FOR SOME FRESH TUNES :)"
          stagger={0.03}
          className="font-mono-tech text-xs sm:text-sm font-bold tracking-widest text-[#efecf4]/90 uppercase"
        />
      </div>
    </motion.section>
  );
};
