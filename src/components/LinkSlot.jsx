export default function LinkSlot({ slot, value, onChange, accent, linkStyle }) {
  const rect = { left: slot.x, top: slot.y, width: slot.w, height: slot.h };
  const v = value || { label: "", href: "" };
  const isText = linkStyle === "text";
  return (
    <div className="absolute flex flex-col rounded overflow-hidden" style={rect}>
      <input
        value={v.label}
        onChange={(e) => onChange({ ...v, label: e.target.value })}
        placeholder={slot.ph}
        className="flex-1 text-center font-medium outline-none px-2"
        style={isText ? { background: "transparent", color: accent, border: `1px dashed ${accent}66` } : { background: accent, color: "#fff" }}
      />
      <input
        value={v.href}
        onChange={(e) => onChange({ ...v, href: e.target.value })}
        placeholder="https://リンク先URL"
        className="text-[11px] px-2 py-1 outline-none font-mono"
        style={{ background: "#00000010", color: "#333" }}
      />
    </div>
  );
}
