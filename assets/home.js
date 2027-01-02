// Star Meridian — 7-language Homepage Catalog & Multi-Filter Engine (v2)
const CATALOG_URL = "./catalog.json?v=27";

const UI = {
  en: {
    eyebrow: "STAR MERIDIAN · OPEN ENGINEERING ARCHIVE",
    h1: "The 3D models behind the films",
    sub: "We make films about real hardware, spacecraft that existed only on paper, and physics-grounded sci-fi worlds. Turn the models in your browser, check every main size against the original papers, and see which parts were reconstructed.",
    mode_films: "By film",
    mode_models: "By model",
    flt_type: "Type:",
    flt_nature: "Status:",
    all: "All",
    cat_ship: "Ships",
    cat_base: "Bases",
    cat_vehicle: "Vehicles & rovers",
    cat_suit: "Suits",
    nat_real: "Real hardware",
    nat_concept: "Historical concept",
    nat_scifi: "Sci-Fi original",
    open_3d: "Open 3D model →",
    open_film_models: "Open models →",
    watch_film: "Watch film",
    models_in_film: "models",
    model_singular: "model",
    films_count: "films",
    film_singular: "film",
    recon_docs: "docs",
    recon_named: "named",
    recon_fin: "finish",
    recon_ours: "reconstructed",
    soon_badge: "In preparation",
    empty_msg: "No published models match this combination yet.",
    reset_flt: "Reset filters",
    coming_tip: "Coming with upcoming films",
    p1_num: "13 / 13",
    p1: "Main sizes checked against the original documents with page and figure numbers.",
    p2_num: "3 statuses",
    p2: "Every model is clearly labelled: built real hardware, unbuilt historical blueprint, or original sci-fi design.",
    p3: "Repeatable mass, tank-volume, and thrust calculations plus verified public source links.",
    footer_left: "© Star Meridian · Built in Blender from the documents, with AI-assisted scripts. Not affiliated with NASA, ESA, or any company."
  },
  de: {
    eyebrow: "STAR MERIDIAN · OFFENES TECHNIKARCHIV",
    h1: "Die 3D-Modelle hinter den Filmen",
    sub: "Wir machen Filme über echte Raumfahrttechnik, Entwürfe auf dem Papier und physiknahe Sci-Fi-Welten. Drehen Sie die Modelle im Browser, prüfen Sie Hauptmaße am Originaldokument und sehen Sie, welche Teile rekonstruiert wurden.",
    mode_films: "Nach Filmen",
    mode_models: "Nach Modellen",
    flt_type: "Typ:",
    flt_nature: "Status:",
    all: "Alle",
    cat_ship: "Schiffe",
    cat_base: "Basen",
    cat_vehicle: "Fahrzeuge & Rover",
    cat_suit: "Anzüge",
    nat_real: "Real gebaut",
    nat_concept: "Historischer Entwurf",
    nat_scifi: "Sci-Fi (Original)",
    open_3d: "3D-Modell öffnen →",
    open_film_models: "Modelle öffnen →",
    watch_film: "Film ansehen",
    models_in_film: "Modelle",
    model_singular: "Modell",
    films_count: "Filme",
    film_singular: "Film",
    recon_docs: "Doku",
    recon_named: "erwähnt",
    recon_fin: "Detail",
    recon_ours: "rekonstruiert",
    soon_badge: "In Vorbereitung",
    empty_msg: "Für diese Filterkombination gibt es noch keine veröffentlichten Modelle.",
    reset_flt: "Filter zurücksetzen",
    coming_tip: "Folgt mit den nächsten Filmen",
    p1_num: "13 / 13",
    p1: "Hauptmaße am Originaldokument mit Seiten- und Abbildungsangabe geprüft.",
    p2_num: "3 Kategorien",
    p2: "Jedes Modell ist klar markiert: real gebaut, historischer Papierentwurf oder eigenes Sci-Fi-Design.",
    p3: "Nachrechenbare Massen-, Tank- und Schubberechnungen in Python 3 plus geprüfte Quellenlinks.",
    footer_left: "© Star Meridian · In Blender nach den Dokumenten gebaut, mit KI-gestützten Skripten. Keine Verbindung zu NASA, ESA oder irgendeinem Unternehmen."
  },
  es: {
    eyebrow: "STAR MERIDIAN · ARCHIVO ABIERTO DE INGENIERÍA",
    h1: "Los modelos 3D detrás de los documentales",
    sub: "Hacemos documentales sobre hardware real, proyectos que solo existieron en papel y mundos de ciencia ficción basados en física. Gira los modelos, comprueba medidas y distingue cada parte reconstruida.",
    mode_films: "Por documental",
    mode_models: "Por modelo",
    flt_type: "Tipo:",
    flt_nature: "Origen:",
    all: "Todos",
    cat_ship: "Naves",
    cat_base: "Bases",
    cat_vehicle: "Vehículos y rovers",
    cat_suit: "Trajes",
    nat_real: "Hardware real",
    nat_concept: "Proyecto en papel",
    nat_scifi: "Ficción (serie)",
    open_3d: "Abrir modelo 3D →",
    open_film_models: "Abrir modelos →",
    watch_film: "Ver documental",
    models_in_film: "modelos",
    model_singular: "modelo",
    films_count: "filmes",
    film_singular: "filme",
    recon_docs: "docs",
    recon_named: "citado",
    recon_fin: "acabado",
    recon_ours: "reconstruido",
    soon_badge: "En preparación",
    empty_msg: "Aún no hay modelos publicados para esta combinación de filtros.",
    reset_flt: "Restablecer filtros",
    coming_tip: "Llegará con próximos episodios",
    p1_num: "13 / 13",
    p1: "Medidas principales verificadas con documentos originales, con página y figura.",
    p2_num: "3 estados",
    p2: "Cada modelo indica claramente si es hardware real, plano histórico no construido o diseño de ficción.",
    p3: "Cálculos reproducibles de masa, tanques y empuje en Python 3, más enlaces verificados.",
    footer_left: "© Star Meridian · Hecho en Blender a partir de los documentos, con scripts escritos con ayuda de IA. Sin afiliación con la NASA, la ESA ni ninguna empresa."
  },
  ja: {
    eyebrow: "STAR MERIDIAN · 公開エンジニアリングアーカイブ",
    h1: "映像の裏にある3Dモデル",
    sub: "実在した宇宙機、計画書にとどまった歴史的構想、物理考証に基づくSFオリジナル機体を収録。ブラウザで回転させ、原資料と寸法を照合できます。",
    mode_films: "作品別",
    mode_models: "モデル別",
    flt_type: "種類:",
    flt_nature: "区分:",
    all: "すべて",
    cat_ship: "宇宙船",
    cat_base: "基地・居住棟",
    cat_vehicle: "車両・探査車",
    cat_suit: "宇宙服",
    nat_real: "実在機",
    nat_concept: "歴史的構想（未製造）",
    nat_scifi: "オリジナルSF",
    open_3d: "3Dモデルを開く →",
    open_film_models: "モデルを見る →",
    watch_film: "本編を見る",
    models_in_film: "モデル",
    model_singular: "モデル",
    films_count: "作品",
    film_singular: "作品",
    recon_docs: "資料",
    recon_named: "記載のみ",
    recon_fin: "仕上げ",
    recon_ours: "復元",
    soon_badge: "準備中",
    empty_msg: "この条件に一致する公開モデルはまだありません。",
    reset_flt: "フィルターを解除",
    coming_tip: "今後の公開作品で追加予定",
    p1_num: "13 / 13",
    p1: "主要寸法を原論文のページ・図番号つきで検証しています。",
    p2_num: "3つの区分",
    p2: "実在機・歴史的構想（未製造）・オリジナルSFの別をすべてのモデルに明示しています。",
    p3: "Python 3で再現できる質量・タンク容積・推力計算と公開資料リンク。",
    footer_left: "© Star Meridian · 公表資料をもとにBlenderで制作（スクリプト作成にAIを使用）。NASA・ESAおよび各企業とは無関係です。"
  },
  ko: {
    eyebrow: "STAR MERIDIAN · 공개 엔지니어링 아카이브",
    h1: "영상 속 3D 모델 아카이브",
    sub: "실제 비행한 우주선, 도면으로만 남은 역사적 구상, 물리 고증 기반 SF 오리지널 기체를 한곳에 모았습니다. 브라우저에서 돌려 보고 원문과 치수를 대조하세요.",
    mode_films: "영상별",
    mode_models: "모델별",
    flt_type: "유형:",
    flt_nature: "성격:",
    all: "전체",
    cat_ship: "우주선",
    cat_base: "기지·거주동",
    cat_vehicle: "차량·로버",
    cat_suit: "우주복",
    nat_real: "실제 제작",
    nat_concept: "역사적 구상 (미제작)",
    nat_scifi: "SF 오리지널",
    open_3d: "3D 모델 열기 →",
    open_film_models: "모델 보기 →",
    watch_film: "본편 보기",
    models_in_film: "개 모델",
    model_singular: "개 모델",
    films_count: "편",
    film_singular: "편",
    recon_docs: "문서",
    recon_named: "언급",
    recon_fin: "마감",
    recon_ours: "복원",
    soon_badge: "준비 중",
    empty_msg: "이 필터 조합에 해당하는 공개 모델이 아직 없습니다.",
    reset_flt: "필터 초기화",
    coming_tip: "후속 영상과 함께 추가 예정",
    p1_num: "13 / 13",
    p1: "주요 치수를 원문 페이지와 그림 번호까지 대조 검증했습니다.",
    p2_num: "3가지 분류",
    p2: "실제 제작 기체, 미제작 역사적 설계안, 오리지널 SF 기체를 명확히 구분합니다.",
    p3: "Python 3로 재현 가능한 질량·탱크·추력 계산 및 검증된 공개 출처.",
    footer_left: "© Star Meridian · 공개 문서를 바탕으로 Blender로 제작 (스크립트 작성에 AI 활용). NASA, ESA 및 특정 기업과 무관합니다."
  },
  ru: {
    eyebrow: "STAR MERIDIAN · ОТКРЫТЫЙ ИНЖЕНЕРНЫЙ АРХИВ",
    h1: "3D-модели за кадром наших фильмов",
    sub: "Мы делаем фильмы о реальной технике, проектах, оставшихся на бумаге, и научно-фантастических мирах с твёрдой физикой. Покрутите модели в браузере, сверьте размеры с документами и увидьте, что восстановлено нами.",
    mode_films: "По фильмам",
    mode_models: "По моделям",
    flt_type: "Тип:",
    flt_nature: "Суть:",
    all: "Все",
    cat_ship: "Корабли",
    cat_base: "Базы",
    cat_vehicle: "Роверы и техника",
    cat_suit: "Скафандры",
    nat_real: "Реальные",
    nat_concept: "Проекты на бумаге",
    nat_scifi: "Выдуманные (сериал)",
    open_3d: "Открыть 3D-модель →",
    open_film_models: "Открыть модели →",
    watch_film: "Смотреть фильм",
    models_in_film: "моделей",
    model_singular: "модель",
    films_count: "фильмов",
    film_singular: "фильм",
    recon_docs: "док.",
    recon_named: "по тексту",
    recon_fin: "отделка",
    recon_ours: "реконструкция",
    soon_badge: "Готовится",
    empty_msg: "По этой комбинации фильтров пока нет опубликованных моделей.",
    reset_flt: "Сбросить фильтры",
    coming_tip: "Появится с ближайшими выпусками",
    p1_num: "13 / 13",
    p1: "Главные размеры сверены с первоисточниками с указанием страниц и рисунков.",
    p2_num: "3 статуса",
    p2: "У каждой модели честная метка: реальный аппарат, исторический проект на бумаге или авторский концепт сериала.",
    p3: "Воспроизводимые расчёты массы, баков и тяги на Python 3 и проверенные ссылки на документы.",
    footer_left: "© Star Meridian · Собрано в Blender по документам, скрипты написаны с помощью ИИ. Не связано с NASA, ESA или какими-либо компаниями."
  },
  zh: {
    eyebrow: "STAR MERIDIAN · 公开工程档案",
    h1: "影片背后的3D模型",
    sub: "这里收录真实建造的航天器、停留在图纸上的历史方案，以及基于严谨物理的原创科幻装备。可在浏览器中直接旋转模型、核对原文献尺寸，并区分复原部件。",
    mode_films: "按影片浏览",
    mode_models: "按模型筛选",
    flt_type: "类型：",
    flt_nature: "性质：",
    all: "全部",
    cat_ship: "飞船",
    cat_base: "基地与居住舱",
    cat_vehicle: "漫游车与载具",
    cat_suit: "宇航服",
    nat_real: "真实建造",
    nat_concept: "历史图纸方案",
    nat_scifi: "原创科幻",
    open_3d: "打开3D模型 →",
    open_film_models: "查看模型 →",
    watch_film: "观看影片",
    models_in_film: "个模型",
    model_singular: "个模型",
    films_count: "部影片",
    film_singular: "部影片",
    recon_docs: "文献",
    recon_named: "仅提及",
    recon_fin: "细节",
    recon_ours: "复原",
    soon_badge: "制作中",
    empty_msg: "该筛选条件下暂无已公开的模型。",
    reset_flt: "重置筛选",
    coming_tip: "随后续影片陆续上线",
    p1_num: "13 / 13",
    p1: "主要尺寸均对照原始文献页码与图号核验。",
    p2_num: "3类标签",
    p2: "每件模型清晰区分真实建造、未建造的历史工程方案与原创科幻设计。",
    p3: "可复现的Python 3质量、储箱与推力计算，以及已核验的公开资料链接。",
    footer_left: "© Star Meridian · 依据公开文件在Blender中制作，脚本借助AI编写。与NASA、ESA或任何公司无关。"
  }
};

