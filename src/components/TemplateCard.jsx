import { Sparkles } from "lucide-react";
import { CW, flattenSections } from "../lib/layout.js";
import { SAMPLE_DATA } from "../templates/index.js";
import StaticSlotPreview from "./StaticSlotPreview.jsx";

export default function TemplateCard({ tpl, onPick }) {
  const scale = 180 / CW;
  const sample = SAMPLE_DATA[tpl.id];
  const sampleGet = (id) => sample?.[id];
  const { slots: flatSlots, height: flatHeight } = flattenSections(tpl.sections, sampleGet, true);
  return (
    <button
      onClick={() => onPick(tpl.id)}
      className="text-left rounded-lg overflow-hidden border border-black/10 hover:shadow-lg transition-shadow bg-white"
    >
      <div style={{ width: 180, height: flatHeight * scale, overflow: "hidden", position: "relative", background: tpl.bg }}>
        <div style={{ width: CW, height: flatHeight, transform: `scale(${scale})`, transformOrigin: "top left", position: "relative" }}>
          {flatSlots.map((s) => (
            <StaticSlotPreview key={s.id} slot={s} template={tpl} sample={sample} />
          ))}
        </div>
      </div>
      <div className="p-3">
        <div className="text-sm font-semibold text-gray-900">{tpl.name}</div>
        <div className="text-xs text-gray-500 mt-1">{tpl.desc}</div>
        <div className="inline-flex items-center gap-1 mt-2 text-[11px] px-2 py-0.5 rounded-full" style={{ background: `${tpl.accent}1A`, color: tpl.accent }}>
          <Sparkles size={11} />
          {tpl.effectTrigger === "load" ? "読み込み時に" : "スクロールで"}{tpl.effectLabel}
        </div>
      </div>
    </button>
  );
}
