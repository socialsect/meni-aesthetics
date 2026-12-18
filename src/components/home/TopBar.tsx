"use client";

import { useEffect, useState } from "react";
import { Header } from "../Header";

/** After the first scene, the header comes back whenever the visitor scrolls up. */
export function TopBar() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const start = document.getElementById("why");
    let last = scrollY;
    const look = () => {
      const moved = scrollY - last;
      last = scrollY;
      if (!start || start.getBoundingClientRect().top >= 0) setShown(false);
      else if (Math.abs(moved) > 3) setShown(moved < 0);
    };
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, []);
  return <Header bar shown={shown} />;
}
