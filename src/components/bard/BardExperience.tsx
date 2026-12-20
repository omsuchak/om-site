"use client";

import { useState } from "react";
import { Disc3, Feather } from "lucide-react";
import { BardListeningRoom } from "./BardListeningRoom";
import { BardComposeStudio } from "./BardComposeStudio";

export function BardExperience() {
  const [mode, setMode] = useState<"listen" | "compose">("listen");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setMode("listen")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
            mode === "listen"
              ? "bg-amber-500 text-[#160c08]"
              : "border border-amber-200/15 text-amber-100/75 hover:border-amber-300/45"
          }`}
        >
          <Disc3 className="h-3.5 w-3.5" />
          <span>Listening Room</span>
        </button>
        <button
          onClick={() => setMode("compose")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
            mode === "compose"
              ? "bg-amber-500 text-[#160c08]"
              : "border border-amber-200/15 text-amber-100/75 hover:border-amber-300/45"
          }`}
        >
          <Feather className="h-3.5 w-3.5" />
          <span>Compose with Influences</span>
        </button>
      </div>

      {/* Both stay mounted so a composed poem and its settings survive mode switches. */}
      <div hidden={mode !== "listen"}>
        <BardListeningRoom active={mode === "listen"} />
      </div>
      <div hidden={mode !== "compose"}>
        <BardComposeStudio />
      </div>
    </div>
  );
}
