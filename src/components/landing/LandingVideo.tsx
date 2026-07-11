import { useRef, useState } from "react";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";

interface LandingVideoProps {
  src: string;
  label: string;
  className?: string;
}

export function LandingVideo({ src, label, className = "" }: LandingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void video.requestFullscreen();
    }
  };

  return (
    <div className={`landing-video-frame is-playing ${className}`.trim()}>
      <video
        ref={videoRef}
        className="landing-video"
        src={src}
        preload="metadata"
        autoPlay
        muted={muted}
        loop
        playsInline
        controls={false}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className="landing-video-controls">
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        >
          {playing ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
        </button>
        <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
        <button type="button" onClick={toggleFullscreen} aria-label="Fullscreen">
          <Maximize2 size={16} />
        </button>
      </div>
    </div>
  );
}
