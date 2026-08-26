import { useRef, useState } from "react";
import { Image as ImageIcon, Link2 } from "lucide-react";
import { imgRadius } from "../lib/layout.js";

export default function ImageSlot({ slot, value, onChange, accent }) {
  const inputRef = useRef(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const rect = { left: slot.x, top: slot.y, width: slot.w, height: slot.h };
  const href = value?.href || "";
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...(value || {}), dataUrl: reader.result, name: file.name });
    reader.readAsDataURL(file);
  };
  return (
    <div className="absolute group" style={rect}>
      <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
      {value?.dataUrl ? (
        <div className="relative w-full h-full">
          <img
            src={value.dataUrl}
            alt=""
            className="w-full h-full object-cover"
            style={{ borderRadius: imgRadius(slot) }}
          />
          <button
            onClick={() => inputRef.current.click()}
            className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm transition-opacity"
            style={{ background: "rgba(0,0,0,0.45)", borderRadius: imgRadius(slot) }}
          >
            画像を変更
          </button>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current.click()}
          className="w-full h-full flex flex-col items-center justify-center gap-2 border-2 border-dashed"
          style={{ borderColor: accent, color: accent, borderRadius: imgRadius(slot) }}
        >
          <ImageIcon size={22} />
          <span className="text-xs">画像を選択</span>
        </button>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          setLinkOpen((o) => !o);
        }}
        title="タップ時のリンク先(任意)"
        className="absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center z-10"
        style={{ background: href ? accent : "rgba(0,0,0,0.45)", color: "#fff" }}
      >
        <Link2 size={12} />
      </button>

      {linkOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute top-8 right-1 z-20 bg-white rounded shadow-lg p-2 w-44"
        >
          <div className="text-[10px] text-gray-500 mb-1">タップ時のリンク先(任意)</div>
          <input
            value={href}
            onChange={(e) => onChange({ ...(value || {}), href: e.target.value })}
            placeholder="https://..."
            className="w-full text-xs border rounded px-1.5 py-1 outline-none text-gray-800"
          />
        </div>
      )}
    </div>
  );
}
