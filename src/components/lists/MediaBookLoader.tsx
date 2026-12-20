"use client";

import dynamic from "next/dynamic";

// StPageFlip touches `window` at import time, so the book renders client-side only.
export const MediaBookLoader = dynamic(
  () => import("./MediaBook").then((m) => m.MediaBook),
  { ssr: false, loading: () => <div className="h-[640px]" /> }
);
