"use client";

import * as React from "react";
import { BRAND } from "@/lib/content";
import { MessageCircle, X, Instagram, Send } from "lucide-react";

export function WhatsAppWidget() {
  const [open, setOpen] = React.useState(false);
  const [show, setShow] = React.useState(false);

  // Reveal after a short scroll so it doesn't crowd the hero on first paint
  React.useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 320) setShow(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-6 sm:right-6 ${
        show ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
      }`}
      aria-live="polite"
    >
      {/* Expanded order panel */}
      {open && (
        <div className="w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-border bg-card shadow-2xl ring-1 ring-black/5">
          {/* Header */}
          <div className="bg-terracotta p-4 text-terracotta-foreground">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta-foreground/20 backdrop-blur">
                  <span className="font-serif text-lg font-bold">FF</span>
                </span>
                <div>
                  <p className="font-serif text-base font-bold leading-tight">
                    Family Farm Bolivia
                  </p>
                  <p className="flex items-center gap-1 text-xs text-terracotta-foreground/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-300 animate-pulse" />
                    Responde en minutos
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar panel de pedido"
                className="rounded-full p-1 transition-colors hover:bg-terracotta-foreground/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-3 p-4">
            <div className="rounded-2xl rounded-tl-sm bg-beige/60 p-3 text-sm text-foreground">
              ¡Hola! 👋 ¿List@ para come sin culpa? Elige cómo quieres hacer tu
              pedido y te respondemos al instante.
            </div>

            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-3 transition-all hover:border-green-400 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-foreground">
                  WhatsApp
                </span>
                <span className="block text-xs text-muted-foreground">
                  {BRAND.whatsappNumber} · Envíos a todo Bolivia
                </span>
              </span>
              <Send className="h-4 w-4 text-green-600 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={BRAND.instagramDm}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-all hover:border-terracotta/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-terracotta to-sage text-white">
                <Instagram className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-foreground">
                  Instagram DM
                </span>
                <span className="block text-xs text-muted-foreground">
                  {BRAND.instagramHandle}
                </span>
              </span>
              <Send className="h-4 w-4 text-terracotta transition-transform group-hover:translate-x-0.5" />
            </a>

            <p className="pt-1 text-center text-[11px] text-muted-foreground">
              Sin Sal & Con Sal · 110 g · Bs 13 · Veganas
            </p>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Cerrar opciones de pedido" : "Hacer un pedido ahora"}
        aria-expanded={open}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl ring-4 ring-green-500/20 transition-all hover:scale-105 hover:bg-green-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-500/40 sm:h-16 sm:w-16"
      >
        {/* Pulse ring */}
        {!open && (
          <span
            aria-hidden
            className="absolute inset-0 animate-ping rounded-full bg-green-500/40"
          />
        )}
        <span className="relative">
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageCircle className="h-7 w-7" />
          )}
        </span>
        {/* Notification dot */}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-[10px] font-bold text-white ring-2 ring-card">
            1
          </span>
        )}
      </button>
    </div>
  );
}
