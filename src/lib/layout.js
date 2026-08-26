export const CW = 700;
export const MW = 375;

export const REVEAL_VARIANTS = {
  "fade-up": "opacity:0;transform:translateY(28px);",
  "fade-in": "opacity:0;transform:none;",
  "zoom-in": "opacity:0;transform:scale(0.85);",
  "slide-right": "opacity:0;transform:translateX(-32px);",
  apple: "opacity:0;transform:scale(1.04);",
};

export const REVEAL_TIMING = {
  "fade-up": ".6s ease",
  "fade-in": ".8s ease",
  "zoom-in": ".6s ease",
  "slide-right": ".6s ease",
  apple: "1.1s cubic-bezier(0.16,1,0.3,1)",
};

export function revealCss(effect) {
  const timing = REVEAL_TIMING[effect] || ".6s ease";
  return `[data-reveal]{transition:opacity ${timing}, transform ${timing};${REVEAL_VARIANTS[effect] || REVEAL_VARIANTS["fade-up"]}}
[data-reveal].is-visible{opacity:1 !important;transform:none !important;}`;
}

// Entrance effects fire once on mount/page-load, unlike the scroll-triggered
// [data-reveal] effects above. Pure CSS (an animation, not a class toggled by
// IntersectionObserver) so no script is needed to drive it.
export function entranceCss() {
  return `@keyframes circle-wipe-in{from{clip-path:circle(150% at 50% 50%);}to{clip-path:circle(0% at 50% 50%);}}
[data-entrance="circle-wipe"]{position:absolute;inset:0;background:var(--entrance-color,#000);animation:circle-wipe-in 1.1s cubic-bezier(.65,0,.35,1) forwards;pointer-events:none;z-index:50;}`;
}

export function textStyle(slot, template) {
  return {
    fontSize: slot.fontSize ?? (slot.role === "title" ? 26 : 15),
    fontWeight: slot.fontWeight ?? (slot.role === "title" ? 700 : 400),
    color: slot.color || template.text,
  };
}

export function imgRadius(slot) {
  if (slot.shape === "circle") return "50%";
  return (slot.radius != null ? slot.radius : 6) + "px";
}

export function sectionHasContent(section, getSlotValue) {
  return section.slots.some((s) => {
    const v = getSlotValue(s.id);
    if (s.type === "image" || s.type === "lens") return !!v?.dataUrl;
    if (s.type === "link") return !!v?.href;
    return !!v;
  });
}

// Stacks sections top-to-bottom and returns a flat slot list with resolved y
// positions plus the total height. With onlyActive=true, optional sections
// that have no content anywhere in them are skipped entirely — so the page
// naturally grows or shrinks with how much has actually been filled in.
export function flattenSections(sections, getSlotValue, onlyActive, gap = 0) {
  const active = sections.filter((sec) => !onlyActive || sec.required || sectionHasContent(sec, getSlotValue));
  let offset = 0;
  const slots = [];
  active.forEach((sec, i) => {
    for (const s of sec.slots) slots.push({ ...s, y: offset + s.y });
    offset += sec.height;
    if (i < active.length - 1) offset += gap;
  });
  return { slots, height: offset };
}
