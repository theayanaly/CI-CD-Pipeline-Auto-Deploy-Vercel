"use client";

import React, { useState } from "react";

export default function HomePage() {
  const [mode, setMode] = useState<"limitless" | "hype" | "chill">("limitless");

  const modeConfig = {
    limitless: {
      badge: "Focusing on CI/CD & Next.js",
      aura: "from-sky-400 via-indigo-400 to-pink-400",
      ring: "border-sky-300/80 shadow-[0_0_35px_rgba(56,189,248,0.45)]",
      btnText: "Limitless Glow",
    },
    hype: {
      badge: "Shipping to Production!",
      aura: "from-pink-400 via-fuchsia-400 to-sky-400",
      ring: "border-pink-300/90 shadow-[0_0_40px_rgba(244,114,182,0.5)]",
      btnText: "Hype Mode Active",
    },
    chill: {
      badge: "Vibing with Clean Code",
      aura: "from-cyan-300 via-sky-200 to-rose-200",
      ring: "border-cyan-200/80 shadow-[0_0_35px_rgba(125,211,252,0.4)]",
      btnText: "Chill Mode Active",
    },
  }[mode];

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-100 via-white to-pink-100 text-slate-900 flex items-center justify-center px-4 py-10">
      {/* Cool Animated Background Blobs (Light Blue, Pink, White) */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sky-300/45 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-pink-300/45 blur-3xl animate-blob-slow" />
      <div className="pointer-events-none absolute -bottom-28 left-1/3 h-96 w-96 rounded-full bg-white/80 blur-3xl animate-pulse" />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/80 bg-white/75 p-6 sm:p-9 shadow-[0_20px_60px_rgba(56,189,248,0.18)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(244,114,182,0.22)]">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-sky-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            App Running
          </span>
          <span className="text-xs font-medium text-slate-600">
            {modeConfig.badge}
          </span>
        </div>

        {/* Character + Profile Info */}
        <div className="flex flex-col sm:flex-row items-center gap-7">
          {/* Animated Real Anime Character Avatar */}
          <div className="relative shrink-0 animate-float">
            {/* Rotating Cool Gradient Aura */}
            <div
              className={`absolute -inset-2 rounded-full bg-gradient-to-tr ${modeConfig.aura} opacity-75 blur-md animate-spin-slow`}
            />
            <div
              className={`relative h-36 w-36 sm:h-40 sm:w-40 overflow-hidden rounded-full border-4 bg-white transition-all duration-500 ${modeConfig.ring}`}
            >
              <img
                src="/gojo.png"
                alt="Satoru Gojo anime character"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center sm:text-left space-y-2.5">
            <span className="inline-block rounded-md bg-gradient-to-r from-sky-100 to-pink-100 border border-sky-200/80 px-2.5 py-1 text-xs font-bold tracking-wider text-slate-700">
              NEXT.JS
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Hi, this is{" "}
              <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-pink-500 bg-clip-text text-transparent">
                Ayan Ali
              </span>
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Next.js application up and running with smooth motion, anime
              vibes, and automated CI/CD.
            </p>
          </div>
        </div>

        {/* File Info Bar */}
        <div className="mt-7 flex items-center justify-between rounded-2xl border border-sky-200/70 bg-white/80 px-4 py-3 font-mono text-xs text-slate-700 shadow-inner">
          <div>
            <span className="text-slate-400 mr-2">&gt; Editing</span>
            <span className="rounded-md bg-gradient-to-r from-sky-100 to-pink-100 px-2 py-0.5 font-semibold text-indigo-700">
              app/page.tsx
            </span>
          </div>
          <span className="hidden sm:inline text-slate-500">
            Next.js App Router
          </span>
        </div>

        {/* Interactive Cool Color Mode Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMode("hype")}
            className="rounded-xl bg-gradient-to-r from-sky-500 to-pink-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-400/25 transition-all duration-200 hover:brightness-105 active:scale-95 cursor-pointer"
          >
            Power Up Anime Mode
          </button>

          <button
            type="button"
            onClick={() => setMode("chill")}
            className="rounded-xl border border-sky-200 bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-sky-50 active:scale-95 cursor-pointer"
          >
            Chill Vibe
          </button>

          <button
            type="button"
            onClick={() => setMode("limitless")}
            className="rounded-xl border border-pink-200 bg-pink-50/80 px-4 py-2.5 text-sm font-semibold text-pink-700 transition-all duration-200 hover:bg-pink-100/80 active:scale-95 cursor-pointer"
          >
            Reset Aura
          </button>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-9px);
          }
        }
        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes blobMove {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(18px, -16px) scale(1.06);
          }
        }
        .animate-float {
          animation: float 3.6s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spinSlow 9s linear infinite;
        }
        .animate-blob {
          animation: blobMove 7s ease-in-out infinite;
        }
        .animate-blob-slow {
          animation: blobMove 10s ease-in-out infinite reverse;
        }
      `}</style>
    </main>
  );
}