/* Amalia's Magic Math Kingdom — CPA Vector Illustration Library (<symbol>/<use>), Touchable Scene & 10 World Sceneries */
(function (global) {
  "use strict";

  const SPRITE_ID = "amalia-svg-sprites";

  const SYMBOLS = [
    // ---- OBJECTS ----
    '<symbol id="art-crystal" viewBox="0 0 64 64"><defs><linearGradient id="g-crys" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0abfc"/><stop offset="50%" stop-color="#a855f7"/><stop offset="100%" stop-color="#581c87"/></linearGradient></defs><polygon points="32,4 54,22 44,58 20,58 10,22" fill="url(#g-crys)" stroke="#4c1d95" stroke-width="3" stroke-linejoin="round"/><polygon points="32,4 42,22 32,58 22,22" fill="#fae8ff" opacity="0.5"/><circle cx="24" cy="18" r="3.5" fill="#fff" opacity="0.95"/></symbol>',
    '<symbol id="art-crystal-blue" viewBox="0 0 64 64"><defs><linearGradient id="g-crysb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bae6fd"/><stop offset="55%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs><polygon points="32,4 54,22 44,58 20,58 10,22" fill="url(#g-crysb)" stroke="#0c4a6e" stroke-width="3" stroke-linejoin="round"/><polygon points="32,4 42,22 32,58 22,22" fill="#e0f2fe" opacity="0.55"/><circle cx="24" cy="18" r="3.5" fill="#fff"/></symbol>',
    '<symbol id="art-crystal-pink" viewBox="0 0 64 64"><defs><linearGradient id="g-crysp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbcfe8"/><stop offset="55%" stop-color="#ec4899"/><stop offset="100%" stop-color="#9d174d"/></linearGradient></defs><polygon points="32,4 54,22 44,58 20,58 10,22" fill="url(#g-crysp)" stroke="#831843" stroke-width="3" stroke-linejoin="round"/><polygon points="32,4 42,22 32,58 22,22" fill="#fdf2f8" opacity="0.55"/><circle cx="24" cy="18" r="3.5" fill="#fff"/></symbol>',
    '<symbol id="art-crystal-gold" viewBox="0 0 64 64"><defs><linearGradient id="g-crysg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs><polygon points="32,4 54,22 44,58 20,58 10,22" fill="url(#g-crysg)" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/><polygon points="32,4 42,22 32,58 22,22" fill="#fef9c3" opacity="0.55"/><circle cx="24" cy="18" r="3.5" fill="#fff"/></symbol>',
    '<symbol id="art-flower" viewBox="0 0 64 64"><g stroke="#9d174d" stroke-width="2.5"><circle cx="32" cy="15" r="11" fill="#f472b6"/><circle cx="49" cy="27" r="11" fill="#f472b6"/><circle cx="43" cy="47" r="11" fill="#f472b6"/><circle cx="21" cy="47" r="11" fill="#f472b6"/><circle cx="15" cy="27" r="11" fill="#f472b6"/></g><circle cx="32" cy="32" r="11" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/><circle cx="29" cy="29" r="3" fill="#fff" opacity="0.85"/></symbol>',
    '<symbol id="art-strawberry" viewBox="0 0 64 64"><path d="M32,58 C18,54 10,36 14,22 C18,14 46,14 50,22 C54,36 46,54 32,58 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="3"/><path d="M20,18 L32,8 L44,18 L36,16 L32,22 L28,16 Z" fill="#22c55e" stroke="#15803d" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="30" r="2.2" fill="#fef08a"/><circle cx="34" cy="34" r="2.2" fill="#fef08a"/><circle cx="42" cy="28" r="2.2" fill="#fef08a"/><circle cx="30" cy="46" r="2.2" fill="#fef08a"/></symbol>',
    '<symbol id="art-coin" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#fbbf24" stroke="#b45309" stroke-width="3.5"/><circle cx="32" cy="32" r="19" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="32" y="40" text-anchor="middle" font-size="24" font-weight="800" fill="#92400e" font-family="Fredoka,sans-serif">$</text></symbol>',
    '<symbol id="art-cupcake" viewBox="0 0 64 64"><polygon points="16,34 48,34 43,56 21,56" fill="#fbbf24" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/><path d="M14,34 C14,20 24,14 32,14 C40,14 50,20 50,34 Z" fill="#f472b6" stroke="#9d174d" stroke-width="3"/><circle cx="32" cy="12" r="5" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><circle cx="24" cy="26" r="2.2" fill="#fef08a"/><circle cx="38" cy="24" r="2.2" fill="#7dd3fc"/></symbol>',
    '<symbol id="art-pandebono" viewBox="0 0 64 64"><ellipse cx="32" cy="36" rx="24" ry="18" fill="#f59e0b" stroke="#92400e" stroke-width="3"/><ellipse cx="32" cy="34" rx="18" ry="12" fill="#fcd34d"/><ellipse cx="32" cy="35" rx="7" ry="4" fill="#d97706"/></symbol>',
    '<symbol id="art-cookie" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#d97706" stroke="#78350f" stroke-width="3"/><circle cx="24" cy="24" r="3.5" fill="#451a03"/><circle cx="40" cy="22" r="3" fill="#451a03"/><circle cx="34" cy="36" r="3.5" fill="#451a03"/><circle cx="22" cy="40" r="3" fill="#451a03"/><circle cx="44" cy="38" r="3" fill="#451a03"/></symbol>',
    '<symbol id="art-apple" viewBox="0 0 64 64"><path d="M32,18 C20,14 12,26 14,38 C16,52 26,58 32,54 C38,58 48,52 50,38 C52,26 44,14 32,18 Z" fill="#ef4444" stroke="#991b1b" stroke-width="3"/><path d="M32,18 C32,11 36,8 40,8" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="40" cy="14" rx="7" ry="4" fill="#22c55e" stroke="#15803d" stroke-width="2" transform="rotate(-20 40 14)"/></symbol>',
    '<symbol id="art-butterfly" viewBox="0 0 64 64"><ellipse cx="20" cy="26" rx="14" ry="12" fill="#c084fc" stroke="#6b21a8" stroke-width="2.5"/><ellipse cx="44" cy="26" rx="14" ry="12" fill="#c084fc" stroke="#6b21a8" stroke-width="2.5"/><ellipse cx="22" cy="42" rx="10" ry="9" fill="#f472b6" stroke="#9d174d" stroke-width="2.5"/><ellipse cx="42" cy="42" rx="10" ry="9" fill="#f472b6" stroke="#9d174d" stroke-width="2.5"/><rect x="29" y="18" width="6" height="30" rx="3" fill="#4c1d95"/></symbol>',
    '<symbol id="art-star" viewBox="0 0 64 64"><polygon points="32,6 39,23 58,25 44,37 48,56 32,46 16,56 20,37 6,25 25,23" fill="#facc15" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/></symbol>',
    '<symbol id="art-balloon" viewBox="0 0 64 64"><ellipse cx="32" cy="26" rx="18" ry="21" fill="#ec4899" stroke="#9d174d" stroke-width="3"/><ellipse cx="25" cy="18" rx="4" ry="7" fill="#fbcfe8" opacity="0.65"/><polygon points="28,47 36,47 32,52" fill="#9d174d"/><path d="M32,52 Q28,58 34,62" fill="none" stroke="#64748b" stroke-width="2.5"/></symbol>',
    '<symbol id="art-book" viewBox="0 0 64 64"><rect x="12" y="10" width="40" height="44" rx="5" fill="#6366f1" stroke="#312e81" stroke-width="3"/><rect x="18" y="10" width="5" height="44" fill="#4338ca"/><rect x="26" y="20" width="18" height="10" rx="2" fill="#fde047"/></symbol>',
    '<symbol id="art-fish" viewBox="0 0 64 64"><ellipse cx="29" cy="32" rx="19" ry="13" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/><polygon points="46,32 58,20 58,44" fill="#0ea5e9" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="29" r="3.5" fill="#0f172a"/><circle cx="19" cy="28" r="1.2" fill="#fff"/></symbol>',
    '<symbol id="art-bird" viewBox="0 0 64 64"><ellipse cx="32" cy="36" rx="17" ry="13" fill="#34d399" stroke="#047857" stroke-width="3"/><circle cx="42" cy="24" r="10" fill="#34d399" stroke="#047857" stroke-width="3"/><polygon points="51,23 60,26 51,29" fill="#f59e0b" stroke="#b45309" stroke-width="2"/><circle cx="45" cy="22" r="2.5" fill="#0f172a"/></symbol>',
    '<symbol id="art-pencil" viewBox="0 0 64 64"><g transform="rotate(-35 32 32)"><rect x="24" y="12" width="16" height="34" rx="2" fill="#facc15" stroke="#a16207" stroke-width="2.5"/><rect x="24" y="8" width="16" height="8" rx="2" fill="#f472b6" stroke="#9d174d" stroke-width="2.5"/><polygon points="24,46 40,46 32,58" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/><polygon points="29,53 35,53 32,58" fill="#334155"/></g></symbol>',

    // ---- CONTAINERS (100, 10, basket, jar, gift box, train car) ----
    '<symbol id="art-chest" viewBox="0 0 80 68"><rect x="6" y="20" width="68" height="42" rx="8" fill="#b45309" stroke="#78350f" stroke-width="3.5"/><path d="M6,24 C6,10 74,10 74,24 Z" fill="#d97706" stroke="#78350f" stroke-width="3.5"/><rect x="6" y="26" width="68" height="8" fill="#fbbf24" stroke="#78350f" stroke-width="2"/><rect x="33" y="24" width="14" height="16" rx="4" fill="#fde047" stroke="#78350f" stroke-width="2.5"/><text x="40" y="55" text-anchor="middle" font-size="18" font-weight="800" fill="#fef3c7" font-family="Fredoka,sans-serif">100</text></symbol>',
    '<symbol id="art-bag" viewBox="0 0 64 64"><path d="M22,14 L42,14 L38,22 L26,22 Z" fill="#c084fc" stroke="#6b21a8" stroke-width="2.5"/><path d="M14,44 C14,28 22,22 32,22 C42,22 50,28 50,44 C50,55 42,58 32,58 C22,58 14,55 14,44 Z" fill="#a855f7" stroke="#581c87" stroke-width="3"/><rect x="23" y="20" width="18" height="5" rx="2" fill="#fde047" stroke="#a16207" stroke-width="1.5"/><text x="32" y="47" text-anchor="middle" font-size="19" font-weight="800" fill="#ffffff" font-family="Fredoka,sans-serif">10</text></symbol>',
    '<symbol id="art-basket" viewBox="0 0 72 64"><path d="M18,28 C18,10 54,10 54,28" fill="none" stroke="#92400e" stroke-width="4.5"/><path d="M10,28 L62,28 L54,56 L18,56 Z" fill="#d97706" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/><line x1="14" y1="38" x2="58" y2="38" stroke="#92400e" stroke-width="2.5"/><line x1="16" y1="47" x2="56" y2="47" stroke="#92400e" stroke-width="2.5"/></symbol>',
    '<symbol id="art-jar" viewBox="0 0 64 64"><rect x="20" y="8" width="24" height="8" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/><rect x="14" y="16" width="36" height="42" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><rect x="18" y="34" width="28" height="20" rx="6" fill="#38bdf8" opacity="0.6"/></symbol>',
    '<symbol id="art-box" viewBox="0 0 72 68"><rect x="8" y="20" width="56" height="40" rx="7" fill="#ec4899" stroke="#831843" stroke-width="3"/><rect x="6" y="14" width="60" height="12" rx="4" fill="#f472b6" stroke="#831843" stroke-width="3"/><rect x="31" y="14" width="10" height="46" fill="#fde047" stroke="#a16207" stroke-width="2"/></symbol>',
    '<symbol id="art-train-car" viewBox="0 0 88 64"><rect x="8" y="14" width="72" height="32" rx="8" fill="#f97316" stroke="#9a3412" stroke-width="3"/><rect x="18" y="22" width="16" height="12" rx="3" fill="#fef3c7"/><rect x="40" y="22" width="16" height="12" rx="3" fill="#fef3c7"/><circle cx="24" cy="50" r="8" fill="#334155" stroke="#0f172a" stroke-width="2.5"/><circle cx="64" cy="50" r="8" fill="#334155" stroke="#0f172a" stroke-width="2.5"/></symbol>',

    // ---- ANIMALS & CHARACTERS ----
    '<symbol id="art-owl" viewBox="0 0 72 72"><ellipse cx="36" cy="40" rx="22" ry="24" fill="#7c3aed" stroke="#4c1d95" stroke-width="3"/><ellipse cx="36" cy="46" rx="14" ry="15" fill="#ede9fe"/><polygon points="20,18 28,24 18,28" fill="#7c3aed" stroke="#4c1d95" stroke-width="2.5"/><polygon points="52,18 44,24 54,28" fill="#7c3aed" stroke="#4c1d95" stroke-width="2.5"/><circle cx="28" cy="32" r="8" fill="#fff" stroke="#4c1d95" stroke-width="2.5"/><circle cx="44" cy="32" r="8" fill="#fff" stroke="#4c1d95" stroke-width="2.5"/><circle cx="28" cy="32" r="4" fill="#1e1b4b"/><circle cx="44" cy="32" r="4" fill="#1e1b4b"/><circle cx="26.5" cy="30.5" r="1.4" fill="#fff"/><circle cx="42.5" cy="30.5" r="1.4" fill="#fff"/><polygon points="32,38 40,38 36,45" fill="#f59e0b" stroke="#b45309" stroke-width="2"/></symbol>',
    '<symbol id="art-unicorn" viewBox="0 0 72 72"><polygon points="36,4 42,20 30,20" fill="#facc15" stroke="#b45309" stroke-width="2.5"/><circle cx="36" cy="36" r="19" fill="#fdf4ff" stroke="#a21caf" stroke-width="3"/><path d="M22,26 Q14,34 20,44" fill="none" stroke="#ec4899" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="34" r="3" fill="#1e1b4b"/><circle cx="42" cy="34" r="3" fill="#1e1b4b"/><ellipse cx="36" cy="44" rx="8" ry="5" fill="#fbcfe8"/></symbol>',
    '<symbol id="art-bunny" viewBox="0 0 72 72"><ellipse cx="26" cy="18" rx="6" ry="15" fill="#fff" stroke="#9d174d" stroke-width="2.5"/><ellipse cx="46" cy="18" rx="6" ry="15" fill="#fff" stroke="#9d174d" stroke-width="2.5"/><ellipse cx="26" cy="18" rx="3" ry="10" fill="#fbcfe8"/><ellipse cx="46" cy="18" rx="3" ry="10" fill="#fbcfe8"/><circle cx="36" cy="42" r="19" fill="#fff" stroke="#9d174d" stroke-width="3"/><circle cx="29" cy="39" r="3" fill="#1e1b4b"/><circle cx="43" cy="39" r="3" fill="#1e1b4b"/><polygon points="33,45 39,45 36,49" fill="#f472b6"/></symbol>',
    '<symbol id="art-fox" viewBox="0 0 72 72"><polygon points="16,14 28,26 16,32" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/><polygon points="56,14 44,26 56,32" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/><polygon points="14,34 36,18 58,34 36,58" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><polygon points="24,42 36,58 48,42" fill="#fff7ed"/><circle cx="28" cy="35" r="3" fill="#1e1b4b"/><circle cx="44" cy="35" r="3" fill="#1e1b4b"/><circle cx="36" cy="52" r="3.5" fill="#1e1b4b"/></symbol>',
    '<symbol id="art-dragon" viewBox="0 0 72 72"><path d="M12,34 Q6,18 22,26" fill="#34d399" stroke="#065f46" stroke-width="2.5"/><path d="M60,34 Q66,18 50,26" fill="#34d399" stroke="#065f46" stroke-width="2.5"/><circle cx="36" cy="38" r="19" fill="#10b981" stroke="#065f46" stroke-width="3"/><ellipse cx="36" cy="46" rx="11" ry="8" fill="#a7f3d0"/><circle cx="29" cy="34" r="3.2" fill="#fef08a" stroke="#065f46" stroke-width="1.5"/><circle cx="43" cy="34" r="3.2" fill="#fef08a" stroke="#065f46" stroke-width="1.5"/></symbol>'
  ];

  function ensureSprites() {
    if (typeof document === "undefined" || !document.body) return;
    if (document.getElementById(SPRITE_ID)) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.id = SPRITE_ID;
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;";
    svg.innerHTML = SYMBOLS.join("");
    document.body.insertBefore(svg, document.body.firstChild);
  }

  function icon(name, size, extraClass) {
    ensureSprites();
    const s = size || 40;
    const cls = extraClass ? " " + extraClass : "";
    return '<svg width="' + s + '" height="' + s + '" class="inline-block align-middle shrink-0' + cls + '" aria-hidden="true"><use href="#art-' + name + '"/></svg>';
  }

  // ---- TEN-FRAME FOR SMALL QUANTITIES (<= 20) ----
  function renderTenFrame(count, item, opts) {
    ensureSprites();
    const o = opts || {};
    const n = Math.max(0, Math.min(20, Math.floor(Number(count) || 0)));
    const frames = n > 10 ? 2 : 1;
    let html = '<div class="flex flex-wrap justify-center gap-3">';
    for (let f = 0; f < frames; f++) {
      html += '<div class="grid grid-cols-5 gap-1.5 p-2.5 rounded-2xl bg-white border-3 border-purple-300 shadow-sm">';
      for (let i = 0; i < 10; i++) {
        const idx = f * 10 + i;
        const filled = idx < n;
        html += '<button type="button" class="cpa-item w-14 h-14 rounded-xl border-2 flex items-center justify-center ' +
          (filled ? 'bg-purple-50 border-purple-300' : 'bg-slate-50 border-dashed border-slate-200') +
          '" data-cpa-val="' + (filled ? 1 : 0) + '" data-cpa-label="' + (o.label || item) + '">' +
          (filled ? icon(item || "crystal", 38) : '') +
        '</button>';
      }
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  // ---- CPA QUANTITY RENDERER (Chests of 100, Bags of 10, Loose Ones) ----
  function renderCPAQuantity(opts) {
    ensureSprites();
    const o = opts || {};
    const total = Math.max(0, Math.floor(Number(o.total) || 0));
    const item = o.item || "crystal";
    const h = Math.floor(total / 100);
    const t = Math.floor((total % 100) / 10);
    const u = total % 10;
    const tone = o.tone || "purple";
    const bgMap = {
      purple: "bg-purple-50/90 border-purple-300 text-purple-950",
      blue: "bg-sky-50/90 border-sky-300 text-sky-950",
      pink: "bg-pink-50/90 border-pink-300 text-pink-950",
      emerald: "bg-emerald-50/90 border-emerald-300 text-emerald-950",
      amber: "bg-amber-50/90 border-amber-300 text-amber-950"
    };
    const cls = bgMap[tone] || bgMap.purple;

    if (o.useTenFrame && total <= 20) {
      return (
        '<div class="rounded-3xl border-3 p-4 ' + cls + ' shadow-sm">' +
          (o.title ? '<div class="font-display font-bold text-xl mb-2 text-center">' + o.title + '</div>' : '') +
          renderTenFrame(total, item, o) +
          (o.showNumber !== false ? '<div class="font-display font-bold text-3xl text-center mt-2">' + total + '</div>' : '') +
        '</div>'
      );
    }

    let hHtml = "";
    for (let i = 0; i < Math.min(h, 9); i++) {
      hHtml += '<button type="button" class="cpa-item relative inline-flex flex-col items-center justify-center w-20 h-20 rounded-2xl bg-amber-100/90 border-2 border-amber-400 shadow-sm hover:scale-105" data-cpa-val="100" data-cpa-item="' + item + '">' +
        icon("chest", 52) +
        '<span class="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-amber-500 flex items-center justify-center">' + icon(item, 18) + '</span>' +
      '</button>';
    }
    let tHtml = "";
    for (let i = 0; i < Math.min(t, 9); i++) {
      tHtml += '<button type="button" class="cpa-item relative inline-flex flex-col items-center justify-center w-18 h-18 rounded-2xl bg-violet-100/90 border-2 border-violet-400 shadow-sm hover:scale-105" style="min-width:72px;min-height:72px" data-cpa-val="10" data-cpa-item="' + item + '">' +
        icon("bag", 46) +
      '</button>';
    }
    let uHtml = "";
    for (let i = 0; i < Math.min(u, 9); i++) {
      uHtml += '<button type="button" class="cpa-item inline-flex items-center justify-center rounded-2xl bg-white border-2 border-purple-300 shadow-sm hover:scale-105" style="min-width:72px;min-height:72px" data-cpa-val="1" data-cpa-item="' + item + '">' +
        icon(item, 44) +
      '</button>';
    }

    return (
      '<div class="cpa-group rounded-3xl border-3 p-4 ' + cls + ' shadow-sm space-y-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div class="font-display font-bold text-xl flex items-center gap-2">' +
            icon(item, 32) +
            '<span>' + (o.title || "") + '</span>' +
          '</div>' +
          (o.showNumber !== false
            ? '<span class="px-4 py-1 rounded-2xl bg-white border-2 border-current font-display font-bold text-3xl">' + (o.hiddenValue ? "?" : total) + '</span>'
            : '') +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-center gap-2.5">' +
          hHtml + tHtml + uHtml +
        '</div>' +
      '</div>'
    );
  }

  // ---- TOUCHABLE SCENE COMPONENT (Tapping glows + Pip counts aloud!) ----
  function wireCPAInteractions(container, api) {
    if (!container) return;
    let runningCount = 0;
    let countPill = container.querySelector(".cpa-count-pill");

    container.querySelectorAll(".cpa-item").forEach((el) => {
      if (el.dataset.cpaWired) return;
      el.dataset.cpaWired = "1";
      el.addEventListener("click", () => {
        const val = Number(el.dataset.cpaVal || 0);
        if (!val) return;
        const already = el.classList.contains("cpa-counted");
        if (already) {
          el.classList.remove("cpa-counted", "ring-4", "ring-amber-400");
          runningCount = Math.max(0, runningCount - val);
        } else {
          el.classList.add("cpa-counted", "ring-4", "ring-amber-400", "cpa-sparkle");
          setTimeout(() => el.classList.remove("cpa-sparkle"), 450);
          runningCount += val;
        }
        if (countPill) {
          countPill.textContent = "Counted: " + runningCount;
          countPill.classList.remove("hidden");
        }
        if (api && api.playSfx) api.playSfx(val === 100 ? "crystal" : val === 10 ? "sparkle" : "pop");
        if (api && api.speak && runningCount > 0) api.speak(String(runningCount));
      });
    });
  }

  function mountScene(container, opts, api) {
    ensureSprites();
    const o = opts || {};
    const groups = o.groups || [];
    const groupsHtml = groups.map((g) => renderCPAQuantity(g)).join("");
    container.innerHTML =
      '<div class="amalia-scene rounded-3xl p-4 bg-gradient-to-b from-white to-purple-50/70 border-2 border-purple-200 space-y-3">' +
        (o.caption ? '<div class="flex items-center justify-between gap-2"><div class="font-display font-bold text-xl text-purple-950">' + o.caption + '</div><div class="cpa-count-pill hidden px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-400 font-display font-bold text-xl text-amber-950">Counted: 0</div></div>' : '<div class="text-right"><span class="cpa-count-pill hidden px-4 py-1.5 rounded-full bg-amber-100 border-2 border-amber-400 font-display font-bold text-xl text-amber-950">Counted: 0</span></div>') +
        '<div class="grid grid-cols-1 ' + (groups.length > 1 ? 'md:grid-cols-2' : '') + ' gap-3">' + groupsHtml + '</div>' +
      '</div>';
    wireCPAInteractions(container, api);
  }

  // ---- 10 ILLUSTRATED WORLD SCENERIES (v17 base polish: rich, characterful, subtly animated) ----
  function sceneWrap(id, inner) {
    return '<svg viewBox="0 0 800 110" class="world-scene w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="none" aria-hidden="true" data-scene="' + id + '">' + inner + '</svg>';
  }
  function clouds(list, fill) {
    return list.map((c, i) =>
      '<g class="ws-drift" style="animation-delay:' + (-i * 2.3) + 's"><ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + c[2] + '" ry="' + (c[2] * 0.42) + '" fill="' + (fill || "#fff") + '" opacity="0.85"/>' +
      '<ellipse cx="' + (c[0] - c[2] * 0.35) + '" cy="' + (c[1] - c[2] * 0.25) + '" rx="' + (c[2] * 0.45) + '" ry="' + (c[2] * 0.36) + '" fill="' + (fill || "#fff") + '" opacity="0.85"/>' +
      '<ellipse cx="' + (c[0] + c[2] * 0.3) + '" cy="' + (c[1] - c[2] * 0.3) + '" rx="' + (c[2] * 0.5) + '" ry="' + (c[2] * 0.4) + '" fill="' + (fill || "#fff") + '" opacity="0.85"/></g>'
    ).join("");
  }
  function sparkle(x, y, s, fill, delay) {
    return '<path class="ws-twinkle" style="animation-delay:' + (delay || 0) + 's" d="M' + x + ',' + (y - s) + ' L' + (x + s * 0.28) + ',' + (y - s * 0.28) + ' L' + (x + s) + ',' + y + ' L' + (x + s * 0.28) + ',' + (y + s * 0.28) + ' L' + x + ',' + (y + s) + ' L' + (x - s * 0.28) + ',' + (y + s * 0.28) + ' L' + (x - s) + ',' + y + ' L' + (x - s * 0.28) + ',' + (y - s * 0.28) + ' Z" fill="' + (fill || "#fef08a") + '"/>';
  }
  function useArt(name, x, y, size, cls) {
    return '<use href="#art-' + name + '" x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '"' + (cls ? ' class="' + cls + '"' : '') + '/>';
  }
  // Cute owl-like face helper for characters drawn inline
  function face(cx, cy, r, skin, cheek) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + skin + '" stroke="#7c2d12" stroke-width="1.6"/>' +
      '<circle cx="' + (cx - r * 0.36) + '" cy="' + (cy - r * 0.05) + '" r="' + (r * 0.11) + '" fill="#1f2937"/>' +
      '<circle cx="' + (cx + r * 0.36) + '" cy="' + (cy - r * 0.05) + '" r="' + (r * 0.11) + '" fill="#1f2937"/>' +
      '<circle cx="' + (cx - r * 0.62) + '" cy="' + (cy + r * 0.3) + '" r="' + (r * 0.16) + '" fill="' + (cheek || "#fb7185") + '" opacity="0.6"/>' +
      '<circle cx="' + (cx + r * 0.62) + '" cy="' + (cy + r * 0.3) + '" r="' + (r * 0.16) + '" fill="' + (cheek || "#fb7185") + '" opacity="0.6"/>' +
      '<path d="M' + (cx - r * 0.25) + ',' + (cy + r * 0.32) + ' Q' + cx + ',' + (cy + r * 0.62) + ' ' + (cx + r * 0.25) + ',' + (cy + r * 0.32) + '" fill="none" stroke="#7c2d12" stroke-width="1.6" stroke-linecap="round"/>';
  }

  function getWorldScene(worldId) {
    ensureSprites();
    const id = worldId === "colombian_market" ? "gem_shop" : worldId;
    const scenes = {
      // W1 Crystal Tower — twilight crystal mountains, the tower, Pip flying
      regrouping: () => sceneWrap("regrouping",
        '<defs><linearGradient id="bg-w1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2e1065"/><stop offset="55%" stop-color="#7e22ce"/><stop offset="100%" stop-color="#db2777"/></linearGradient>' +
        '<linearGradient id="tw-w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f5d0fe"/><stop offset="100%" stop-color="#a855f7"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w1)"/>' +
        '<circle cx="700" cy="26" r="16" fill="#fef9c3" opacity="0.95"/><circle cx="706" cy="22" r="14" fill="#7e22ce" opacity="0.0"/>' +
        sparkle(60, 22, 6, "#fef08a", 0) + sparkle(210, 16, 5, "#fff", 0.6) + sparkle(330, 30, 4, "#fef08a", 1.2) + sparkle(470, 14, 6, "#fff", 0.4) + sparkle(560, 34, 4, "#fde68a", 1.6) + sparkle(760, 60, 5, "#fff", 0.9) +
        '<path d="M0,96 Q160,60 330,92 T660,84 T800,92 L800,110 L0,110 Z" fill="#4c1d95" opacity="0.75"/>' +
        '<path d="M0,104 Q200,80 420,100 T800,96 L800,110 L0,110 Z" fill="#3b0764" opacity="0.6"/>' +
        // crystal mountains left
        '<polygon points="40,104 78,34 116,104" fill="#c084fc" stroke="#fae8ff" stroke-width="2"/><polygon points="78,34 90,104 66,104" fill="#f5d0fe" opacity="0.55"/>' +
        '<polygon points="100,104 128,56 156,104" fill="#a855f7" stroke="#f5d0fe" stroke-width="2"/>' +
        // Crystal Tower center-right
        '<g>' +
          '<rect x="392" y="40" width="56" height="66" rx="4" fill="url(#tw-w1)" stroke="#f5d0fe" stroke-width="2"/>' +
          '<polygon points="386,42 420,8 454,42" fill="#e879f9" stroke="#fdf4ff" stroke-width="2"/>' +
          '<rect x="404" y="52" width="10" height="14" rx="5" fill="#fef08a" class="ws-twinkle"/>' +
          '<rect x="426" y="52" width="10" height="14" rx="5" fill="#fef08a" class="ws-twinkle" style="animation-delay:.8s"/>' +
          '<rect x="404" y="76" width="10" height="14" rx="5" fill="#fde68a" class="ws-twinkle" style="animation-delay:1.4s"/>' +
          '<rect x="426" y="76" width="10" height="14" rx="5" fill="#fde68a" class="ws-twinkle" style="animation-delay:.3s"/>' +
          '<rect x="412" y="90" width="16" height="16" rx="3" fill="#581c87"/>' +
          '<line x1="420" y1="8" x2="420" y2="0" stroke="#fdf4ff" stroke-width="2"/><polygon points="420,0 436,4 420,9" fill="#fbbf24" class="ws-wave"/>' +
        '</g>' +
        '<polygon points="470,106 492,62 514,106" fill="#e879f9" stroke="#f5d0fe" stroke-width="2"/>' +
        '<polygon points="612,106 646,26 680,106" fill="#e879f9" stroke="#f5d0fe" stroke-width="2"/><polygon points="646,26 656,106 636,106" fill="#fdf4ff" opacity="0.45"/>' +
        '<polygon points="668,106 700,44 732,106" fill="#a855f7" stroke="#f5d0fe" stroke-width="2"/>' +
        // floating crystals
        '<g class="ws-bob">' + useArt("crystal-gold", 236, 52, 30) + '</g>' +
        '<g class="ws-bob" style="animation-delay:-1.5s">' + useArt("crystal-blue", 540, 60, 26) + '</g>' +
        // Pip flying
        '<g class="ws-fly">' + useArt("owl", 286, 22, 46) + '</g>'
      ),

      // W2 Number Builder — block workshop with hundreds flats, tens rods, ones, crane
      number_builder: () => sceneWrap("number_builder",
        '<defs><linearGradient id="bg-w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w2)"/>' +
        clouds([[250, 22, 34], [520, 18, 28]], "#dbeafe") +
        sparkle(90, 18, 5, "#fef08a", 0.3) + sparkle(690, 20, 5, "#fff", 1) +
        '<rect x="0" y="92" width="800" height="18" fill="#0c4a6e" opacity="0.55"/>' +
        // hundreds flat (10x10 grid)
        (function () {
          let s = '<g transform="translate(60,30)"><rect width="62" height="62" rx="4" fill="#fbbf24" stroke="#fef3c7" stroke-width="2.5"/>';
          for (let i = 1; i < 10; i++) s += '<line x1="' + (i * 6.2) + '" y1="0" x2="' + (i * 6.2) + '" y2="62" stroke="#b45309" stroke-width="0.8" opacity="0.6"/><line x1="0" y1="' + (i * 6.2) + '" x2="62" y2="' + (i * 6.2) + '" stroke="#b45309" stroke-width="0.8" opacity="0.6"/>';
          return s + '<text x="31" y="38" text-anchor="middle" font-size="20" font-weight="800" fill="#78350f" font-family="Fredoka,sans-serif" opacity="0.9">100</text></g>';
        })() +
        // tens rods
        (function () {
          let s = "";
          [140, 160, 180].forEach((x, k) => {
            s += '<g transform="translate(' + x + ',26)"><rect width="14" height="66" rx="3" fill="#34d399" stroke="#d1fae5" stroke-width="2"/>';
            for (let i = 1; i < 10; i++) s += '<line x1="0" y1="' + (i * 6.6) + '" x2="14" y2="' + (i * 6.6) + '" stroke="#065f46" stroke-width="0.8" opacity="0.6"/>';
            s += '</g>';
          });
          return s;
        })() +
        // ones cubes
        [212, 230, 248].map((x, i) => '<rect x="' + x + '" y="' + (78 - (i === 1 ? 16 : 0)) + '" width="15" height="15" rx="3" fill="#f472b6" stroke="#fce7f3" stroke-width="1.8"/>').join("") +
        '<rect x="230" y="62" width="15" height="15" rx="3" fill="#f472b6" stroke="#fce7f3" stroke-width="1.8"/>' +
        // builder bunny with hard hat
        '<g class="ws-bob">' + useArt("bunny", 300, 40, 56) + '<path d="M312,52 Q328,34 344,52 Z" fill="#facc15" stroke="#a16207" stroke-width="1.6"/><rect x="306" y="50" width="44" height="5" rx="2" fill="#fde047" stroke="#a16207" stroke-width="1.2"/></g>' +
        // crane
        '<g><rect x="600" y="14" width="7" height="80" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/><rect x="560" y="12" width="150" height="7" rx="2" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>' +
          '<g class="ws-swing" style="transform-origin:660px 19px"><line x1="660" y1="19" x2="660" y2="44" stroke="#fef3c7" stroke-width="2"/><rect x="646" y="44" width="28" height="28" rx="3" fill="#fbbf24" stroke="#fef3c7" stroke-width="2"/></g>' +
          '<polygon points="586,94 604,70 622,94" fill="#64748b"/></g>' +
        // stacked blocks right
        '<rect x="716" y="62" width="30" height="30" rx="4" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/><rect x="748" y="62" width="30" height="30" rx="3" fill="#a78bfa" stroke="#ede9fe" stroke-width="2"/><rect x="732" y="32" width="30" height="30" rx="3" fill="#fb7185" stroke="#ffe4e6" stroke-width="2"/>' +
        '<g class="ws-bob" style="animation-delay:-1s">' + useArt("owl", 420, 44, 52) + '</g>' +
        '<rect x="470" y="66" width="60" height="26" rx="6" fill="#fff" opacity="0.9"/><text x="500" y="86" text-anchor="middle" font-size="20" font-weight="800" fill="#1e3a8a" font-family="Fredoka,sans-serif">324</text>'
      ),

      // W3 Fairy Logic Grove — enchanted forest, balance scale, mushrooms, fairies
      logic: () => sceneWrap("logic",
        '<defs><linearGradient id="bg-w3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#064e3b"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w3)"/>' +
        sparkle(300, 18, 5, "#fef08a", 0) + sparkle(520, 14, 4, "#fff", 0.8) + sparkle(740, 30, 5, "#fef08a", 1.4) +
        // trees
        '<rect x="62" y="60" width="12" height="46" fill="#78350f"/><circle cx="68" cy="52" r="34" fill="#059669"/><circle cx="44" cy="66" r="24" fill="#10b981"/><circle cx="94" cy="64" r="24" fill="#34d399"/>' +
        '<rect x="716" y="58" width="12" height="48" fill="#78350f"/><circle cx="722" cy="48" r="36" fill="#059669"/><circle cx="694" cy="64" r="24" fill="#10b981"/><circle cx="750" cy="62" r="26" fill="#34d399"/>' +
        '<path d="M0,98 Q200,86 400,96 T800,92 L800,110 L0,110 Z" fill="#065f46"/>' +
        // mushrooms
        '<g><rect x="176" y="84" width="8" height="18" rx="3" fill="#fef3c7"/><path d="M164,86 Q180,64 196,86 Z" fill="#f43f5e"/><circle cx="176" cy="80" r="2.5" fill="#fff"/><circle cx="186" cy="82" r="2" fill="#fff"/></g>' +
        '<g><rect x="612" y="86" width="7" height="16" rx="3" fill="#fef3c7"/><path d="M602,88 Q616,70 630,88 Z" fill="#fb923c"/><circle cx="614" cy="82" r="2" fill="#fff"/></g>' +
        // balance scale in the middle
        '<g transform="translate(400,0)">' +
          '<polygon points="-14,100 14,100 0,52" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/>' +
          '<g class="ws-tilt" style="transform-origin:0px 40px"><rect x="-78" y="37" width="156" height="6" rx="3" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>' +
            '<line x1="-66" y1="42" x2="-66" y2="58" stroke="#fde68a" stroke-width="1.5"/><path d="M-88,58 Q-66,76 -44,58 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>' +
            '<circle cx="-72" cy="54" r="6" fill="#a855f7"/><circle cx="-60" cy="54" r="6" fill="#c084fc"/>' +
            '<line x1="66" y1="42" x2="66" y2="58" stroke="#fde68a" stroke-width="1.5"/><path d="M44,58 Q66,76 88,58 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/>' +
            '<rect x="56" y="44" width="20" height="14" rx="3" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.2"/>' +
          '</g>' +
          '<circle cx="0" cy="38" r="5" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>' +
        '</g>' +
        // fairy bunny & fox
        '<g class="ws-bob">' + useArt("bunny", 226, 44, 58) + '</g>' +
        '<g class="ws-bob" style="animation-delay:-1.4s">' + useArt("fox", 510, 46, 56) + '</g>' +
        // fireflies
        '<circle class="ws-twinkle" cx="270" cy="26" r="3" fill="#fef08a"/><circle class="ws-twinkle" style="animation-delay:.7s" cx="470" cy="30" r="3" fill="#fef08a"/><circle class="ws-twinkle" style="animation-delay:1.3s" cx="590" cy="22" r="2.5" fill="#fef9c3"/>'
      ),

      // W4 Unicorn Meadow — rainbow, unicorn, flower groups, butterflies
      groups: () => sceneWrap("groups",
        '<defs><linearGradient id="bg-w4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w4)"/>' +
        '<circle cx="720" cy="26" r="16" fill="#fde047"/>' +
        [["#f472b6", 0], ["#facc15", 7], ["#34d399", 14], ["#60a5fa", 21]].map((r) => '<path d="M' + (150 + r[1]) + ',110 A' + (250 - r[1]) + ',' + (104 - r[1]) + ' 0 0,1 ' + (650 - r[1]) + ',110" fill="none" stroke="' + r[0] + '" stroke-width="7" opacity="0.85"/>').join("") +
        clouds([[90, 24, 30], [560, 20, 26]]) +
        '<path d="M0,86 Q200,62 400,84 T800,80 L800,110 L0,110 Z" fill="#22c55e"/>' +
        '<path d="M0,100 Q260,90 520,100 T800,96 L800,110 L0,110 Z" fill="#16a34a"/>' +
        // unicorn
        '<g class="ws-bob">' + useArt("unicorn", 330, 36, 70) + '</g>' +
        // groups of flowers (3 groups of 3)
        [60, 170, 600].map((gx, gi) => [0, 1, 2].map((k) => useArt(gi === 1 ? "flower" : "strawberry", gx + k * 24, 80 + (k === 1 ? -6 : 0), 24)).join("")).join("") +
        '<g class="ws-fly" style="animation-delay:-2s">' + useArt("butterfly", 470, 22, 30) + '</g>' +
        '<g class="ws-fly">' + useArt("butterfly", 230, 30, 26) + '</g>'
      ),

      // W5 Starlight Clock — night sky, moon, stars, big clock, owl on a branch
      clock_stories: () => sceneWrap("clock_stories",
        '<defs><linearGradient id="bg-w5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f0c3a"/><stop offset="100%" stop-color="#4338ca"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w5)"/>' +
        sparkle(250, 20, 5, "#fff", 0) + sparkle(340, 40, 4, "#fef08a", 0.5) + sparkle(470, 16, 6, "#fff", 1) + sparkle(540, 46, 4, "#fde68a", 1.5) + sparkle(600, 22, 5, "#fff", 0.7) + sparkle(40, 70, 4, "#fff", 1.2) + sparkle(770, 80, 4, "#fef08a", 0.2) +
        '<circle cx="96" cy="46" r="28" fill="#fef08a"/><circle cx="108" cy="38" r="24" fill="#1a1750"/>' +
        '<circle cx="84" cy="52" r="4" fill="#fde047" opacity="0.6"/><circle cx="92" cy="34" r="3" fill="#fde047" opacity="0.6"/>' +
        clouds([[420, 84, 60], [180, 92, 50]], "#312e81") +
        // clock tower
        '<rect x="640" y="70" width="70" height="40" fill="#312e81"/>' +
        '<polygon points="632,72 675,44 718,72" fill="#4338ca" stroke="#a5b4fc" stroke-width="1.5"/>' +
        '<circle cx="675" cy="52" r="36" fill="#eef2ff" stroke="#fbbf24" stroke-width="5"/>' +
        [0, 90, 180, 270].map((a) => '<circle cx="' + (675 + 28 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" cy="' + (52 - 28 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" r="2.2" fill="#4338ca"/>').join("") +
        '<line x1="675" y1="52" x2="675" y2="30" stroke="#312e81" stroke-width="4" stroke-linecap="round"/>' +
        '<g class="ws-clockhand" style="transform-origin:675px 52px"><line x1="675" y1="52" x2="695" y2="52" stroke="#db2777" stroke-width="4" stroke-linecap="round"/></g>' +
        '<circle cx="675" cy="52" r="3.5" fill="#312e81"/>' +
        // owl on branch
        '<path d="M280,92 Q360,80 440,92" stroke="#78350f" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<g class="ws-bob">' + useArt("owl", 336, 40, 54) + '</g>' +
        // shooting star
        '<g class="ws-shoot"><line x1="150" y1="18" x2="186" y2="8" stroke="#fef9c3" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>' + sparkle(150, 18, 5, "#fff", 0) + '</g>'
      ),

      // W6 Colombian Market — plaza with mountains, white church, colorful houses, striped awnings, fruit
      gem_shop: () => {
        const awning = (x, w, c1, c2) => {
          let s = '<rect x="' + x + '" y="50" width="' + w + '" height="12" fill="' + c1 + '"/>';
          const n = Math.round(w / 14);
          for (let i = 0; i < n; i++) {
            const sx = x + i * (w / n);
            s += '<rect x="' + sx + '" y="50" width="' + (w / n / 2) + '" height="12" fill="' + c2 + '"/>';
            s += '<path d="M' + sx + ',62 Q' + (sx + w / n / 4) + ',70 ' + (sx + w / n / 2) + ',62 Q' + (sx + w / n * 0.75) + ',70 ' + (sx + w / n) + ',62 Z" fill="' + (i % 2 ? c1 : c2) + '"/>';
          }
          return s;
        };
        const house = (x, w, wall, roof) =>
          '<rect x="' + x + '" y="44" width="' + w + '" height="50" fill="' + wall + '" stroke="#78350f" stroke-width="1.2"/>' +
          '<polygon points="' + (x - 4) + ',45 ' + (x + w / 2) + ',28 ' + (x + w + 4) + ',45" fill="' + roof + '" stroke="#7c2d12" stroke-width="1.2"/>' +
          '<rect x="' + (x + 6) + '" y="52" width="10" height="14" rx="2" fill="#7dd3fc" stroke="#fff" stroke-width="1.2"/>' +
          '<rect x="' + (x + w - 16) + '" y="52" width="10" height="14" rx="2" fill="#7dd3fc" stroke="#fff" stroke-width="1.2"/>';
        const fruit = (x, y, c, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + c + '" stroke="rgba(0,0,0,0.25)" stroke-width="1"/>';
        return sceneWrap("gem_shop",
          '<defs><linearGradient id="bg-w6" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="70%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w6)"/>' +
          '<circle cx="740" cy="20" r="13" fill="#fde047"/>' +
          clouds([[120, 16, 30], [470, 12, 26]]) +
          // Andes mountains
          '<polygon points="0,62 70,18 120,44 180,10 250,50 300,62" fill="#4d7c0f" opacity="0.55"/>' +
          '<polygon points="150,62 230,14 262,34 300,20 360,62" fill="#3f6212" opacity="0.45"/>' +
          '<polygon points="560,62 640,16 700,40 760,12 800,44 800,62" fill="#4d7c0f" opacity="0.5"/>' +
          // white colonial church with twin towers
          '<g transform="translate(372,0)">' +
            '<rect x="0" y="26" width="70" height="40" fill="#fffbeb" stroke="#a8a29e" stroke-width="1.2"/>' +
            '<rect x="-6" y="8" width="16" height="58" fill="#ffffff" stroke="#a8a29e" stroke-width="1.2"/><polygon points="-8,9 2,-4 12,9" fill="#b45309"/>' +
            '<rect x="60" y="8" width="16" height="58" fill="#ffffff" stroke="#a8a29e" stroke-width="1.2"/><polygon points="58,9 68,-4 78,9" fill="#b45309"/>' +
            '<rect x="0" y="14" width="2" height="0" fill="none"/>' +
            '<path d="M1,2 L1,-4 M-2,-1 L4,-1" stroke="#78350f" stroke-width="1.5"/><path d="M68,2 L68,-4 M65,-1 L71,-1" stroke="#78350f" stroke-width="1.5"/>' +
            '<rect x="-2" y="18" width="8" height="10" rx="4" fill="#57534e"/><rect x="64" y="18" width="8" height="10" rx="4" fill="#57534e"/>' +
            '<circle cx="35" cy="36" r="6" fill="#fde68a" stroke="#a8a29e" stroke-width="1.2"/>' +
            '<path d="M28,66 L28,52 Q35,44 42,52 L42,66 Z" fill="#78350f"/>' +
          '</g>' +
          // colorful houses
          house(8, 60, "#fca5a5", "#b91c1c") + house(70, 56, "#fde68a", "#b45309") + house(128, 60, "#93c5fd", "#1d4ed8") +
          house(196, 54, "#fbcfe8", "#be185d") + house(252, 58, "#bbf7d0", "#15803d") + house(312, 52, "#fed7aa", "#c2410c") +
          house(452, 56, "#fde68a", "#b45309") + house(510, 60, "#c4b5fd", "#6d28d9") + house(572, 54, "#fca5a5", "#b91c1c") +
          house(628, 60, "#a5f3fc", "#0e7490") + house(690, 52, "#fbcfe8", "#be185d") + house(744, 52, "#fde68a", "#b45309") +
          // plaza floor
          '<rect x="0" y="92" width="800" height="18" fill="#d6d3d1"/><path d="M0,98 L800,98" stroke="#a8a29e" stroke-width="1"/>' +
          // market stalls with awnings
          '<g>' +
            '<rect x="20" y="62" width="150" height="32" fill="#fff7ed" stroke="#92400e" stroke-width="1.5"/>' + awning(14, 162, "#facc15", "#dc2626") +
            fruit(40, 84, "#fb923c", 6) + fruit(54, 84, "#fb923c", 6) + fruit(47, 76, "#f97316", 6) +
            fruit(76, 84, "#facc15", 6) + fruit(90, 84, "#84cc16", 6) + fruit(83, 76, "#fde047", 6) +
            fruit(112, 84, "#ef4444", 6) + fruit(126, 84, "#ef4444", 6) + fruit(119, 76, "#dc2626", 6) +
            fruit(146, 82, "#a3e635", 7) +
          '</g>' +
          '<g>' +
            '<rect x="470" y="62" width="140" height="32" fill="#fff7ed" stroke="#92400e" stroke-width="1.5"/>' + awning(464, 152, "#2563eb", "#ffffff") +
            // bananas
            '<path d="M486,86 Q496,72 512,78 Q500,80 492,90 Z" fill="#fde047" stroke="#a16207" stroke-width="1"/>' +
            '<path d="M490,90 Q502,78 516,84 Q504,86 496,94 Z" fill="#facc15" stroke="#a16207" stroke-width="1"/>' +
            // pineapple
            '<ellipse cx="540" cy="84" rx="8" ry="10" fill="#f59e0b" stroke="#92400e" stroke-width="1"/><path d="M534,74 L540,64 L546,74 L543,70 L540,76 L537,70 Z" fill="#16a34a"/>' +
            // watermelon
            '<path d="M562,90 A14,14 0 0,1 590,90 Z" fill="#ef4444" stroke="#15803d" stroke-width="3"/>' +
            fruit(600, 84, "#a855f7", 6) +
          '</g>' +
          '<g>' +
            '<rect x="648" y="62" width="140" height="32" fill="#fff7ed" stroke="#92400e" stroke-width="1.5"/>' + awning(642, 152, "#16a34a", "#fde047") +
            useArt("pandebono", 656, 70, 24) + useArt("cookie", 686, 70, 24) + useArt("cupcake", 716, 70, 24) +
            // coffee sack
            '<path d="M752,92 L754,74 Q766,70 778,74 L780,92 Z" fill="#d6b48a" stroke="#78350f" stroke-width="1.2"/><text x="766" y="87" text-anchor="middle" font-size="8" font-weight="800" fill="#78350f" font-family="Fredoka,sans-serif">CAFÉ</text>' +
          '</g>' +
          // vendor fox behind left stall area, shopper bunny
          '<g class="ws-bob">' + useArt("fox", 196, 56, 44) + '</g>' +
          '<g class="ws-bob" style="animation-delay:-1.2s">' + useArt("bunny", 392, 62, 40) + '</g>' +
          useArt("basket", 430, 76, 24) +
          // papel picado flags
          '<path d="M0,6 Q400,26 800,6" fill="none" stroke="#78350f" stroke-width="1.2"/>' +
          [60, 130, 200, 270, 530, 600, 670].map((x, i) => {
            const y = 6 + 14 * (1 - Math.pow((x - 400) / 400, 2)) - 2;
            const cols = ["#facc15", "#2563eb", "#dc2626", "#16a34a", "#ec4899", "#f97316", "#7c3aed"];
            return '<polygon class="ws-wave" style="animation-delay:' + (-i * 0.3) + 's;transform-origin:' + (x + 9) + 'px ' + y + 'px" points="' + x + ',' + y + ' ' + (x + 18) + ',' + y + ' ' + (x + 9) + ',' + (y + 16) + '" fill="' + cols[i] + '"/>';
          }).join("")
        );
      },

      // W7 Rainbow Bakery — bakery storefront, oven glow, cakes, cupcakes, chef bunny
      bakery: () => sceneWrap("bakery",
        '<defs><linearGradient id="bg-w7" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fbcfe8"/><stop offset="100%" stop-color="#fff1f2"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w7)"/>' +
        // rainbow arc
        [["#f472b6", 0], ["#fbbf24", 6], ["#34d399", 12], ["#60a5fa", 18]].map((r) => '<path d="M' + (470 + r[1]) + ',70 A' + (120 - r[1]) + ',' + (70 - r[1]) + ' 0 0,1 ' + (710 - r[1]) + ',70" fill="none" stroke="' + r[0] + '" stroke-width="6" opacity="0.8"/>').join("") +
        clouds([[300, 18, 30], [80, 20, 26]], "#fff") +
        '<rect x="0" y="94" width="800" height="16" fill="#fecdd3"/>' +
        // bakery building
        '<rect x="40" y="36" width="230" height="60" rx="4" fill="#fff7ed" stroke="#9d174d" stroke-width="2"/>' +
        // striped awning
        (function () { let s = ""; for (let i = 0; i < 10; i++) s += '<path d="M' + (34 + i * 24) + ',36 L' + (58 + i * 24) + ',36 L' + (58 + i * 24) + ',50 Q' + (46 + i * 24) + ',58 ' + (34 + i * 24) + ',50 Z" fill="' + (i % 2 ? "#fff" : "#f43f5e") + '" stroke="#be185d" stroke-width="1"/>'; return s; })() +
        '<rect x="34" y="26" width="242" height="12" rx="3" fill="#f43f5e" stroke="#be185d" stroke-width="1.5"/>' +
        '<rect x="104" y="8" width="104" height="20" rx="6" fill="#fff" stroke="#be185d" stroke-width="2"/><text x="156" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#be185d" font-family="Fredoka,sans-serif">BAKERY</text>' +
        // window with cakes
        '<rect x="56" y="60" width="110" height="34" rx="4" fill="#fce7f3" stroke="#9d174d" stroke-width="1.5"/>' +
        '<rect x="66" y="76" width="30" height="16" rx="3" fill="#f9a8d4" stroke="#be185d" stroke-width="1.2"/><rect x="70" y="70" width="22" height="7" rx="2" fill="#fff"/><circle cx="81" cy="68" r="3" fill="#ef4444"/>' +
        '<rect x="112" y="74" width="40" height="18" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/><rect x="112" y="72" width="40" height="5" rx="2" fill="#f472b6"/>' +
        // door
        '<rect x="190" y="58" width="56" height="38" rx="4" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.5"/><circle cx="236" cy="78" r="2.5" fill="#9d174d"/>' +
        // oven with glow
        '<g transform="translate(320,44)"><rect width="90" height="52" rx="8" fill="#78716c" stroke="#44403c" stroke-width="2"/><path d="M14,46 L14,26 Q45,4 76,26 L76,46 Z" fill="#f97316" stroke="#44403c" stroke-width="2"/><path class="ws-twinkle" d="M22,46 L22,30 Q45,14 68,30 L68,46 Z" fill="#fde047"/>' +
          '<circle cx="36" cy="40" r="6" fill="#fef3c7"/><circle cx="54" cy="40" r="6" fill="#fef3c7"/></g>' +
        '<g class="ws-steam" opacity="0.8"><circle cx="350" cy="36" r="5" fill="#fff"/><circle cx="366" cy="28" r="6" fill="#fff"/><circle cx="382" cy="36" r="4" fill="#fff"/></g>' +
        // chef bunny
        '<g class="ws-bob">' + useArt("bunny", 430, 44, 54) + '<ellipse cx="457" cy="46" rx="16" ry="8" fill="#fff" stroke="#d6d3d1" stroke-width="1.2"/><rect x="446" y="44" width="22" height="8" fill="#fff" stroke="#d6d3d1" stroke-width="1"/></g>' +
        // pizza & cupcakes on table
        '<rect x="520" y="86" width="250" height="10" rx="3" fill="#d6a56a" stroke="#92400e" stroke-width="1.2"/>' +
        '<g transform="translate(560,50)"><circle cx="26" cy="26" r="26" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/><circle cx="26" cy="26" r="20" fill="#fde68a"/><circle cx="18" cy="20" r="4" fill="#ef4444"/><circle cx="34" cy="22" r="4" fill="#ef4444"/><circle cx="26" cy="34" r="4" fill="#ef4444"/><line x1="26" y1="0" x2="26" y2="52" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/></g>' +
        useArt("cupcake", 640, 56, 32) + useArt("cupcake", 680, 56, 32) + useArt("cookie", 722, 58, 30) +
        useArt("strawberry", 500, 66, 24)
      ),

      // W8 Shape Garden — flower beds shaped as geometry, butterfly, bunny gardener
      shape_garden: () => sceneWrap("shape_garden",
        '<defs><linearGradient id="bg-w8" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#67e8f9"/><stop offset="100%" stop-color="#ccfbf1"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w8)"/>' +
        '<circle cx="730" cy="24" r="15" fill="#fde047"/>' +
        clouds([[200, 18, 30], [520, 14, 24]]) +
        '<path d="M0,78 Q200,64 400,76 T800,72 L800,110 L0,110 Z" fill="#4ade80"/>' +
        '<path d="M0,96 Q300,88 600,96 T800,94 L800,110 L0,110 Z" fill="#22c55e"/>' +
        // triangle flower bed
        '<polygon points="40,92 84,30 128,92" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>' +
        useArt("flower", 72, 62, 22) + useArt("flower", 56, 74, 18) + useArt("flower", 90, 74, 18) +
        // square hedge
        '<rect x="640" y="36" width="58" height="58" rx="6" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
        '<circle cx="654" cy="50" r="6" fill="#f472b6"/><circle cx="684" cy="50" r="6" fill="#fb7185"/><circle cx="654" cy="80" r="6" fill="#facc15"/><circle cx="684" cy="80" r="6" fill="#f472b6"/><circle cx="669" cy="65" r="6" fill="#fff"/>' +
        // hexagon bed
        '<polygon points="170,60 184,40 212,40 226,60 212,80 184,80" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2.5"/>' + useArt("flower", 186, 48, 24) +
        // circle pond
        '<ellipse cx="560" cy="92" rx="46" ry="14" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/><ellipse cx="560" cy="91" rx="30" ry="7" fill="#7dd3fc"/>' +
        useArt("fish", 546, 82, 22) +
        // pentagon kite
        '<g class="ws-bob"><polygon points="300,22 322,14 334,34 316,50 292,40" fill="#fb7185" stroke="#9f1239" stroke-width="2"/><path d="M316,50 Q320,70 306,86" stroke="#9f1239" stroke-width="1.5" fill="none"/></g>' +
        // tangram shapes
        '<polygon points="380,92 410,92 395,70" fill="#f472b6" stroke="#9d174d" stroke-width="2"/><polygon points="414,92 444,92 444,62" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/><rect x="450" y="70" width="22" height="22" fill="#fbbf24" stroke="#92400e" stroke-width="2" transform="rotate(45 461 81)"/>' +
        // gardener bunny
        '<g class="ws-bob" style="animation-delay:-1s">' + useArt("bunny", 240, 44, 52) + '</g>' +
        '<g class="ws-fly">' + useArt("butterfly", 600, 20, 28) + '</g>'
      ),

      // W9 Pattern Train — hills, station, colorful train with patterned cars, smoke
      pattern_train: () => sceneWrap("pattern_train",
        '<defs><linearGradient id="bg-w9" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fdba74"/><stop offset="60%" stop-color="#fed7aa"/><stop offset="100%" stop-color="#ffedd5"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w9)"/>' +
        '<circle cx="80" cy="24" r="15" fill="#fde047"/>' +
        '<path d="M0,70 Q150,36 320,66 T640,60 T800,66 L800,110 L0,110 Z" fill="#86efac" opacity="0.8"/>' +
        // station
        '<g transform="translate(640,22)"><rect x="0" y="22" width="120" height="50" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><polygon points="-8,24 60,0 128,24" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>' +
          '<rect x="14" y="36" width="24" height="36" fill="#7c2d12"/><rect x="56" y="34" width="22" height="18" rx="2" fill="#bae6fd" stroke="#92400e" stroke-width="1.5"/><rect x="88" y="34" width="22" height="18" rx="2" fill="#bae6fd" stroke="#92400e" stroke-width="1.5"/>' +
          '<rect x="40" y="8" width="44" height="12" rx="3" fill="#fff"/><text x="62" y="18" text-anchor="middle" font-size="9" font-weight="800" fill="#7f1d1d" font-family="Fredoka,sans-serif">STATION</text></g>' +
        // tracks
        '<rect x="0" y="96" width="800" height="5" fill="#78716c"/><rect x="0" y="104" width="800" height="5" fill="#78716c"/>' +
        (function () { let s = ""; for (let x = 4; x < 800; x += 22) s += '<rect x="' + x + '" y="94" width="8" height="16" fill="#a8a29e"/>'; return s; })() +
        // train moving gently
        '<g class="ws-train">' +
          // cars: pattern circle, square, circle, square
          [[300, "#a78bfa", "sq"], [380, "#f9a8d4", "ci"], [460, "#fdba74", "pe"]].map((c) =>
            '<g><rect x="' + c[0] + '" y="44" width="70" height="46" rx="6" fill="' + c[1] + '" stroke="#7c2d12" stroke-width="2"/>' +
            (c[2] === "sq" ? '<rect x="' + (c[0] + 24) + '" y="54" width="22" height="22" rx="3" fill="#fff" opacity="0.9"/>' : c[2] === "ci" ? '<circle cx="' + (c[0] + 35) + '" cy="65" r="12" fill="#fff" opacity="0.9"/>' : '<polygon points="' + (c[0] + 35) + ',52 ' + (c[0] + 48) + ',78 ' + (c[0] + 22) + ',78" fill="#fff" opacity="0.9"/>') +
            '<circle cx="' + (c[0] + 16) + '" cy="92" r="7" fill="#44403c"/><circle cx="' + (c[0] + 54) + '" cy="92" r="7" fill="#44403c"/><rect x="' + (c[0] + 70) + '" y="66" width="10" height="5" fill="#44403c"/></g>'
          ).join("") +
          // engine
          '<rect x="150" y="50" width="80" height="40" rx="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' +
          '<rect x="196" y="26" width="36" height="30" rx="4" fill="#fca5a5" stroke="#7f1d1d" stroke-width="2"/><rect x="202" y="31" width="24" height="16" rx="2" fill="#e0f2fe"/>' +
          '<rect x="160" y="30" width="14" height="22" rx="2" fill="#44403c"/><polygon points="140,90 150,62 150,90" fill="#fbbf24" stroke="#7f1d1d" stroke-width="1.5"/>' +
          '<circle cx="170" cy="92" r="9" fill="#44403c"/><circle cx="212" cy="92" r="9" fill="#44403c"/><rect x="230" y="66" width="70" height="5" fill="#44403c"/>' +
          useArt("owl", 204, 8, 26) +
          '<g class="ws-steam"><circle cx="167" cy="20" r="8" fill="#fff" opacity="0.85"/><circle cx="182" cy="10" r="10" fill="#fff" opacity="0.75"/></g>' +
        '</g>'
      ),

      // W10 Measure & Graph — ruler landscape, bar chart hills, balance, measuring bunny
      measure_graph: () => sceneWrap("measure_graph",
        '<defs><linearGradient id="bg-w10" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#bbf7d0"/><stop offset="100%" stop-color="#f0fdf4"/></linearGradient></defs>' +
        '<rect width="800" height="110" fill="url(#bg-w10)"/>' +
        '<circle cx="70" cy="22" r="14" fill="#fde047"/>' +
        clouds([[300, 16, 30], [560, 14, 24]]) +
        // bar chart as skyline
        '<line x1="440" y1="92" x2="640" y2="92" stroke="#166534" stroke-width="3"/>' +
        '<rect x="452" y="56" width="30" height="36" rx="4" fill="#fde047" stroke="#a16207" stroke-width="2"/>' +
        '<rect x="492" y="30" width="30" height="62" rx="4" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>' +
        '<rect x="532" y="66" width="30" height="26" rx="4" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>' +
        '<rect x="572" y="42" width="30" height="50" rx="4" fill="#a78bfa" stroke="#5b21b6" stroke-width="2"/>' +
        '<rect x="612" y="22" width="0" height="0" fill="none"/>' +
        // pictogram icons on bars
        useArt("apple", 455, 32, 24) + useArt("star", 495, 6, 24) +
        '<rect x="0" y="92" width="800" height="18" fill="#86efac"/>' +
        // big ruler
        '<g transform="rotate(-4 220 80)"><rect x="40" y="66" width="360" height="30" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
          (function () { let s = ""; for (let i = 0; i <= 18; i++) { const x = 50 + i * 19; s += '<line x1="' + x + '" y1="66" x2="' + x + '" y2="' + (i % 5 === 0 ? 82 : 75) + '" stroke="#92400e" stroke-width="1.6"/>'; if (i % 5 === 0) s += '<text x="' + x + '" y="93" text-anchor="middle" font-size="9" font-weight="800" fill="#92400e" font-family="Fredoka,sans-serif">' + i + '</text>'; } return s; })() +
        '</g>' +
        // pencil measuring
        '<g class="ws-bob">' + useArt("pencil", 150, 26, 40) + '</g>' +
        '<g class="ws-bob" style="animation-delay:-1.3s">' + useArt("bunny", 660, 40, 56) + '</g>' +
        // magnifier
        '<g transform="translate(730,60)"><circle cx="16" cy="16" r="14" fill="#e0f2fe" stroke="#0c4a6e" stroke-width="3" opacity="0.9"/><line x1="26" y1="26" x2="40" y2="42" stroke="#0c4a6e" stroke-width="5" stroke-linecap="round"/></g>'
      )
    };
    const fn = scenes[id] || scenes.regrouping;
    return fn();
  }

  function worldThemeClass(worldId) {
    return "world-theme-" + (worldId || "regrouping");
  }

  global.AMALIA_ART = {
    ensureSprites,
    icon,
    renderTenFrame,
    renderCPAQuantity,
    wireCPAInteractions,
    mountScene,
    getWorldScene,
    worldThemeClass
  };
})(window);
