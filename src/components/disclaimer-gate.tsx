"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { disclaimer } from "@/lib/content";

const storageKey = "remedium-disclaimer-v1";
const changeEvent = "remedium-consent-change";
type Status = "pending" | "accepted" | "declined";
let memoryStatus: Status = "pending";

function snapshot(): Status {
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved === "accepted" || saved === "declined") return saved;
  } catch {
    /* Storage may be unavailable; keep the choice in memory. */
  }
  return memoryStatus;
}
function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}
function choose(status: Status) {
  memoryStatus = status;
  try {
    if (status === "pending") sessionStorage.removeItem(storageKey);
    else sessionStorage.setItem(storageKey, status);
  } catch {
    /* The current page still works without browser storage. */
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function DisclaimerGate({ children }: { children: ReactNode }) {
  const status = useSyncExternalStore(
    subscribe,
    snapshot,
    () => "pending" as Status,
  );
  const dialog = useRef<HTMLDivElement>(null);
  const acceptButton = useRef<HTMLButtonElement>(null);
  const exitHeading = useRef<HTMLHeadingElement>(null);
  const previousStatus = useRef<Status>("pending");

  useEffect(() => {
    if (status === "pending") {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      acceptButton.current?.focus({ preventScroll: true });
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
    if (status === "declined") exitHeading.current?.focus();
    if (status === "accepted" && previousStatus.current === "pending") {
      const main = document.getElementById("main");
      main?.focus({ preventScroll: true });
    }
    previousStatus.current = status;
  }, [status]);

  function decline() {
    choose("declined");
    // Browsers generally allow this only for script-opened tabs.
    // The exit screen below remains if the browser blocks closing.
    try {
      window.close();
    } catch {
      /* Retain the exit screen. */
    }
  }

  return (
    <>
      {status !== "declined" && (
        <div
          inert={status !== "accepted"}
          aria-hidden={status !== "accepted" ? true : undefined}
        >
          {children}
        </div>
      )}
      {status === "pending" && (
        <div className="disclaimer-backdrop">
          <div
            ref={dialog}
            className="disclaimer-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="entry-disclaimer-title"
            aria-describedby="entry-disclaimer-copy"
            onKeyDown={(event) => {
              if (event.key === "Escape") event.preventDefault();
              if (event.key !== "Tab") return;
              const buttons =
                dialog.current?.querySelectorAll<HTMLButtonElement>("button");
              if (!buttons?.length) return;
              const first = buttons[0],
                last = buttons[buttons.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
              }
            }}
          >
            <div className="disclaimer-dialog-heading">
              <h2 id="entry-disclaimer-title">{disclaimer.title}</h2>
            </div>
            <div className="disclaimer-dialog-body">
              <div id="entry-disclaimer-copy">
                {disclaimer.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="disclaimer-actions">
                <button
                  ref={acceptButton}
                  type="button"
                  onClick={() => choose("accepted")}
                >
                  Accept
                </button>
                <button type="button" onClick={decline}>
                  Not Accepted
                </button>
              </div>
              <noscript>
                <p className="disclaimer-noscript">
                  Please enable JavaScript to accept the disclaimer and enter
                  this website.
                </p>
              </noscript>
            </div>
          </div>
        </div>
      )}
      {status === "declined" && (
        <section className="disclaimer-exit">
          <div>
            <p className="eyebrow">REMEDIUM LAW FIRM</p>
            <h1 ref={exitHeading} tabIndex={-1}>
              You have left the website.
            </h1>
            <p>
              The disclaimer was not accepted. You may close this tab or window.
            </p>
            <button
              className="button"
              type="button"
              onClick={() => choose("pending")}
            >
              Return to disclaimer
            </button>
          </div>
        </section>
      )}
    </>
  );
}
