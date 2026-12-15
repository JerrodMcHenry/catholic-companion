"use client";

// Copy an answer with its references, or share a link to it (Defend, 2026-12-15). Plain browser features only: the
// Clipboard API, and the Web Share API where the device has one (phones), otherwise the link is copied. Nothing is
// sent anywhere by the app itself.
import { useState } from "react";

function address(anchor?: string) {
  return `${location.origin}${location.pathname}${anchor ? `#${anchor}` : ""}`;
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers, or a page not served over HTTPS: a hidden text box and the copy command.
    const box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();
    const done = document.execCommand("copy");
    box.remove();
    return done;
  }
}

const button =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-page px-3.5 text-base font-medium text-accent transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink";

/** "Copy answer" (the text given, then the link) and "Share link". `anchor` is the id the link points to. */
export function CopyShare({ text, title, anchor, copyLabel = "Copy answer" }: { text: string; title: string; anchor?: string; copyLabel?: string }) {
  const [status, setStatus] = useState("");
  const say = (s: string) => {
    setStatus(s);
    window.setTimeout(() => setStatus((now) => (now === s ? "" : now)), 2500);
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={button} onClick={async () => say((await copy(`${text}\n\n${address(anchor)}`)) ? "Answer copied" : "Copying is not available here")}>
        <svg aria-hidden viewBox="0 0 24 24" className="size-[1.125rem]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8.5" y="8.5" width="11" height="12" rx="2" />
          <path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2" />
        </svg>
        {copyLabel}
      </button>
      <button
        type="button"
        className={button}
        onClick={async () => {
          const url = address(anchor);
          if (typeof navigator.share === "function") {
            try {
              await navigator.share({ title, url });
              return;
            } catch (e) {
              if ((e as Error).name === "AbortError") return; // The person closed the share sheet.
            }
          }
          say((await copy(url)) ? "Link copied" : "Copying is not available here");
        }}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-[1.125rem]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.5 14.5l5-5M8 11l-2 2a3.5 3.5 0 0 0 5 5l2-2M16 13l2-2a3.5 3.5 0 0 0-5-5l-2 2" />
        </svg>
        Share link
      </button>
      <span role="status" aria-live="polite" className="text-base font-medium text-gold-ink">
        {status}
      </span>
    </div>
  );
}
