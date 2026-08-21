import React, { useEffect, useRef } from "react";

// A small cursor-following companion, in the spirit of the classic
// oneko.js desktop-pet script (MIT licensed) — reimplemented lightweight,
// emoji-based, with no external sprite assets required.
function CursorCat() {
  const catRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Skip on touch-only devices and for users who prefer reduced motion
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isTouch || reduceMotion) return;

    pos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    target.current = { ...pos.current };

    const handleMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMove);

    let raf;
    const tick = () => {
      const dx = target.current.x - pos.current.x;
      const dy = target.current.y - pos.current.y;
      pos.current.x += dx * 0.12;
      pos.current.y += dy * 0.12;

      if (catRef.current) {
        catRef.current.style.transform = `translate(${pos.current.x - 16}px, ${
          pos.current.y - 16
        }px) scaleX(${dx < -0.5 ? -1 : 1})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cursor-cat" ref={catRef} aria-hidden="true">
      🐱
    </div>
  );
}

export default CursorCat;