const CATS = ["all", "ship", "base", "vehicle", "suit"];
const NATURES = ["all", "real", "concept", "scifi"];

let lang = "en";
let catalog = { films: [], models: [] };
let viewMode = "models";
let activeCat = "all";
let activeNature = "all";
const previewAll = new URLSearchParams(window.location.search).get("preview") === "all";

function t(k) {
  return (UI[lang] && UI[lang][k]) || UI.en[k] || k;
}

function loc(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[lang] || obj.en || "";
}

function detectLang() {
  const saved = (() => { try { return localStorage.getItem("sm_lang"); } catch (_) { return null; } })();
  if (saved && UI[saved]) return saved;
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("de")) return "de";
  if (nav.startsWith("es")) return "es";
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("ko")) return "ko";
  if (nav.startsWith("ru")) return "ru";
  if (nav.startsWith("zh")) return "zh";
  return "en";
}

function visibleModels() {
  return catalog.models.filter((m) => previewAll || m.ready);
}

function computePcts(c) {
  if (!c) return null;
  const total = (c.document || 0) + (c.named || 0) + (c.finish || 0) + (c.ours || 0);
  if (!total) return null;
  const exact = [
    ((c.document || 0) / total) * 100,
    ((c.named || 0) / total) * 100,
    ((c.finish || 0) / total) * 100,
    ((c.ours || 0) / total) * 100
  ];
  const floors = exact.map((v) => Math.floor(v));
  const rem = 100 - floors.reduce((a, b) => a + b, 0);
  const order = exact.map((v, i) => ({ i, frac: v - floors[i] })).sort((a, b) => b.frac - a.frac);
  for (let k = 0; k < rem; k++) floors[order[k].i] += 1;
  return {
    docW: ((c.document || 0) / total) * 100,
    namedW: ((c.named || 0) / total) * 100,
    finW: ((c.finish || 0) / total) * 100,
    oursW: ((c.ours || 0) / total) * 100,
    docPct: floors[0],
    namedPct: floors[1],
    finPct: floors[2],
    oursPct: floors[3]
  };
}

