"use client";

import { useRef, useState } from "react";

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = 0;
    audioRef.current.play();
    setPlaying(true);

    audioRef.current.onended = () => setPlaying(false);
  };

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center gap-8">
      <h1 className="text-white text-4xl font-bold tracking-widest uppercase">
        Fahhh
      </h1>

      <button
        onClick={handlePlay}
        aria-label="Play sound"
        className="relative flex items-center justify-center w-24 h-24 rounded-full border-4 border-white text-white hover:bg-white hover:text-black cursor-pointer transition-all duration-300"
      >
        {playing ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-10 h-10"
          >
            <path d="M6 5h2v14H6V5zm10 0h2v14h-2V5z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-10 h-10 translate-x-0.5"
          >
            <path d="M8 5v14l11-7L8 5z" />
          </svg>
        )}

        {playing && (
          <span className="absolute inset-0 rounded-full border-4 border-white animate-ping opacity-40" />
        )}
      </button>

      <p className="text-gray-500 text-sm">
        {playing ? "Playing…" : "Press to play."}
      </p>

      <audio ref={audioRef} src="/fahhh.mp3" preload="auto" />
    </main>
  );
}
