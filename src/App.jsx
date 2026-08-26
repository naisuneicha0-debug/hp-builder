import { useState } from "react";
import { ArrowLeft, Check, Code2, Download, Eye, Sparkles, X } from "lucide-react";
import { TEMPLATES, SAMPLE_DATA } from "./templates/index.js";
import { flattenSections, sectionHasContent } from "./lib/layout.js";
import { buildHtml } from "./lib/htmlExport.js";
import TemplateCard from "./components/TemplateCard.jsx";
import ImageSlot from "./components/ImageSlot.jsx";
import TextSlot from "./components/TextSlot.jsx";
import LinkSlot from "./components/LinkSlot.jsx";
import ScrollPreview from "./components/ScrollPreview.jsx";

export default function App() {
  const [view, setView] = useState("gallery");
  const [templateId, setTemplateId] = useState(null);
  const [values, setValues] = useState({});
  const [showCode, setShowCode] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const template = TEMPLATES.find((t) => t.id === templateId);

  const setSlotValue = (slotId, v) => {
    setValues((prev) => ({ ...prev, [`${templateId}:${slotId}`]: v }));
  };
  const getSlotValue = (slotId) => values[`${templateId}:${slotId}`];

  const editFlat = template ? flattenSections(template.sections, getSlotValue, false) : { slots: [], height: 0 };

  const fillSample = () => {
    const sample = SAMPLE_DATA[templateId];
    if (!sample) return;
    setValues((prev) => {
      const next = { ...prev };
      Object.entries(sample).forEach(([slotId, v]) => {
        next[`${templateId}:${slotId}`] = v;
      });
      return next;
    });
  };

  const filledCount = template
    ? editFlat.slots.filter((s) => {
        const v = getSlotValue(s.id);
        if (s.type === "image" || s.type === "lens") return !!v?.dataUrl;
        if (s.type === "link") return !!v?.href;
        return !!v;
      }).length
    : 0;

  const download = () => {
    const blob = new Blob([buildHtml(template, getSlotValue)], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "page.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (view === "gallery") {
    return (
      <div className="min-h-screen w-full p-6" style={{ background: "#E7E3DA" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-xs tracking-widest uppercase mb-1" style={{ color: "#8B887F", fontFamily: "monospace" }}>
            step 1
          </div>
          <h1 className="text-xl font-semibold text-gray-900 mb-1">テンプレートを選ぶ</h1>
          <p className="text-sm text-gray-600 mb-6">選んだあとは、画像を選んで文字を貼るだけでページが完成します。</p>
          <div className="grid grid-cols-2 gap-4">
            {TEMPLATES.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                tpl={tpl}
                onPick={(id) => {
                  setTemplateId(id);
                  setView("edit");
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full" style={{ background: "#E7E3DA" }}>
      <div className="sticky top-0 z-10 flex items-center gap-3 px-4 py-3" style={{ background: "#1C1B22" }}>
        <button onClick={() => setView("gallery")} className="flex items-center gap-1 text-sm px-2 py-1 rounded" style={{ color: "#F5F3EF" }}>
          <ArrowLeft size={15} />
          テンプレート一覧
        </button>
        <div className="text-sm font-medium ml-2" style={{ color: "#F5F3EF" }}>
          {template.name}
        </div>
        <div className="flex items-center gap-1 text-xs px-2 py-1 rounded ml-2" style={{ color: "#8B887F" }}>
          <Check size={13} />
          {filledCount}/{editFlat.slots.length} 入力済み
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs px-2 py-1 rounded ml-2" style={{ color: "#8B887F" }}>
          {template.sections.filter((sec) => sec.required || sectionHasContent(sec, getSlotValue)).length}/{template.sections.length} セクション表示中
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs px-2 py-1 rounded ml-2" style={{ color: template.accent }}>
          <Sparkles size={13} />
          {template.effectLabel}
        </div>
        <div className="ml-auto flex gap-2">
          <button onClick={fillSample} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded" style={{ background: "#2A2932", color: "#F5F3EF" }}>
            <Sparkles size={15} />
            サンプルを挿入
          </button>
          <button onClick={() => setShowPreview(true)} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded" style={{ background: "#2A2932", color: "#F5F3EF" }}>
            <Eye size={15} />
            プレビュー
          </button>
          <button onClick={() => setShowCode(true)} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded" style={{ background: "#2A2932", color: "#F5F3EF" }}>
            <Code2 size={15} />
            コードを見る
          </button>
          <button onClick={download} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded font-medium" style={{ background: template.accent, color: "#fff" }}>
            <Download size={15} />
            HTML書き出し
          </button>
        </div>
      </div>

      <div className="flex justify-center py-8 px-4 overflow-auto">
        <div className="relative shrink-0" style={{ width: 700, height: editFlat.height, background: template.bg, boxShadow: "0 4px 24px rgba(0,0,0,0.15)" }}>
          {editFlat.slots.map((s) => {
            if (s.type === "image" || s.type === "lens") {
              return <ImageSlot key={s.id} slot={s} value={getSlotValue(s.id)} onChange={(v) => setSlotValue(s.id, v)} accent={template.accent} />;
            }
            if (s.type === "link") {
              return <LinkSlot key={s.id} slot={s} value={getSlotValue(s.id)} onChange={(v) => setSlotValue(s.id, v)} accent={template.accent} linkStyle={template.linkStyle} />;
            }
            return <TextSlot key={s.id} slot={s} value={getSlotValue(s.id)} onChange={(v) => setSlotValue(s.id, v)} template={template} />;
          })}
        </div>
      </div>

      {showPreview && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-lg w-full max-w-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">スクロールプレビュー</span>
              <button onClick={() => setShowPreview(false)} className="p-1">
                <X size={18} />
              </button>
            </div>
            <ScrollPreview template={template} getSlotValue={getSlotValue} />
          </div>
        </div>
      )}

      {showCode && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-3 border-b">
              <span className="text-sm font-medium">生成されたHTML</span>
              <button onClick={() => setShowCode(false)} className="p-1">
                <X size={18} />
              </button>
            </div>
            <textarea readOnly className="flex-1 p-3 text-xs font-mono outline-none" value={buildHtml(template, getSlotValue)} />
          </div>
        </div>
      )}
    </div>
  );
}