function makeNatureBadge(nature) {
  const span = document.createElement("span");
  span.className = `nature-badge ${nature}`;
  const pip = document.createElement("span");
  pip.className = `nature-pip ${nature}`;
  pip.setAttribute("aria-hidden", "true");
  span.append(pip, document.createTextNode(t(`nat_${nature}`)));
  return span;
}

function makeFallbackSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 220 160");
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.style.width = "54%";
  svg.style.maxWidth = "180px";
  svg.innerHTML = `<rect x="64" y="28" width="92" height="66" rx="12" stroke="#e6b35a" stroke-width="1.5"/><rect x="92" y="14" width="36" height="14" rx="4" stroke="#e6b35a" stroke-width="1.5"/><path d="M52 94H168L182 128H38L52 94Z" stroke="#98a4ba" stroke-width="1.5"/><path d="M56 128L44 148M164 128L176 148" stroke="#98a4ba" stroke-width="1.5"/>`;
  return svg;
}

function renderFilters() {
  const panel = document.getElementById("filter-panel");
  const all = visibleModels();
  panel.hidden = viewMode !== "models";
  if (panel.hidden) return;

  const catHost = document.getElementById("cat-filters");
  catHost.innerHTML = "";
  for (const cat of CATS) {
    const count = cat === "all" ? all.length : all.filter((m) => m.category === cat).length;
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(activeCat === cat));
    if (cat !== "all" && count === 0) {
      btn.disabled = true;
      btn.title = t("coming_tip");
    }
    btn.append(document.createTextNode(cat === "all" ? t("all") : t(`cat_${cat}`)));
    const cnt = document.createElement("span");
    cnt.className = "filter-count";
    cnt.textContent = `(${count})`;
    btn.appendChild(cnt);
    btn.addEventListener("click", () => {
      activeCat = cat;
      renderAll();
    });
    catHost.appendChild(btn);
  }

  const natHost = document.getElementById("nature-filters");
  natHost.innerHTML = "";
  for (const nat of NATURES) {
    const count = nat === "all" ? all.length : all.filter((m) => m.nature === nat).length;
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(activeNature === nat));
    if (nat !== "all" && count === 0) {
      btn.disabled = true;
      btn.title = t("coming_tip");
    }
    if (nat !== "all") {
      const pip = document.createElement("span");
      pip.className = `nature-pip ${nat}`;
      pip.setAttribute("aria-hidden", "true");
      btn.appendChild(pip);
    }
    btn.append(document.createTextNode(nat === "all" ? t("all") : t(`nat_${nat}`)));
    const cnt = document.createElement("span");
    cnt.className = "filter-count";
    cnt.textContent = `(${count})`;
    btn.appendChild(cnt);
    btn.addEventListener("click", () => {
      activeNature = nat;
      renderAll();
    });
    natHost.appendChild(btn);
  }
}

