import { useEffect, useRef, useState } from "react";
import { CW, MW, flattenSections, imgRadius, revealCss, entranceCss, textStyle } from "../lib/layout.js";
import LensLayer from "./LensLayer.jsx";

export default function ScrollPreview({ template, getSlotValue }) {
  const containerRef = useRef(null);
  const [mode, setMode] = useState("desktop");
  const PREVIEW_GAP = 160;
  const flat = flattenSections(mode === "desktop" ? template.sections : template.mobileSections, getSlotValue, false, PREVIEW_GAP);
  const slots = flat.slots;
  const stageW = mode === "desktop" ? CW : MW;
  const stageH = flat.height;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const els = container.querySelectorAll("[data-reveal]");
    els.forEach((el) => el.classList.remove("is-visible"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: container, threshold: 0.2 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [template.id, mode]);

  return (
    <>
      <style>{revealCss(template.effect)}</style>
      <style>{entranceCss()}</style>
      <div className="flex justify-center gap-2 mb-3">
        <button
          onClick={() => setMode("desktop")}
          className="text-xs px-3 py-1 rounded-full"
          style={{ background: mode === "desktop" ? template.accent : "#eee", color: mode === "desktop" ? "#fff" : "#555" }}
        >
          PC表示
        </button>
        <button
          onClick={() => setMode("mobile")}
          className="text-xs px-3 py-1 rounded-full"
          style={{ background: mode === "mobile" ? template.accent : "#eee", color: mode === "mobile" ? "#fff" : "#555" }}
        >
          スマホ表示
        </button>
      </div>
      <div
        ref={containerRef}
        className="overflow-y-auto rounded"
        style={{ height: 480, width: "100%", maxWidth: stageW, background: "#ddd", margin: "0 auto" }}
      >
        <div className="relative" style={{ width: stageW, height: stageH, background: template.bg }}>
          {slots.map((s, idx) => {
            const v = getSlotValue(s.id);
            const style = { position: "absolute", left: s.x, top: s.y, width: s.w, height: s.h, transitionDelay: `${idx * 90}ms` };
            if (s.type === "image") {
              const radius = imgRadius(s);
              const img = v?.dataUrl ? (
                <img src={v.dataUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: radius, display: "block" }} />
              ) : (
                <div style={{ width: "100%", height: "100%", background: "#eee", borderRadius: radius }} />
              );
              return (
                <div key={s.id} data-reveal={template.entrance ? undefined : template.effect} style={style}>
                  {img}
                </div>
              );
            }
            if (s.type === "lens") {
              return (
                <div key={s.id} data-reveal={template.entrance ? undefined : template.effect} style={{ ...style, borderRadius: imgRadius(s), overflow: "hidden" }}>
                  {v?.dataUrl ? (
                    <LensLayer src={v.dataUrl} radius={s.lensRadius || 130} />
                  ) : (
                    <div style={{ width: "100%", height: "100%", background: "#333" }} />
                  )}
                </div>
              );
            }
            if (s.type === "link") {
              if (template.linkStyle === "text") {
                return (
                  <div
                    key={s.id}
                    data-reveal={template.entrance ? undefined : template.effect}
                    style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", color: template.accent, fontWeight: 600, fontSize: 17 }}
                  >
                    {(v?.label || s.ph) + " →"}
                  </div>
                );
              }
              return (
                <div
                  key={s.id}
                  data-reveal={template.entrance ? undefined : template.effect}
                  style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", background: template.accent, color: "#fff", fontWeight: 600, borderRadius: 6 }}
                >
                  {v?.label || s.ph}
                </div>
              );
            }
            const ts = textStyle(s, template);
            return (
              <div
                key={s.id}
                data-reveal={template.entrance ? undefined : template.effect}
                style={{ ...style, fontSize: ts.fontSize, fontWeight: ts.fontWeight, color: ts.color, textAlign: s.center ? "center" : "left", whiteSpace: "pre-wrap", lineHeight: 1.4 }}
              >
                {v || s.ph}
              </div>
            );
          })}
          {template.entrance && (
            <div key={mode} data-entrance={template.entrance.type} style={{ "--entrance-color": template.bg }} />
          )}
        </div>
      </div>
      <div className="text-xs text-gray-500 mt-2 text-center">枠の中を下にスクロールすると表示されます</div>
      <div className="text-[11px] text-gray-400 mt-1 text-center">※ 書き出したHTMLは、実際に入力した分だけの長さになります</div>
    </>
  );
}
