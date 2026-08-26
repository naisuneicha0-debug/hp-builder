import { textStyle } from "../lib/layout.js";

export default function TextSlot({ slot, value, onChange, template }) {
  const rect = { left: slot.x, top: slot.y, width: slot.w, height: slot.h };
  const ts = textStyle(slot, template);
  const common = {
    value: value || "",
    onChange: (e) => onChange(e.target.value),
    placeholder: slot.ph,
    className: "w-full h-full bg-transparent outline-none resize-none",
    style: {
      color: ts.color,
      textAlign: slot.center ? "center" : "left",
      fontSize: ts.fontSize,
      fontWeight: ts.fontWeight,
      lineHeight: 1.4,
    },
  };
  return (
    <div className="absolute" style={rect}>
      {slot.role === "title" ? <input {...common} /> : <textarea {...common} />}
    </div>
  );
}