function renderFilmsView(host, models) {
  const wrap = document.createElement("div");
  wrap.className = "film-list";
  const previewSuffix = previewAll ? "?preview=all" : "";

  for (const film of catalog.films) {
    const fModels = models.filter((m) => m.filmId === film.id);
    if (!fModels.length) continue;

    const card = document.createElement("section");
    card.className = "hub-card";

    const filmHref = `${film.pageUrl}${previewSuffix}${fModels[0].hash}`;
    const media = document.createElement("a");
    media.className = "hub-preview";
    media.href = filmHref;
    const img = document.createElement("img");
    img.src = film.preview;
    img.alt = loc(film.title);
    const fallback = makeFallbackSvg();
    fallback.style.display = "none";
    img.addEventListener("error", () => { img.style.display = "none"; fallback.style.display = "block"; });
    media.append(img, fallback);

    const body = document.createElement("div");
    const ey = document.createElement("p");
    ey.className = "eyebrow";
    ey.textContent = `${loc(film.tag)} · ${fModels.length} ${fModels.length === 1 ? t("model_singular") : t("models_in_film")}`;

    const h2 = document.createElement("h2");
    h2.style.cssText = "margin:0 0 8px; font-size:24px; line-height:1.25;";
    const h2Link = document.createElement("a");
    h2Link.className = "card-title-link";
    h2Link.href = filmHref;
    h2Link.textContent = loc(film.title);
    h2.appendChild(h2Link);

    const desc = document.createElement("p");
    desc.style.cssText = "margin:0; color:var(--muted); font-size:14.5px;";
    desc.textContent = loc(film.desc);

    const chips = document.createElement("div");
    chips.className = "film-model-chips";
    for (const m of fModels) {
      const a = document.createElement("a");
      a.className = `model-chip-link${m.ready ? "" : " soon"}`;
      a.href = `${m.pageUrl}${previewSuffix}${m.hash}`;
      const pip = document.createElement("span");
      pip.className = `nature-pip ${m.nature}`;
      pip.setAttribute("aria-hidden", "true");
      a.append(pip, document.createTextNode(loc(m.tabLabel)));
      if (!m.ready) {
        const s = document.createElement("span");
        s.style.cssText = "font-size:11px; color:var(--muted); font-weight:400;";
        s.textContent = `· ${t("soon_badge")}`;
        a.appendChild(s);
      }
      chips.appendChild(a);
    }

    const actions = document.createElement("div");
    actions.className = "action-bar";
    actions.style.marginTop = "0";

    const cta = document.createElement("a");
    cta.className = "btn-primary";
    cta.href = `${film.pageUrl}${previewSuffix}${fModels[0].hash}`;
    cta.textContent = fModels.length > 1 ? t("open_film_models") : t("open_3d");

    const yt = document.createElement("a");
    yt.className = "btn-secondary";
    yt.href = film.youtubeUrl;
    yt.target = "_blank";
    yt.rel = "noopener";
    yt.textContent = t("watch_film");

    actions.append(cta, yt);
    body.append(ey, h2, desc, chips, actions);
    card.append(media, body);
    wrap.appendChild(card);
  }
  host.appendChild(wrap);
}

