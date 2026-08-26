import { useEffect, useRef } from "react";

// Cursor-follow "lens" reveal: a grayscale image with a full-color copy
// clipped to a circle that tracks the pointer, so color only shows through
// where the cursor is. Auto-sweeps once on mount so the effect is visible
// even before the person interacts (and on touch devices).
export default function LensLayer({ src, radius = 130 }) {
  const wrapRef = useRef(null);
  const colorRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const colorImg = colorRef.current;
    if (!wrap || !colorImg) return;
    let interacted = false;
    let raf;

    const setPos = (x, y) => {
      colorImg.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
    };
    const fromEvent = (e) => {
      const rect = wrap.getBoundingClientRect();
      const point = e.touches ? e.touches[0] : e;
      setPos(point.clientX - rect.left, point.clientY - rect.top);
    };
    const onDown = () => {
      interacted = true;
    };
    const onLeave = () => setPos(-9999, -9999);

    wrap.addEventListener("mousemove", fromEvent);
    wrap.addEventListener("touchmove", fromEvent, { passive: true });
    wrap.addEventListener("mouseleave", onLeave);
    wrap.addEventListener("pointerdown", onDown);

    const t0 = Date.now();
    const sweep = () => {
      if (interacted) return;
      const elapsed = (Date.now() - t0) / 1000;
      if (elapsed > 4) {
        onLeave();
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const cx = (Math.sin(elapsed * 1.3) * 0.5 + 0.5) * rect.width;
      setPos(cx, rect.height * 0.5);
      raf = requestAnimationFrame(sweep);
    };
    raf = requestAnimationFrame(sweep);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("mousemove", fromEvent);
      wrap.removeEventListener("touchmove", fromEvent);
      wrap.removeEventListener("mouseleave", onLeave);
      wrap.removeEventListener("pointerdown", onDown);
    };
  }, [src, radius]);

  return (
    <div ref={wrapRef} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <img
        src={src}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.05)" }}
      />
      <img
        ref={colorRef}
        src={src}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", clipPath: `circle(${radius}px at -9999px -9999px)` }}
      />
    </div>
  );
}
