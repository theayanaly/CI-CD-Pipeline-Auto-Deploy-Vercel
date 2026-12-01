"use client";

import React, { useState } from "react";

export default function HomePage() {
  const [mood, setMood] = useState<"focus" | "hype" | "chill">("focus");

  const statusText = {
    focus: "Focusing on CI/CD & Next.js",
    hype: "Shipping to Production!",
    chill: "Vibing with Clean Code",
  }[mood];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#060813] text-white flex items-center justify-center px-4 py-10">
      {/* Animated Background Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl animate-pulse" />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl animate-pulse"
        style={{ animationDelay: "1.2s" }}
      />

      {/* Main Card with Entrance & Subtle Float */}
      <div className="relative z-10 w-full max-w-xl rounded-3xl border border-white/10 bg-[#0b1021]/90 p-7 sm:p-9 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-indigo-400/30 hover:-translate-y-1">
        {/* Top Badge Row */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            App Running
          </span>
          <span className="text-xs text-slate-400">{statusText}</span>
        </div>

        {/* Anime Character + Greeting */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Anime Character SVG */}
          <div className="relative shrink-0 animate-float">
            <div className="absolute inset-0 rounded-full bg-indigo-500/25 blur-xl scale-90" />
            <svg
              viewBox="0 0 180 180"
              className="relative h-36 w-36 drop-shadow-[0_10px_24px_rgba(99,102,241,0.35)]"
              role="img"
              aria-label="Anime style developer character"
            >
              {/* Aura / Speed lines */}
              <circle
                cx="90"
                cy="90"
                r="76"
                fill="none"
                stroke="rgba(129, 140, 248, 0.25)"
                strokeWidth="2"
                strokeDasharray="8 8"
              />

              {/* Shoulders / Hoodie */}
              <path
                d="M36 164 C40 126, 62 114, 90 114 C118 114, 140 126, 144 164 Z"
                fill="#1e293b"
                stroke="#475569"
                strokeWidth="2"
              />
              {/* Hoodie Collar / Accent */}
              <path
                d="M68 116 L90 138 L112 116"
                fill="none"
                stroke="#6366f1"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Neck */}
              <rect x="79" y="96" width="22" height="22" rx="8" fill="#f1c29b" />

              {/* Face */}
              <path
                d="M54 62 C54 38, 126 38, 126 62 C126 88, 112 106, 90 109 C68 106, 54 88, 54 62 Z"
                fill="#fbd3b3"
                stroke="#eab38b"
                strokeWidth="1.5"
              />

              {/* Eyes (with blink animation) */}
              <g className="origin-center animate-blink">
                {/* Left Eye */}
                <ellipse cx="73" cy="74" rx="7" ry="8.5" fill="#0f172a" />
                <circle cx="71" cy="71" r="2.6" fill="#ffffff" />
                <circle cx="75" cy="77" r="1.2" fill="#818cf8" />

                {/* Right Eye */}
                <ellipse cx="107" cy="74" rx="7" ry="8.5" fill="#0f172a" />
                <circle cx="105" cy="71" r="2.6" fill="#ffffff" />
                <circle cx="109" cy="77" r="1.2" fill="#818cf8" />
              </g>

              {/* Eyebrows */}
              <path
                d="M64 62 Q73 58 81 62"
                fill="none"
                stroke="#1e1b4b"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M99 62 Q107 58 116 62"
                fill="none"
                stroke="#1e1b4b"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Blush */}
              <ellipse cx="64" cy="84" rx="5" ry="2.5" fill="#fb7185" opacity="0.35" />
              <ellipse cx="116" cy="84" rx="5" ry="2.5" fill="#fb7185" opacity="0.35" />

              {/* Expression Mouth based on state */}
              {mood === "hype" ? (
                <path
                  d="M81 89 Q90 99 99 89 Z"
                  fill="#f43f5e"
                  stroke="#9f1239"
                  strokeWidth="1.5"
                />
              ) : mood === "chill" ? (
                <path
                  d="M82 90 Q90 95 98 90"
                  fill="none"
                  stroke="#7c2d12"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M84 90 Q90 94 96 90"
                  fill="none"
                  stroke="#7c2d12"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />
              )}

              {/* Spiky Anime Hair (Back & Front Bangs) */}
              <path
                d="M48 66 L38 52 L54 46 L50 28 L72 34 L82 18 L96 32 L114 20 L114 38 L134 36 L124 54 L136 66 C126 52, 114 48, 104 62 L98 48 L88 65 L78 49 L66 66 C58 55, 52 58, 48 66 Z"
                fill="#111827"
                stroke="#4f46e5"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Text Content */}
          <div className="text-center sm:text-left space-y-2">
            <span className="inline-block rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold tracking-wide text-slate-200">
              NEXT.JS
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Hi, this is{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Ayan Ali
              </span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Next.js application up and running with smooth motion, anime vibes,
              and automated CI/CD.
            </p>
          </div>
        </div>

        {/* Code Bar */}
        <div className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-mono text-xs text-slate-300">
          <div>
            <span className="text-slate-500 mr-2">&gt; Editing</span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-indigo-300">
              app/page.tsx
            </span>
          </div>
          <span className="hidden sm:inline text-slate-500">
            Next.js App Router
          </span>
        </div>

        {/* Interactive Mood / Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMood(mood === "hype" ? "focus" : "hype")}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:bg-indigo-500 active:scale-95 cursor-pointer"
          >
            {mood === "hype" ? "Back to Focus" : "Power Up Anime Mode"}
          </button>

          <button
            type="button"
            onClick={() => setMood(mood === "chill" ? "focus" : "chill")}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:bg-white/10 active:scale-95 cursor-pointer"
          >
            {mood === "chill" ? "Focus Mode" : "Chill Vibe"}
          </button>
        </div>
      </div>

      {/* Custom Keyframe Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @keyframes blink {
          0%,
          92%,
          100% {
            transform: scaleY(1);
          }
          96% {
            transform: scaleY(0.08);
          }
        }
        .animate-float {
          animation: float 3.6s ease-in-out infinite;
        }
        .animate-blink {
          animation: blink 4.5s infinite;
        }
      `}</style>
    </main>
  );
}