function renderModelsView(host, models) {
  const filtered = models.filter((m) => {
    if (activeCat !== "all" && m.category !== activeCat) return false;
    if (activeNature !== "all" && m.nature !== activeNature) return false;
    return true;
  });

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-filter-state";
    const p = document.createElement("p");
    p.textContent = t("empty_msg");
    const btn = document.createElement("button");
    btn.className = "btn-secondary";
    btn.type = "button";
    btn.textContent = t("reset_flt");
    btn.addEventListener("click", () => {
      activeCat = "all";
      activeNature = "all";
      renderAll();
    });
    empty.append(p, btn);
    host.appendChild(empty);
    return;
  }

  const grid = document.createElement("div");
  grid.className = "models-grid";
  const previewSuffix = previewAll ? "?preview=all" : "";

  for (const m of filtered) {
    const modelHref = `${m.pageUrl}${previewSuffix}${m.hash}`;
    const card = document.createElement("article");
    card.className = "model-card";

    const media = document.createElement("a");
    media.className = "model-card-media";
    media.href = modelHref;
    const img = document.createElement("img");
    img.src = m.preview;
    img.alt = loc(m.cardTitle);
    const fallback = makeFallbackSvg();
    fallback.style.display = "none";
    img.addEventListener("error", () => { img.style.display = "none"; fallback.style.display = "block"; });

    const badges = document.createElement("div");
    badges.className = "model-card-badges";
    badges.append(makeNatureBadge(m.nature));
    const tb = document.createElement("span");
    tb.className = "type-badge";
    tb.textContent = t(`cat_${m.category}`);
    badges.appendChild(tb);

    media.append(img, fallback, badges);

    const body = document.createElement("div");
    body.className = "model-card-body";

    const title = document.createElement("h2");
    title.className = "model-card-title";
    const titleLink = document.createElement("a");
    titleLink.className = "card-title-link";
    titleLink.href = modelHref;
    titleLink.textContent = loc(m.cardTitle);
    title.appendChild(titleLink);

    const desc = document.createElement("p");
    desc.className = "model-card-desc";
    desc.textContent = loc(m.cardDesc);

    body.append(title, desc);

    const pcts = computePcts(m.partCounts);
    if (pcts) {
      const rw = document.createElement("div");
      rw.className = "mini-recon-wrap";
      const bar = document.createElement("div");
      bar.className = "mini-recon-bar";
      bar.innerHTML = `<span class="recon-seg doc" style="width:${pcts.docW.toFixed(1)}%"></span><span class="recon-seg named" style="width:${pcts.namedW.toFixed(1)}%"></span><span class="recon-seg finish" style="width:${pcts.finW.toFixed(1)}%"></span><span class="recon-seg ours" style="width:${pcts.oursW.toFixed(1)}%"></span>`;
      const lbl = document.createElement("span");
      lbl.className = "mini-recon-label";
      const recParts = [];
      if (pcts.docPct > 0) recParts.push(`${pcts.docPct}% ${t("recon_docs")}`);
      if (pcts.namedPct > 0) recParts.push(`${pcts.namedPct}% ${t("recon_named")}`);
      if (pcts.finPct > 0) recParts.push(`${pcts.finPct}% ${t("recon_fin")}`);
      if (pcts.oursPct > 0) recParts.push(`${pcts.oursPct}% ${t("recon_ours")}`);
      lbl.textContent = recParts.join(" · ");
      rw.append(bar, lbl);
      body.appendChild(rw);
    }

    const chipList = (m.chips && (m.chips[lang] || m.chips.en)) || [];
    if (chipList.length) {
      const strip = document.createElement("div");
      strip.className = "stat-strip";
      strip.style.margin = "4px 0 4px";
      for (const ch of chipList.slice(0, 3)) {
        const s = document.createElement("span");
        s.className = "stat-chip";
        s.textContent = ch;
        strip.appendChild(s);
      }
      body.appendChild(strip);
    }

    const actions = document.createElement("div");
    actions.className = "model-card-actions";
    const open = document.createElement("a");
    open.className = "btn-primary";
    open.href = `${m.pageUrl}${previewSuffix}${m.hash}`;
    open.textContent = m.ready ? t("open_3d") : `${t("soon_badge")} →`;
    actions.appendChild(open);
    body.appendChild(actions);

    card.append(media, body);
    grid.appendChild(card);
  }
  host.appendChild(grid);
}

