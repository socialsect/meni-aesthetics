"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";

class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

let webgl: boolean | undefined;
const hasWebGL = () => {
  if (webgl === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl;
};

/** Mounts a canvas shortly before it is needed and stops it while it is off screen. */
export function Near({
  children,
  className,
}: {
  children: (active: boolean) => ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasWebGL()) return;
    const soon = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), {
      rootMargin: "150% 0px",
    });
    const seen = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    soon.observe(el);
    seen.observe(el);
    return () => {
      soon.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className={className}>
      {mounted && <Quiet>{children(active)}</Quiet>}
    </div>
  );
}
