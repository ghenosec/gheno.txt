"use client";

import { useEffect, useRef, useState } from "react";

const BOOT_LINES = [
  "Starting GH-OS kernel 2.6...",
  "Loading essential modules...",
  "Detecting connected devices...",
  "Mounting /home/gheno...",
  "Mounting /resume...",
  "Loading experience.log...",
  "Indexing ~/projetos...",
  "Loading destaques.img...",
  "Configuring display...",
  "Starting network interfaces...",
  "Restoring previous session...",
  "Loading graphical session...",
  "Performing final system checks...",
  "GH-OS is ready to use.",
];

const BOOT_MS = 5000;
const END_PAUSE_MS = 350;
const LINE_MS = Math.round((BOOT_MS - END_PAUSE_MS) / BOOT_LINES.length);

/** Sequência de boot (~5s). Qualquer tecla ou o botão "pular" encerra na hora. */
export default function BiosLoader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const done = useRef(false);
  const finish = useRef(onComplete);
  finish.current = onComplete;

  useEffect(() => {
    const end = () => {
      if (done.current) return;
      done.current = true;
      finish.current();
    };
    const timer = setInterval(() => {
      setCount((c) => {
        if (c >= BOOT_LINES.length) {
          clearInterval(timer);
          setTimeout(end, END_PAUSE_MS);
          return c;
        }
        return c + 1;
      });
    }, LINE_MS);
    window.addEventListener("keydown", end);
    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", end);
    };
  }, []);

  const progress = Math.round((count / BOOT_LINES.length) * 100);

  return (
    <div className="scanlines relative flex h-dvh flex-col bg-[radial-gradient(circle_at_center,#0b0f0b,#000)] font-mono text-[13px] text-neutral-200">
      <div className="flex items-center justify-between px-6 pt-6 text-neutral-500 sm:px-10 sm:pt-8">
        <span>GH-OS BIOS v2.0 · Lucas Carmona Gheno</span>
        <button
          type="button"
          onClick={() => {
            if (!done.current) {
              done.current = true;
              onComplete();
            }
          }}
          className="rounded border border-neutral-700 px-2 py-1 text-xs text-neutral-300 transition-colors hover:border-retroGreen hover:text-retroGreen"
        >
          Pular <span className="hidden sm:inline">[qualquer tecla]</span>
        </button>
      </div>

      <div className="flex-1 overflow-hidden px-6 py-6 sm:px-10" aria-live="polite" aria-atomic="false">
        {BOOT_LINES.slice(0, count).map((line) => (
          <p key={line} className="leading-7">
            <span className="text-neutral-500">[ </span>
            <span className="text-retroGreen">OK</span>
            <span className="text-neutral-500"> ] </span>
            {line}
          </p>
        ))}
        <span className="inline-block h-4 w-2 translate-y-1 animate-blink bg-retroGreen" aria-hidden="true" />
      </div>

      <div className="px-6 pb-8 sm:px-10">
        <div className="mb-2 flex justify-between text-xs text-neutral-500">
          <span>Inicializando sistema</span>
          <span>{progress}%</span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-neutral-800"
          role="progressbar"
          aria-label="Progresso da inicialização"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full bg-retroGreen transition-[width] duration-100" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
