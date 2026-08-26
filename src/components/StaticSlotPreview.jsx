import { Image as ImageIcon } from "lucide-react";
import { imgRadius, textStyle } from "../lib/layout.js";

export default function StaticSlotPreview({ slot, template, sample }) {
  const { accent, text } = template;
  const style = { position: "absolute", left: slot.x, top: slot.y, width: slot.w, height: slot.h };
  const v = sample?.[slot.id];
  if (slot.type === "image" || slot.type === "lens") {
    if (v?.dataUrl) {
      return (
        <div style={{ ...style, position: "absolute", overflow: "hidden", borderRadius: imgRadius(slot) }}>
          <img
            src={v.dataUrl}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: slot.type === "lens" ? "grayscale(1) contrast(1.05)" : "none" }}
          />
          {slot.type === "lens" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full border-2 border-white/80" style={{ boxShadow: "0 0 0 999px rgba(0,0,0,0.15)" }} />
            </div>
          )}
        </div>
      );
    }
    return (
      <div style={{ ...style, background: "#00000014", borderRadius: imgRadius(slot) }} className="flex items-center justify-center">
        <ImageIcon size={Math.min(slot.w, slot.h) * 0.3} color={accent} />
      </div>
    );
  }
  if (slot.type === "link") {
    if (template.linkStyle === "text") {
      return (
        <div style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", color: accent, fontWeight: 600, fontSize: 15 }}>
          {v?.label ? `${v.label} →` : ""}
        </div>
      );
    }
    return (
      <div style={{ ...style, background: accent, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: 15 }}>
        {v?.label || ""}
      </div>
    );
  }
  const ts = textStyle(slot, template);
  if (v) {
    return (
      <div style={{ ...style, color: ts.color, textAlign: slot.center ? "center" : "left", fontSize: ts.fontSize, fontWeight: ts.fontWeight, lineHeight: 1.4, whiteSpace: "pre-wrap" }}>
        {v}
      </div>
    );
  }
  return (
    <div style={{ ...style, display: "flex", flexDirection: "column", gap: 6, alignItems: slot.center ? "center" : "flex-start" }}>
      <div style={{ height: slot.role === "title" ? 10 : 6, width: "70%", background: text, opacity: 0.5, borderRadius: 3 }} />
      <div style={{ height: 6, width: "90%", background: text, opacity: 0.25, borderRadius: 3 }} />
      <div style={{ height: 6, width: "60%", background: text, opacity: 0.25, borderRadius: 3 }} />
    </div>
  );
}
