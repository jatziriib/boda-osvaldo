"use client";

import { useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div className="mt-10 flex justify-center">
      <div className="flex items-center gap-4 rounded-full bg-white/80 px-6 py-3 shadow-md backdrop-blur">
        <button
          onClick={togglePlay}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white"
        >
          {playing ? "❚❚" : "▶"}
        </button>

        <div className="flex gap-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className={`h-4 w-1 rounded bg-black ${
                playing ? "animate-pulse" : ""
              }`}
            />
          ))}
        </div>

        <audio ref={audioRef} src="/cancion.mp3" />
      </div>
    </div>
  );
}
