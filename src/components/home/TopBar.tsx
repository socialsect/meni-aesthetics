"use client";

import { useEffect, useState } from "react";
import { Header } from "../Header";

/** After the first scene, the header comes back whenever the visitor scrolls up. */
export function TopBar({ after }: { after?: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const start = after ? document.getElementById(after) : null;
    let last = scrollY;
    const look = () => {
      const moved = scrollY - last;
      last = scrollY;
      const past = start ? start.getBoundingClientRect().top < 0 : scrollY > innerHeight * 0.6;
      if (!past) setShown(false);
      else if (Math.abs(moved) > 3) setShown(moved < 0);
    };
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, [after]);
  return <Header bar shown={shown} />;
}
