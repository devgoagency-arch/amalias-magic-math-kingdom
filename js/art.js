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

  // ---- 10 ILLUSTRATED WORLD SCENERIES ----
  function getWorldScene(worldId) {
    const scenes = {
      regrouping:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b0764"/><stop offset="55%" stop-color="#7e22ce"/><stop offset="100%" stop-color="#c026d3"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w1)"/>' +
          '<circle cx="90" cy="24" r="3" fill="#fef08a"/><circle cx="210" cy="18" r="4" fill="#fff"/><circle cx="590" cy="22" r="3.5" fill="#fef08a"/><circle cx="720" cy="30" r="3" fill="#fff"/>' +
          '<path d="M0,92 Q180,62 360,92 T800,86 L800,110 L0,110 Z" fill="#581c87" opacity="0.7"/>' +
          '<polygon points="620,98 655,22 690,98" fill="#e879f9" stroke="#f5d0fe" stroke-width="2"/>' +
          '<polygon points="675,98 705,36 735,98" fill="#a855f7" stroke="#f5d0fe" stroke-width="2"/>' +
          '<polygon points="85,98 115,30 145,98" fill="#c084fc" stroke="#fae8ff" stroke-width="2"/>' +
          '<circle cx="655" cy="20" r="7" fill="#fef08a"/>' +
        '</svg>',
      number_builder:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w2)"/>' +
          '<rect x="60" y="34" width="54" height="54" rx="8" fill="#fbbf24" stroke="#fef3c7" stroke-width="3"/>' +
          '<rect x="130" y="24" width="18" height="64" rx="5" fill="#34d399" stroke="#d1fae5" stroke-width="2.5"/>' +
          '<rect x="158" y="64" width="22" height="22" rx="4" fill="#f472b6" stroke="#fce7f3" stroke-width="2.5"/>' +
          '<rect x="640" y="36" width="54" height="54" rx="8" fill="#38bdf8" stroke="#e0f2fe" stroke-width="3"/>' +
          '<rect x="708" y="26" width="18" height="64" rx="5" fill="#fbbf24" stroke="#fef3c7" stroke-width="2.5"/>' +
          '<rect x="0" y="88" width="800" height="22" fill="#0f172a" opacity="0.28"/>' +
        '</svg>',
      logic:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w3" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#065f46"/><stop offset="100%" stop-color="#0d9488"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w3)"/>' +
          '<circle cx="110" cy="70" r="34" fill="#10b981"/><circle cx="150" cy="76" r="28" fill="#34d399"/>' +
          '<circle cx="690" cy="68" r="36" fill="#10b981"/><circle cx="645" cy="78" r="26" fill="#34d399"/>' +
          '<path d="M240,94 Q400,52 560,94" fill="none" stroke="#fde68a" stroke-width="6"/>' +
          '<circle cx="400" cy="28" r="14" fill="#fef08a" opacity="0.85"/>' +
        '</svg>',
      groups:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#bae6fd"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w4)"/>' +
          '<path d="M180,108 A220,90 0 0,1 620,108" fill="none" stroke="#f472b6" stroke-width="8" opacity="0.7"/>' +
          '<path d="M196,108 A204,80 0 0,1 604,108" fill="none" stroke="#facc15" stroke-width="8" opacity="0.7"/>' +
          '<path d="M212,108 A188,70 0 0,1 588,108" fill="none" stroke="#34d399" stroke-width="8" opacity="0.7"/>' +
          '<path d="M0,84 Q200,58 400,82 T800,78 L800,110 L0,110 Z" fill="#22c55e"/>' +
        '</svg>',
      clock_stories:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#4338ca"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w5)"/>' +
          '<circle cx="110" cy="48" r="26" fill="#fef08a"/><circle cx="122" cy="42" r="22" fill="#24205c"/>' +
          '<circle cx="690" cy="55" r="34" fill="#eef2ff" stroke="#fbbf24" stroke-width="5"/><line x1="690" y1="55" x2="690" y2="33" stroke="#312e81" stroke-width="4" stroke-linecap="round"/><line x1="690" y1="55" x2="708" y2="55" stroke="#db2777" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="320" cy="24" r="3" fill="#fff"/><circle cx="480" cy="34" r="4" fill="#fef08a"/><circle cx="560" cy="20" r="3" fill="#fff"/>' +
        '</svg>',
      colombian_market:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<rect width="800" height="110" fill="#fef3c7"/>' +
          '<rect x="0" y="0" width="800" height="30" fill="#facc15"/>' +
          '<rect x="0" y="30" width="800" height="14" fill="#2563eb"/>' +
          '<rect x="0" y="44" width="800" height="14" fill="#dc2626"/>' +
          '<path d="M0,58 Q50,78 100,58 T200,58 T300,58 T400,58 T500,58 T600,58 T700,58 T800,58" fill="#ffffff" stroke="#d97706" stroke-width="3"/>' +
          '<rect x="0" y="88" width="800" height="22" fill="#b45309"/>' +
        '</svg>',
      bakery:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w7" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#be185d"/><stop offset="100%" stop-color="#f43f5e"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w7)"/>' +
          '<path d="M0,74 Q160,50 320,74 T640,74 T800,74 L800,110 L0,110 Z" fill="#fecdd3" opacity="0.55"/>' +
          '<circle cx="110" cy="48" r="26" fill="#fde68a" stroke="#fff" stroke-width="3"/><line x1="110" y1="22" x2="110" y2="74" stroke="#be185d" stroke-width="2.5"/><line x1="84" y1="48" x2="136" y2="48" stroke="#be185d" stroke-width="2.5"/>' +
        '</svg>',
      shape_garden:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w8" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0e7490"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w8)"/>' +
          '<polygon points="70,88 110,22 150,88" fill="#fde047" opacity="0.75"/>' +
          '<rect x="640" y="28" width="56" height="56" rx="8" fill="#f472b6" opacity="0.75"/>' +
          '<polygon points="370,88 400,32 430,88" fill="#a5f3fc" opacity="0.6"/>' +
        '</svg>',
      pattern_train:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w9" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#c2410c"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w9)"/>' +
          '<circle cx="130" cy="28" r="14" fill="#fff" opacity="0.4"/><circle cx="162" cy="24" r="18" fill="#fff" opacity="0.35"/>' +
          '<line x1="0" y1="88" x2="800" y2="88" stroke="#fed7aa" stroke-width="6" stroke-dasharray="22 12"/>' +
        '</svg>',
      measure_graph:
        '<svg viewBox="0 0 800 110" class="w-full h-20 sm:h-24 rounded-3xl mb-3 shadow-sm" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="bg-w10" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#15803d"/><stop offset="100%" stop-color="#22c55e"/></linearGradient></defs>' +
          '<rect width="800" height="110" fill="url(#bg-w10)"/>' +
          '<rect x="610" y="42" width="28" height="54" rx="5" fill="#fde047"/>' +
          '<rect x="648" y="22" width="28" height="74" rx="5" fill="#7dd3fc"/>' +
          '<rect x="686" y="54" width="28" height="42" rx="5" fill="#f472b6"/>' +
          '<rect x="60" y="72" width="200" height="22" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
        '</svg>'
    };
    return scenes[worldId] || scenes.regrouping;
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
