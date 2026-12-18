"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BiosLoader from "../components/BiosLoader";
import { profile } from "@/data/profile";

const BOOTED_KEY = "gheno:booted";
const LEAVE_MS = 450;

type Phase = "checking" | "boot" | "ready" | "leaving";

const Start = () => {
  const [phase, setPhase] = useState<Phase>("checking");
  const router = useRouter();

  // Na primeira visita roda o boot; nas próximas (ou com movimento reduzido) vai direto para o START.
  useEffect(() => {
    router.prefetch("/resume");
    let skip = matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      skip ||= localStorage.getItem(BOOTED_KEY) === "1";
    } catch {}
    setPhase(skip ? "ready" : "boot");
  }, [router]);

  const finishBoot = () => {
    try {
      localStorage.setItem(BOOTED_KEY, "1");
    } catch {}
    setPhase("ready");
  };

  const enter = () => {
    if (phase === "leaving") return;
    setPhase("leaving");
    setTimeout(() => router.push("/resume"), LEAVE_MS);
  };

  if (phase === "checking") return <div className="h-dvh bg-black" />;
  if (phase === "boot") return <BiosLoader onComplete={finishBoot} />;

  return (
    <main
      className={`scanlines relative flex h-dvh items-center justify-center bg-black font-mono text-neutral-100 transition-opacity duration-500 ${
        phase === "leaving" ? "opacity-0" : "animate-enter"
      }`}
    >
      <div className="w-11/12 max-w-md border-2 border-neutral-200 p-6 text-center sm:p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">GH-OS</p>
        <h1 className="mt-3 text-lg sm:text-xl">{profile.name}</h1>
        <p className="mt-1 text-sm text-neutral-400">{profile.role}</p>
        <p className="mb-6 mt-6 text-sm">
          Pressione START para entrar
          <span className="ml-1 inline-block h-[2px] w-3 animate-blink bg-neutral-100 align-baseline" aria-hidden="true" />
        </p>
        <button
          type="button"
          autoFocus
          onClick={enter}
          disabled={phase === "leaving"}
          className="border-2 border-neutral-100 px-6 py-2 tracking-widest transition-colors hover:bg-neutral-100 hover:text-black focus-visible:bg-neutral-100 focus-visible:text-black disabled:opacity-60"
        >
          START
        </button>
        <button
          type="button"
          onClick={() => setPhase("boot")}
          className="mt-6 block w-full text-xs text-neutral-500 underline-offset-4 hover:text-retroGreen hover:underline"
        >
          reiniciar sequência de boot
        </button>
      </div>
    </main>
  );
};

export default Start;
