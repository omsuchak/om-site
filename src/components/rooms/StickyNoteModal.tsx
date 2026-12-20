"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Mail, Send, X } from "lucide-react";

interface StickyNoteModalProps {
  onClose: () => void;
}

const TARGET_EMAIL = "Om.suchak1@proton.me";

export function StickyNoteModal({ onClose }: StickyNoteModalProps) {
  const [name, setName] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !replyEmail.trim() || !message.trim()) return;
    setStatus("sending");
    setErrorText("");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Sticky note from ${name.trim()} (omsuchak.com)`,
          name: name.trim(),
          email: replyEmail.trim(),
          message: message.trim(),
          _captcha: "false",
        }),
      });

      if (!res.ok) {
        throw new Error("Could not send right now.");
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorText("Direct send was blocked — you can open it in your mail app below.");
    }
  };

  const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
    `Note from ${name.trim() || "omsuchak.com"}`
  )}&body=${encodeURIComponent(message.trim())}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#050406]/75 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16, rotate: -1 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-[24px] border border-amber-300/30 bg-gradient-to-b from-[#2b170c] to-[#160b07] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-7"
      >
        {/* Warm sticky-note amber top accent strip */}
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500" />

        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400/90">
              Sticky Notes · Desk
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-amber-50">
              Leave a note for Om
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close sticky note"
            className="rounded-full border border-amber-200/15 p-1.5 text-amber-100/70 transition hover:border-amber-300/40 hover:bg-amber-900/40 hover:text-amber-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {status === "sent" ? (
          <div className="space-y-4 py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber-300/40 bg-amber-500/20 text-amber-300">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl text-amber-50">Note stuck to the desk</h3>
            <p className="text-sm text-amber-100/70">
              Your message is on its way to Om&apos;s inbox.
            </p>
            <button
              onClick={onClose}
              className="mt-2 inline-flex items-center rounded-full border border-amber-300/35 bg-amber-500/20 px-5 py-2 text-xs font-medium text-amber-100 transition hover:bg-amber-500/30"
            >
              Back to the room
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-amber-200/60">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-amber-200/15 bg-[#120906]/80 px-3.5 py-2.5 text-sm text-amber-50 placeholder-amber-200/30 outline-none transition focus:border-amber-400/50"
                />
              </div>
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-amber-200/60">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={replyEmail}
                  onChange={(e) => setReplyEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-amber-200/15 bg-[#120906]/80 px-3.5 py-2.5 text-sm text-amber-50 placeholder-amber-200/30 outline-none transition focus:border-amber-400/50"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-amber-200/60">
                Note
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a note to Om..."
                className="w-full resize-none rounded-xl border border-amber-200/15 bg-[#120906]/80 px-3.5 py-3 text-sm leading-relaxed text-amber-50 placeholder-amber-200/30 outline-none transition focus:border-amber-400/50"
              />
            </div>

            {status === "error" && (
              <p className="text-xs text-amber-300/90">{errorText}</p>
            )}

            <div className="flex items-center justify-between gap-3 pt-1">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 text-xs text-amber-200/60 transition hover:text-amber-200"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Open in mail app</span>
              </a>

              <button
                type="submit"
                disabled={
                  status === "sending" ||
                  !name.trim() ||
                  !replyEmail.trim() ||
                  !message.trim()
                }
                className="inline-flex items-center gap-2 rounded-full border border-amber-300/45 bg-amber-500/25 px-5 py-2 text-xs font-medium text-amber-50 transition hover:bg-amber-500/40 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{status === "sending" ? "Sending..." : "Send Note"}</span>
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
