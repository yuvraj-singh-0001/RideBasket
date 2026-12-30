import React, { useEffect, useRef, useState } from 'react';

export default function SplashScreen({ onRevealStart, onFinish }) {
  const videoRef = useRef(null);
  const startedRef = useRef(false);
  // 'playing' -> 'revealing' (2 soft circular rims lead the LIVE page expanding directly out from bottom-left!)
  const [phase, setPhase] = useState('playing');
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const triggerSpread = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setPhase('revealing');
    onRevealStart?.();

    // Unmount video & leading rims cleanly after the live page circle reaches 160vmax (full coverage)
    timersRef.current.push(
      setTimeout(() => {
        onFinish?.();
      }, 1160)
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
          timersRef.current.push(setTimeout(triggerSpread, 1400));
        });
      }
    }

    // Safety cap if browser delays the video ended event
    timersRef.current.push(setTimeout(triggerSpread, 7400));
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    if (video.currentTime > 0 && !isVideoReady) {
      setIsVideoReady(true);
    }
    if (video.duration - video.currentTime <= 0.22 && phase === 'playing') {
      triggerSpread();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-30 overflow-hidden bg-black ${
        phase === 'revealing' ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-label="RideBasket Launch"
    >
      {/* Pure black splash video layer underneath */}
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
            onEnded={triggerSpread}
            onError={() => {
              setVideoFailed(true);
              timersRef.current.push(setTimeout(triggerSpread, 1200));
            }}
            className={`h-full w-full bg-black object-cover transition-opacity duration-100 lg:w-auto lg:max-w-[460px] lg:object-contain ${
              isVideoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div
            onClick={triggerSpread}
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

      {/* Leading soft circular rims (NO white solid pause — live page expands RIGHT BEHIND these at z-50!) */}
      {phase === 'revealing' && (
        <>
          <div
            className="pointer-events-none fixed bottom-0 left-0 z-40 h-[320vmax] w-[320vmax] rounded-full animate-corner-spread-dark"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, #241913 0%, #191310 65%, #120e0c 100%)',
              willChange: 'transform',
            }}
          />
          <div
            className="pointer-events-none fixed bottom-0 left-0 z-40 h-[320vmax] w-[320vmax] rounded-full animate-corner-spread-warm"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, #a24a27 0%, #7f361b 55%, #552312 100%)',
              willChange: 'transform',
            }}
          />
        </>
      )}
    </div>
  );
}
