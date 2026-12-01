import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-hidden">
      {/* Subtle Ambient Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[680px] rounded-full bg-indigo-600/20 blur-[120px]" />

      {/* Top Minimal Navbar */}
      <header className="w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center font-bold text-slate-950 text-sm shadow-md shadow-indigo-500/20">
            AA
          </div>
          <span className="font-semibold tracking-tight text-slate-200">
            THIS this is ayana aly having fun with Next.js 13 App Router + Tailwind CSS + Vercel CI/CD
          </span>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          App Running
        </span>
      </header>

      {/* Main Hero Card */}
      <main className="w-full max-w-2xl mx-auto px-6 my-auto z-10">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
          {/* Next.js Logo */}
          <div className="mb-8 inline-flex items-center rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-2.5">
            <Image
              className="invert opacity-90"
              src="/next.svg"
              alt="Next.js logo"
              width={110}
              height={24}
              priority
            />
          </div>

          {/* Heading & Intro */}
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Hi, this is{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              Ayan Ali
            </span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8">
            Next.js application up and running. Ready to build, containerize, and
            ship modern web experiences.
          </p>

          {/* Info Box */}
          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-2.5">
              <span className="text-indigo-400">❯</span>
              <span>Editing</span>
              <code className="rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 text-indigo-300">
                app/page.tsx
              </code>
            </div>
            <span className="text-slate-500 text-xs">Next.js App Router</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm px-6 py-3.5 transition-all shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/40 active:scale-[0.99]"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="invert"
                src="/vercel.svg"
                alt="Vercel logomark"
                width={16}
                height={16}
              />
              Deploy Project
            </a>

            <a
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-slate-600 text-slate-200 font-medium text-sm px-6 py-3.5 transition-all active:scale-[0.99]"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Next.js Docs →
            </a>
          </div>
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="w-full max-w-5xl mx-auto px-6 py-8 flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs sm:text-sm text-slate-500 z-10">
        <p>© {new Date().getFullYear()} Ayan Ali. Built with Next.js & Tailwind CSS.</p>

        <div className="flex items-center gap-6">
          <a
            className="flex items-center gap-1.5 hover:text-slate-300 transition-colors"
            href="https://nextjs.org/learn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              className="invert opacity-60"
              src="/file.svg"
              alt="File icon"
              width={14}
              height={14}
            />
            Learn
          </a>
          <a
            className="flex items-center gap-1.5 hover:text-slate-300 transition-colors"
            href="https://vercel.com/templates?framework=next.js"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              className="invert opacity-60"
              src="/window.svg"
              alt="Window icon"
              width={14}
              height={14}
            />
            Examples
          </a>
          <a
            className="flex items-center gap-1.5 hover:text-slate-300 transition-colors"
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              className="invert opacity-60"
              src="/globe.svg"
              alt="Globe icon"
              width={14}
              height={14}
            />
            Next.js.org
          </a>
        </div>
      </footer>
    </div>
  );
}