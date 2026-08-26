import { CW, MW, revealCss, entranceCss, textStyle, imgRadius, flattenSections } from "./layout.js";

export function escapeHtml(s = "") {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderSlotsHtml(slots, template, getSlotValue) {
  const html = slots
    .map((s, idx) => {
      const pos = `position:absolute;left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;transition-delay:${idx * 90}ms;`;
      const reveal = template.entrance ? "" : ` data-reveal="${template.effect}"`;
      const v = getSlotValue(s.id);
      if (s.type === "lens") {
        const src = v?.dataUrl;
        const radius = imgRadius(s);
        const r = s.lensRadius || 130;
        if (!src) return `  <div style="${pos}background:#333;border-radius:${radius};"${reveal}></div>`;
        return `  <div style="${pos}border-radius:${radius};overflow:hidden;"${reveal} data-lens data-lens-radius="${r}">
    <img src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05);" />
    <img class="lens-color" src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:circle(${r}px at -9999px -9999px);" />
  </div>`;
      }
      if (s.type === "image") {
        const src = v?.dataUrl;
        const radius = imgRadius(s);
        const imgInner = src
          ? `<img src="${src}" style="width:100%;height:100%;object-fit:cover;border-radius:${radius};display:block;" />`
          : `<div style="width:100%;height:100%;background:#eee;border-radius:${radius};"></div>`;
        if (v?.href) {
          return `  <a href="${escapeHtml(v.href)}" style="${pos}display:block;"${reveal}>${imgInner}</a>`;
        }
        return src
          ? `  <img src="${src}" style="${pos}object-fit:cover;border-radius:${radius};"${reveal} />`
          : `  <div style="${pos}background:#eee;border-radius:${radius};"${reveal}></div>`;
      }
      if (s.type === "link") {
        const label = escapeHtml(v?.label || s.ph);
        const href = escapeHtml(v?.href || "#");
        if (template.linkStyle === "text") {
          return `  <a href="${href}" style="${pos}display:flex;align-items:center;justify-content:center;color:${template.accent};text-decoration:none;font-family:system-ui,sans-serif;font-weight:600;font-size:17px;"${reveal}>${label} →</a>`;
        }
        return `  <a href="${href}" style="${pos}display:flex;align-items:center;justify-content:center;background:${template.accent};color:#fff;text-decoration:none;font-family:system-ui,sans-serif;font-weight:600;border-radius:6px;"${reveal}>${label}</a>`;
      }
      const ts = textStyle(s, template);
      const text = escapeHtml(v || s.ph);
      return `  <div style="${pos}font-family:system-ui,sans-serif;font-size:${ts.fontSize}px;font-weight:${ts.fontWeight};color:${ts.color};text-align:${s.center ? "center" : "left"};white-space:pre-wrap;line-height:1.4;"${reveal}>${text}</div>`;
    })
    .join("\n");
  if (!template.entrance) return html;
  const entrance = `  <div data-entrance="${template.entrance.type}" style="--entrance-color:${template.bg};"></div>`;
  return `${html}\n${entrance}`;
}

export function buildHtml(template, getSlotValue) {
  const flatDesktop = flattenSections(template.sections, getSlotValue, true);
  const flatMobile = flattenSections(template.mobileSections, getSlotValue, true);
  const innerDesktop = renderSlotsHtml(flatDesktop.slots, template, getSlotValue);
  const innerMobile = renderSlotsHtml(flatMobile.slots, template, getSlotValue);
  const BREAKPOINT = 640;
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>マイページ</title>
<style>${revealCss(template.effect)}
${entranceCss()}
html,body{margin:0;padding:0;background:#eee;}
.stage-outer{position:relative;width:100%;overflow:hidden;}
.stage{position:absolute;top:0;left:0;transform-origin:top left;background:${template.bg};}
#wrap-desktop{display:block;}
#wrap-mobile{display:none;}
@media (max-width:${BREAKPOINT - 1}px){
  #wrap-desktop{display:none;}
  #wrap-mobile{display:block;}
}
</style>
</head>
<body>
<div id="wrap-desktop" class="stage-outer">
<div id="stage-desktop" class="stage" style="width:${CW}px;height:${flatDesktop.height}px;">
${innerDesktop}
</div>
</div>
<div id="wrap-mobile" class="stage-outer">
<div id="stage-mobile" class="stage" style="width:${MW}px;height:${flatMobile.height}px;">
${innerMobile}
</div>
</div>
<script>
(function(){
  function makeScaler(outerId, stageId, baseW, baseH){
    var outer = document.getElementById(outerId);
    var stage = document.getElementById(stageId);
    return function(){
      if(outer.offsetParent === null && outer.style.display === 'none') return;
      var scale = Math.min(1, window.innerWidth / baseW);
      var offset = (window.innerWidth - baseW * scale) / 2;
      stage.style.transform = 'translateX(' + offset + 'px) scale(' + scale + ')';
      outer.style.height = (baseH * scale) + 'px';
    };
  }
  var scaleDesktop = makeScaler('wrap-desktop', 'stage-desktop', ${CW}, ${flatDesktop.height});
  var scaleMobile = makeScaler('wrap-mobile', 'stage-mobile', ${MW}, ${flatMobile.height});
  function applyAll(){ scaleDesktop(); scaleMobile(); }
  applyAll();
  window.addEventListener('resize', applyAll);
})();
(function(){
  var els = document.querySelectorAll('[data-reveal]');
  if(!('IntersectionObserver' in window)){ els.forEach(function(el){ el.classList.add('is-visible'); }); return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.2 });
  els.forEach(function(el){ io.observe(el); });
})();
(function(){
  var wraps = document.querySelectorAll('[data-lens]');
  wraps.forEach(function(wrap){
    var colorImg = wrap.querySelector('.lens-color');
    var radius = parseInt(wrap.getAttribute('data-lens-radius'), 10) || 130;
    var interacted = false;
    function setPos(x, y){
      colorImg.style.clipPath = 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)';
    }
    function fromEvent(e){
      var rect = wrap.getBoundingClientRect();
      var point = e.touches ? e.touches[0] : e;
      setPos(point.clientX - rect.left, point.clientY - rect.top);
    }
    wrap.addEventListener('mousemove', fromEvent);
    wrap.addEventListener('touchmove', fromEvent, { passive: true });
    wrap.addEventListener('mouseleave', function(){ setPos(-9999, -9999); });
    wrap.addEventListener('pointerdown', function(){ interacted = true; });
    var t0 = Date.now();
    function sweep(){
      if (interacted) return;
      var elapsed = (Date.now() - t0) / 1000;
      if (elapsed > 4) { setPos(-9999, -9999); return; }
      var rect = wrap.getBoundingClientRect();
      var cx = (Math.sin(elapsed * 1.3) * 0.5 + 0.5) * rect.width;
      setPos(cx, rect.height * 0.5);
      requestAnimationFrame(sweep);
    }
    requestAnimationFrame(sweep);
  });
})();
</script>
</body>
</html>`;
}
