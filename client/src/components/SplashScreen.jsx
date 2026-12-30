import React, { useEffect, useRef, useState } from 'react';

export default function SplashScreen({ onRevealApp, onFinish }) {
  const videoRef = useRef(null);
  const startedRef = useRef(false);
  // 'playing' -> 'revealing' (one-way corner wave expands out and reveals the live app directly inside it!)
  const [phase, setPhase] = useState('playing');
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const triggerReveal = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setPhase('revealing');
    onRevealApp?.();

    // Unmount video & leading rims cleanly after the one-way corner expansion covers 100% of viewport
    timersRef.current.push(
      setTimeout(() => {
        onFinish?.();
      }, 1220)
    );
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      clearAllTimers();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setVideoFailed(true);
          timersRef.current.push(setTimeout(triggerReveal, 1400));
        });
      }
    }

    // Safety cap if browser delays the video ended event
    timersRef.current.push(setTimeout(triggerReveal, 7400));
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    if (video.currentTime > 0 && !isVideoReady) {
      setIsVideoReady(true);
    }
    if (video.duration - video.currentTime <= 0.22 && phase === 'playing') {
      triggerReveal();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-40 overflow-hidden bg-black ${
        phase === 'revealing' ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-label="RideBasket Launch"
    >
      {/* Pure black splash video layer underneath the expanding corner reveal */}
      <div
        className={`flex h-full w-full items-center justify-center bg-black ${
          phase === 'revealing' ? 'animate-wave-video-hold' : ''
        }`}
      >
        {!videoFailed ? (
          <video
            ref={videoRef}
            src="/shalash-screen.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onPlaying={() => setIsVideoReady(true)}
            onTimeUpdate={handleTimeUpdate}
            onEnded={triggerReveal}
            onError={() => {
              setVideoFailed(true);
              timersRef.current.push(setTimeout(triggerReveal, 1200));
            }}
            className={`h-full w-full bg-black object-cover transition-opacity duration-100 lg:w-auto lg:max-w-[460px] lg:object-contain ${
              isVideoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div
            onClick={triggerReveal}
            className="flex h-full w-full cursor-pointer items-center justify-center bg-black"
          >
            <img
              src="/mainlogo.png"
              alt="RideBasket"
              className="animate-logo-breathe h-44 w-44 object-contain sm:h-52 sm:w-52"
            />
          </div>
        )}
      </div>

      {/* Subtle one-way leading rims sweeping ahead of the live app — never retract */}
      {phase === 'revealing' && (
        <>
          <div
            className="fixed inset-0 animate-wave-rim-dark"
            style={{
              background:
                'linear-gradient(135deg, #1b1512 0%, #2b1d16 55%, #14100e 100%)',
              willChange: 'clip-path',
            }}
          />
          <div
            className="fixed inset-0 animate-wave-rim-warm"
            style={{
              background:
                'linear-gradient(135deg, #7c351c 0%, #a54b29 50%, #5c2715 100%)',
              willChange: 'clip-path',
            }}
          />
        </>
      )}
    </div>
  );
}
