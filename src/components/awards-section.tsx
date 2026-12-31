"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { Reveal } from "./reveal";
import styles from "./awards-section.module.css";

const awards = [
  {
    file: "WhatsApp Image 2026-12-30 at 4.00.24 PM.jpeg",
    title: "Utkarsh Shikhar Award",
    detail: "Media Nai Subah · 2025",
    alt: "Utkarsh Shikhar Award 2025 plaque naming Manoj Jain Sagar as a distinguished guest",
  },
  {
    file: "WhatsApp Image 2026-12-30 at 4.00.24 PM (1).jpeg",
    title: "Utkarsh Shikhar Award",
    detail: "Media Nai Subah · 2026",
    alt: "Utkarsh Shikhar Award 2026 plaque naming Shri Manoj Jain Sagar as chief guest",
  },
  {
    file: "WhatsApp Image 2026-12-30 at 4.00.24 PM (2).jpeg",
    title: "Recognition of Service",
    detail: "Utkarsh Shikhar Award · 2026",
    alt: "Media Nai Subah and Nature Welfare Council plaque recognising meritorious students and social service, 2026",
  },
  {
    file: "WhatsApp Image 2026-12-30 at 4.00.25 PM.jpeg",
    title: "Mahatma Gandhi Excellence Award",
    detail: "Special Guest · 2026",
    alt: "Mahatma Gandhi Excellence Award 2026 trophy with a Special Guest inscription",
  },
];

function awardSource(file: string) {
  return `/Awards/${encodeURIComponent(file)}`;
}

function AwardCard({
  award,
  index,
  onOpen,
}: {
  award: (typeof awards)[number];
  index: number;
  onOpen: () => void;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(y, { stiffness: 180, damping: 22 });

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -8);
    y.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 10);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className={styles.stage}
      initial={false}
      whileInView={
        reduced ? undefined : { opacity: [0.5, 1], y: [28, 0], rotateX: [8, 0] }
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
    >
      <motion.button
        className={styles.card}
        type="button"
        aria-label={`View ${award.title}, ${award.detail}`}
        aria-haspopup="dialog"
        onClick={onOpen}
        onPointerMove={tilt}
        onPointerLeave={reset}
        onPointerCancel={reset}
        onBlur={reset}
        style={reduced ? undefined : { rotateX, rotateY }}
      >
        <span className={styles.imageFrame}>
          <Image
            src={awardSource(award.file)}
            alt={award.alt}
            width={1200}
            height={1600}
            sizes="(max-width: 1099px) 45vw, 23vw"
          />
          <span className={styles.expand} aria-hidden="true">
            <Expand size={17} />
          </span>
        </span>
        <span className={styles.caption}>
          <span className={styles.number}>0{index + 1}</span>
          <span>
            <span className={styles.title}>{award.title}</span>
            <span className={styles.detail}>{award.detail}</span>
          </span>
        </span>
      </motion.button>
    </motion.div>
  );
}

export function AwardsSection() {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const selected = active === null ? null : awards[active];
  function changeAward(direction: number) {
    setActive((current) =>
      current === null
        ? null
        : (current + direction + awards.length) % awards.length,
    );
  }

  return (
    <section
      className={`section ${styles.section}`}
      aria-labelledby="awards-heading"
      id="awards"
    >
      <div className="container">
        <Reveal className={styles.heading}>
          <div>
            <p className="eyebrow">AWARDS & RECOGNITION</p>
            <h2 id="awards-heading">
              Moments of honour.
              <br />
              <em>A commitment to service.</em>
            </h2>
          </div>
          <p className={styles.intro}>
            A selection of awards and mementos from the collection of Manoj Jain
            (Sagar).
          </p>
        </Reveal>
        <div className={styles.grid}>
          {awards.map((award, index) => (
            <AwardCard
              key={award.file}
              award={award}
              index={index}
              onOpen={() => {
                setActive(index);
                dialog.current?.showModal();
                closeButton.current?.focus();
              }}
            />
          ))}
        </div>
        <p className={styles.hint}>
          Select an award to view the photograph in detail.
        </p>
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="award-dialog-title"
        onClose={() => setActive(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            changeAward(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            changeAward(-1);
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            dialog.current?.close();
        }}
      >
        <div className={styles.toolbar}>
          <span>AWARDS & RECOGNITION</span>
          <button
            ref={closeButton}
            type="button"
            aria-label="Close award photograph"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} />
          </button>
        </div>
        {selected && (
          <>
            <div className={styles.fullImage}>
              <Image
                src={awardSource(selected.file)}
                alt={selected.alt}
                width={1200}
                height={1600}
                sizes="(max-width: 599px) 94vw, 70vw"
              />
            </div>
            <div className={styles.dialogFooter}>
              <button
                type="button"
                aria-label="Previous award"
                onClick={() => changeAward(-1)}
              >
                <ArrowLeft size={20} />
              </button>
              <div aria-live="polite" aria-atomic="true">
                <h3 id="award-dialog-title">{selected.title}</h3>
                <p>
                  {selected.detail}{" "}
                  <span>
                    · {(active ?? 0) + 1} / {awards.length}
                  </span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Next award"
                onClick={() => changeAward(1)}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