function renderAll() {
  const models = visibleModels();
  const countEl = document.getElementById("archive-count");
  if (countEl) {
    const fCount = new Set(models.map((m) => m.filmId)).size;
    countEl.textContent = `${models.length} ${models.length === 1 ? t("model_singular") : t("models_in_film")} · ${fCount} ${fCount === 1 ? t("film_singular") : t("films_count")}`;
  }
  document.querySelectorAll(".mode-tab").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.mode === viewMode));
  });
  renderFilters();
  const host = document.getElementById("catalog-host");
  host.innerHTML = "";
  if (viewMode === "models") renderModelsView(host, models);
  else renderFilmsView(host, models);
}

function setLang(code) {
  lang = UI[code] ? code : "en";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (UI[lang][k]) el.textContent = UI[lang][k];
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
  try { localStorage.setItem("sm_lang", lang); } catch (_) {}
  renderAll();
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("view") === "films") viewMode = "films";
  else if (params.get("view") === "models") viewMode = "models";
  if (params.get("cat") && CATS.includes(params.get("cat"))) activeCat = params.get("cat");
  if (params.get("nature") && NATURES.includes(params.get("nature"))) activeNature = params.get("nature");

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });
  document.querySelectorAll(".mode-tab").forEach((b) => {
    b.addEventListener("click", () => {
      viewMode = b.dataset.mode;
      renderAll();
    });
  });

  try {
    const resp = await fetch(CATALOG_URL);
    if (resp.ok) catalog = await resp.json();
  } catch (_) {}

  setLang(detectLang());
}

init();
