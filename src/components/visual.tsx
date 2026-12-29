"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
const Scene = dynamic(() => import("./scene"), { ssr: false });
class VisualBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function Visual({
  variant = 0,
  large = false,
}: {
  variant?: number;
  large?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting && !motion.matches && desktop.matches);
      },
      { rootMargin: "120px" },
    );
    const update = () => {
      setActive(
        !motion.matches &&
          desktop.matches &&
          element.getBoundingClientRect().bottom > 0 &&
          element.getBoundingClientRect().top < window.innerHeight + 120,
      );
    };
    observer.observe(element);
    motion.addEventListener("change", update);
    desktop.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      desktop.removeEventListener("change", update);
    };
  }, []);
  return (
    <div
      ref={ref}
      className={`visual ${large ? "visual-large" : ""}`}
      aria-hidden="true"
    >
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div
        className="architecture-fallback"
        style={{ opacity: active && ready ? 0 : 1 }}
      >
        <div className="temple-roof" />
        <div className="temple-top" />
        <div className="temple-columns">
          {[0, 1, 2].map((i) => (
            <span key={i} />
          ))}
        </div>
        <div className="temple-base" />
      </div>
      {active && (
        <div className="canvas-layer">
          <VisualBoundary>
            <Scene variant={variant} onReady={setReady} />
          </VisualBoundary>
        </div>
      )}
      <span className="visual-caption">PERSPECTIVE. PRINCIPLE. PURPOSE.</span>
    </div>
  );
}
