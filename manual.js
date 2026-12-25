/* Karma Star — методические пособия: чтение PDF прямо в приложении + скачивание. Строка в материале: [[manual:karma]] */
(function(){
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[c]);
  const MAN_L = {
    ru: { open: "Открыть пособие", dl: "Скачать", close: "Закрыть", load: "Загрузка…", err: "Не удалось открыть пособие здесь. Нажмите «Скачать»" },
    kz: { open: "Құралды ашу", dl: "Жүктеп алу", close: "Жабу", load: "Жүктелуде…", err: "Құралды мұнда ашу мүмкін болмады. «Жүктеп алу» батырмасын басыңыз" },
    uz: { open: "Қўлланмани очиш", dl: "Юклаб олиш", close: "Ёпиш", load: "Юкланмоқда…", err: "Қўлланмани бу ерда очиб бўлмади. «Юклаб олиш» тугмасини босинг" }
  };
  let pdfjsP = null;
  function loadPdfJs(){
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfjsP) return pdfjsP;
    const base = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/";
    pdfjsP = new Promise((ok, bad) => {
      const sc = document.createElement("script"); sc.src = base + "pdf.min.js";
      sc.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = base + "pdf.worker.min.js"; ok(window.pdfjsLib); };
      sc.onerror = () => { pdfjsP = null; bad(new Error("pdfjs")); };
      document.head.appendChild(sc);
    });
    return pdfjsP;
  }
  function mountManual(el){
    const lang = (typeof S !== "undefined" && S.lang) || "ru", id = el.dataset.manual, L = MAN_L[lang] || MAN_L.ru;
    const url = `${id}-manual-${lang}.pdf`;
    el.innerHTML = `<div class="man-btns" style="display:flex;gap:10px;flex-wrap:wrap;margin:6px 0">
        <button class="btn man-open">📖 ${esc(L.open)}</button>
        <a class="btn ghost" style="text-decoration:none" href="${esc(url)}" download>⬇️ ${esc(L.dl)}</a>
      </div>
      <div class="man-view" hidden style="margin-top:10px">
        <div class="man-pages" style="display:flex;flex-direction:column;gap:12px;align-items:center"></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:12px">
          <button class="btn ghost man-close">✕ ${esc(L.close)}</button>
          <a class="btn" style="text-decoration:none" href="${esc(url)}" download>⬇️ ${esc(L.dl)}</a>
        </div>
      </div>`;
    const view = el.querySelector(".man-view"), pages = el.querySelector(".man-pages"), openB = el.querySelector(".man-open");
    let done = false;
    openB.onclick = async () => {
      view.hidden = false; openB.hidden = true;
      if (done) return;
      pages.innerHTML = `<p>${esc(L.load)}</p>`;
      try {
        const lib = await loadPdfJs();
        const doc = await lib.getDocument(url).promise;
        pages.innerHTML = "";
        const w = Math.min(pages.clientWidth || 600, 900), dpr = Math.min(window.devicePixelRatio || 1, 2);
        for (let n = 1; n <= doc.numPages; n++) {
          const pg = await doc.getPage(n), v0 = pg.getViewport({ scale: 1 });
          const sc = w / v0.width, vp = pg.getViewport({ scale: sc * dpr });
          const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height;
          c.style.cssText = `width:${w}px;max-width:100%;height:auto;border-radius:8px;box-shadow:0 4px 18px rgba(0,0,0,.35);background:#fff`;
          pages.appendChild(c);
          await pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
        }
        done = true;
      } catch (e) {
        pages.innerHTML = `<iframe src="${esc(url)}" style="width:100%;height:80vh;border:0;border-radius:8px;background:#fff"></iframe><p style="font-size:.9em;opacity:.8">${esc(L.err)}</p>`;
      }
    };
    el.querySelector(".man-close").onclick = () => { view.hidden = true; openB.hidden = false; el.scrollIntoView({ block: "nearest" }); };
  }

  window.KsManual = { mountAll(root){ (root || document).querySelectorAll("[data-manual]").forEach(el => { if (el.dataset.done) return; el.dataset.done = 1; mountManual(el); }); } };
})();
