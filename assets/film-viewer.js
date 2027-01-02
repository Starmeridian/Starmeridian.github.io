// Star Meridian — Unified 7-language Multi-Model 3D Viewer Engine (v2)
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const CATALOG_URL = document.body.dataset.catalog || "../catalog.json?v=21";
const HORIZON_PDF_URL = "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB479/docs/EBB-Moon01A_sm.pdf";

const UI = {
  en: {
    nav_all: "All models",
    load_btn: "Turn the model",
    loading: "Loading 3D model...",
    missing_model: "3D file is being exported — check back soon.",
    hint: "Drag to rotate · Pinch/scroll to zoom · Tap a part to inspect",
    toggle_added: "Show reconstructed parts",
    toggle_cabin: "Open interior",
    toggle_canopy: "Lift the canopy",
    toggle_sizes: "Show sizes",
    room_label: "Room:",
    spin_centrifuge: "Spin centrifuge (21 rpm)",
    fold_ladders: "Close suitport covers",
    linked_hint: "Composite vehicle — inspect its separate module in working orientation:",
    leg_ours_lbl: "Reconstructed",
    leg_named_lbl: "Named in text",
    leg_finish_lbl: "Surface finish",
    leg_doc_lbl: "From docs",
    meter_title: "Source fidelity",
    meter_rec_short: "reconstructed",
    meter_doc_short: "docs",
    meter_fin_short: "finish",
    meter_tip: "Click to highlight reconstructed parts",
    cam_label: "View:",
    cam_whole: "Whole",
    cam_cabin: "Interior",
    cam_engines: "Engines",
    cam_top: "Top",
    cta_film_prefix: "See it in the film",
    cta_passport: "Sizes, parts and sources",
    th_size: "Size",
    th_source: "Document, m",
    th_ours: "Our model, m",
    th_diff: "Diff",
    th_where: "Where",
    footer_left: "© Star Meridian · Built in Blender from the documents, with AI-assisted scripts. Model: CC BY-NC-SA 4.0 · Tables: CC BY 4.0 · Scripts: MIT. Not affiliated with NASA or ESA.",
    report_err: "Found a mistake? Open an issue",
    cls_document: "From docs",
    cls_named: "Named in text",
    cls_finish: "Surface finish",
    cls_ours: "Reconstructed",
    cls_tour: "Key part",
    tour_label: "Key parts:",
    insp_idle: "Hover over any part to inspect it, or pick a key part below.",
    insp_clear: "Clear ×",
    mesh_note_fmt: "Interactive browser-optimised 3D mesh ({mb} MB).",
    cat_ship: "Ship",
    cat_base: "Base",
    cat_vehicle: "Vehicle",
    cat_suit: "Suit",
    nat_real: "Real hardware",
    nat_concept: "Historical concept",
    nat_scifi: "Sci-Fi original"
  },
  de: {
    nav_all: "Alle Modelle",
    load_btn: "Modell drehen",
    loading: "3D-Modell wird geladen...",
    missing_model: "3D-Datei wird gerade exportiert — bitte später erneut versuchen.",
    hint: "Ziehen zum Drehen · Scrollen/Zoomen · Teil antippen für Details",
    toggle_added: "Rekonstruierte Teile zeigen",
    toggle_cabin: "Innenraum öffnen",
    toggle_canopy: "Haube anheben",
    toggle_sizes: "Maße zeigen",
    room_label: "Raum:",
    spin_centrifuge: "Zentrifuge drehen (21 U/min)",
    fold_ladders: "Anzugklappen schließen",
    linked_hint: "Mehrteiliges System — separates Modul in Arbeitslage ansehen:",
    leg_ours_lbl: "Rekonstruiert",
    leg_named_lbl: "Im Text genannt",
    leg_finish_lbl: "Oberflächendetails",
    leg_doc_lbl: "Aus Dokument",
    meter_title: "Quellenbasis",
    meter_rec_short: "rekonstruiert",
    meter_doc_short: "Doku",
    meter_fin_short: "Detail",
    meter_tip: "Klicken, um rekonstruierte Teile hervorzuheben",
    cam_label: "Ansicht:",
    cam_whole: "Ganz",
    cam_cabin: "Innenraum",
    cam_engines: "Triebwerke",
    cam_top: "Oben",
    cta_film_prefix: "Im Film ansehen",
    cta_passport: "Maße, Teile und Quellen",
    th_size: "Maß",
    th_source: "Dokument, m",
    th_ours: "Unser Modell, m",
    th_diff: "Diff.",
    th_where: "Fundstelle",
    footer_left: "© Star Meridian · In Blender nach den Dokumenten gebaut, mit KI-gestützten Skripten. Modell: CC BY-NC-SA 4.0 · Tabellen: CC BY 4.0 · Skripte: MIT. Nicht verbunden mit NASA oder ESA.",
    report_err: "Fehler gefunden? Issue öffnen",
    cls_document: "Aus Dokument",
    cls_named: "Im Text genannt",
    cls_finish: "Oberflächendetail",
    cls_ours: "Rekonstruiert",
    cls_tour: "Hauptteil",
    tour_label: "Wichtige Teile:",
    insp_idle: "Maus über ein Teil führen oder unten ein wichtiges Teil wählen.",
    insp_clear: "Schließen ×",
    mesh_note_fmt: "Interaktive Browser-3D-Version ({mb} MB).",
    cat_ship: "Schiff",
    cat_base: "Basis",
    cat_vehicle: "Fahrzeug",
    cat_suit: "Anzug",
    nat_real: "Real gebaut",
    nat_concept: "Historischer Entwurf",
    nat_scifi: "Sci-Fi (Original)"
  },
  es: {
    nav_all: "Todos los modelos",
    load_btn: "Girar el modelo",
    loading: "Cargando modelo 3D...",
    missing_model: "El archivo 3D se está exportando — vuelve pronto.",
    hint: "Arrastra para girar · Pellizca/desplaza para zoom · Toca una pieza",
    toggle_added: "Ver partes reconstruidas",
    toggle_cabin: "Abrir el interior",
    toggle_canopy: "Levantar la cúpula",
    toggle_sizes: "Mostrar medidas",
    room_label: "Sala:",
    spin_centrifuge: "Girar centrífuga (21 rpm)",
    fold_ladders: "Cerrar tapas de trajes",
    linked_hint: "Nave compuesta — inspecciona su módulo separado en posición vertical:",
    leg_ours_lbl: "Reconstruido",
    leg_named_lbl: "Citado en texto",
    leg_finish_lbl: "Acabado exterior",
    leg_doc_lbl: "Del documento",
    meter_title: "Base documental",
    meter_rec_short: "reconstruido",
    meter_doc_short: "docs",
    meter_fin_short: "acabado",
    meter_tip: "Haz clic para resaltar las partes reconstruidas",
    cam_label: "Vista:",
    cam_whole: "Completo",
    cam_cabin: "Interior",
    cam_engines: "Motores",
    cam_top: "Arriba",
    cta_film_prefix: "Ver en el documental",
    cta_passport: "Medidas, piezas y fuentes",
    th_size: "Medida",
    th_source: "Documento, m",
    th_ours: "Nuestro modelo, m",
    th_diff: "Dif.",
    th_where: "Dónde",
    footer_left: "© Star Meridian · Hecho en Blender a partir de los documentos, con scripts escritos con ayuda de IA. Modelo: CC BY-NC-SA 4.0 · Tablas: CC BY 4.0 · Código: MIT. Sin afiliación con NASA ni ESA.",
    report_err: "¿Encontraste un error? Abre un issue",
    cls_document: "Del documento",
    cls_named: "Citado en texto",
    cls_finish: "Acabado exterior",
    cls_ours: "Reconstruido",
    cls_tour: "Parte clave",
    tour_label: "Partes clave:",
    insp_idle: "Pasa el cursor por cualquier pieza o elige una parte clave abajo.",
    insp_clear: "Cerrar ×",
    mesh_note_fmt: "Malla 3D interactiva optimizada para navegador ({mb} MB).",
    cat_ship: "Nave",
    cat_base: "Base",
    cat_vehicle: "Vehículo",
    cat_suit: "Traje",
    nat_real: "Hardware real",
    nat_concept: "Proyecto en papel",
    nat_scifi: "Ficción (serie)"
  },
  ja: {
    nav_all: "全モデル",
    load_btn: "モデルを回す",
    loading: "3Dモデルを読み込み中...",
    missing_model: "3Dファイルは現在書き出し中です。",
    hint: "ドラッグで回転 · スクロール/ピンチで拡大 · 部品タップで詳細",
    toggle_added: "復元・補完部分を表示",
    toggle_cabin: "内部を開く",
    toggle_canopy: "キャノピーを開く",
    toggle_sizes: "寸法を表示",
    room_label: "区画:",
    spin_centrifuge: "遠心機を回転 (21 rpm)",
    fold_ladders: "宇宙服ポート扉を閉じる",
    linked_hint: "複合機体 — 分離したモジュールの起立モデルを詳しく見る：",
    leg_ours_lbl: "復元部品",
    leg_named_lbl: "本文のみ記載",
    leg_finish_lbl: "表面仕上げ",
    leg_doc_lbl: "資料より",
    meter_title: "出典内訳",
    meter_rec_short: "復元",
    meter_doc_short: "資料",
    meter_fin_short: "仕上げ",
    meter_tip: "クリックして復元部品を強調表示",
    cam_label: "視点:",
    cam_whole: "全体",
    cam_cabin: "内部",
    cam_engines: "エンジン",
    cam_top: "上面",
    cta_film_prefix: "本編で見る",
    cta_passport: "寸法・部品・出典",
    th_size: "項目",
    th_source: "原資料 (m)",
    th_ours: "制作モデル (m)",
    th_diff: "差",
    th_where: "出典箇所",
    footer_left: "© Star Meridian · 公表資料をもとにBlenderで制作（スクリプト作成にAIを使用）。モデル：CC BY-NC-SA 4.0 · 表：CC BY 4.0 · コード：MIT。NASA・ESAとは無関係です。",
    report_err: "誤りを発見したら Issue へ",
    cls_document: "資料より",
    cls_named: "本文に記載",
    cls_finish: "表面仕上げ",
    cls_ours: "復元部品",
    cls_tour: "主要部位",
    tour_label: "主要部位:",
    insp_idle: "部品にカーソルを合わせるか、下の主要部位を選んでください。",
    insp_clear: "閉じる ×",
    mesh_note_fmt: "ブラウザ上で回転する軽量版3Dモデル（{mb} MB）。",
    cat_ship: "宇宙船",
    cat_base: "基地・居住棟",
    cat_vehicle: "車両",
    cat_suit: "宇宙服",
    nat_real: "実在機",
    nat_concept: "歴史的構想",
    nat_scifi: "オリジナルSF"
  },
  ko: {
    nav_all: "모든 모델",
    load_btn: "모델 돌려 보기",
    loading: "3D 모델 불러오는 중...",
    missing_model: "3D 파일을 준비 중입니다.",
    hint: "드래그하여 회전 · 스크롤/핀치로 확대 · 부품을 탭해 출처 확인",
    toggle_added: "복원된 부품 표시",
    toggle_cabin: "내부 열기",
    toggle_canopy: "덮개 열기",
    toggle_sizes: "치수 보기",
    room_label: "실내:",
    spin_centrifuge: "원심기 회전 (21 rpm)",
    fold_ladders: "우주복 포트 덮개 닫기",
    linked_hint: "복합 기체 — 분리된 모듈을 실제 기립 자세로 자세히 보기:",
    leg_ours_lbl: "복원 부품",
    leg_named_lbl: "본문 언급",
    leg_finish_lbl: "표면 마감",
    leg_doc_lbl: "문서 수록",
    meter_title: "출처 비율",
    meter_rec_short: "복원",
    meter_doc_short: "문서",
    meter_fin_short: "마감",
    meter_tip: "클릭하여 복원된 부품 강조",
    cam_label: "시점:",
    cam_whole: "전체",
    cam_cabin: "내부",
    cam_engines: "엔진",
    cam_top: "상단",
    cta_film_prefix: "본편에서 보기",
    cta_passport: "치수, 부품 및 출처",
    th_size: "항목",
    th_source: "원문, m",
    th_ours: "모델, m",
    th_diff: "차이",
    th_where: "출처 위치",
    footer_left: "© Star Meridian · 공개 문서를 바탕으로 Blender로 제작 (스크립트 작성에 AI 활용). 모델: CC BY-NC-SA 4.0 · 표: CC BY 4.0 · 코드: MIT. NASA·ESA와 무관합니다.",
    report_err: "오류를 찾으셨나요? Issue 열기",
    cls_document: "문서 수록",
    cls_named: "본문 언급",
    cls_finish: "표면 마감",
    cls_ours: "복원 부품",
    cls_tour: "주요 부위",
    tour_label: "주요 부위:",
    insp_idle: "부품 위에 마우스를 올리거나 아래 주요 부위를 선택하세요.",
    insp_clear: "닫기 ×",
    mesh_note_fmt: "웹 최적화 인터랙티브 3D 모델 ({mb} MB).",
    cat_ship: "우주선",
    cat_base: "기지·거주동",
    cat_vehicle: "차량",
    cat_suit: "우주복",
    nat_real: "실제 제작",
    nat_concept: "역사적 구상",
    nat_scifi: "SF 오리지널"
  },
  ru: {
    nav_all: "Все модели",
    load_btn: "Покрутить модель",
    loading: "Загружаем 3D-модель...",
    missing_model: "3D-файл ещё выгружается — загляните чуть позже.",
    hint: "Тяните для вращения · Колёсико/щипок — масштаб · Нажмите на деталь для справки",
    toggle_added: "Показать реконструкцию",
    toggle_cabin: "Открыть разрез",
    toggle_canopy: "Поднять колпак",
    toggle_sizes: "Показать размеры",
    room_label: "Отсек:",
    spin_centrifuge: "Крутить центрифугу (21 об/мин)",
    fold_ladders: "Закрыть крышки трапов",
    linked_hint: "Составной аппарат — откройте отдельный модуль в рабочем положении:",
    leg_ours_lbl: "Реконструкция",
    leg_named_lbl: "Названо в тексте",
    leg_finish_lbl: "Отделка и крепежи",
    leg_doc_lbl: "По чертежам",
    meter_title: "Документальность",
    meter_rec_short: "реконструкция",
    meter_doc_short: "док.",
    meter_fin_short: "отделка",
    meter_tip: "Нажмите, чтобы подсветить восстановленные детали",
    cam_label: "Вид:",
    cam_whole: "Весь объект",
    cam_cabin: "Внутри",
    cam_engines: "Двигатели",
    cam_top: "Сверху",
    cta_film_prefix: "Смотреть в фильме",
    cta_passport: "Размеры, детали и источники",
    th_size: "Размер",
    th_source: "Документ, м",
    th_ours: "Наша модель, м",
    th_diff: "Разница",
    th_where: "Откуда",
    footer_left: "© Star Meridian · Собрано в Blender по документам, скрипты написаны с помощью ИИ. Модель: CC BY-NC-SA 4.0 · Таблицы: CC BY 4.0 · Код: MIT. Не связано с NASA или ESA.",
    report_err: "Нашли ошибку? Открыть issue",
    cls_document: "По чертежам",
    cls_named: "Названо в тексте",
    cls_finish: "Отделка и крепежи",
    cls_ours: "Реконструкция",
    cls_tour: "Главный узел",
    tour_label: "Главные узлы:",
    insp_idle: "Наведите курсор на деталь или выберите главный узел ниже.",
    insp_clear: "Сбросить ×",
    mesh_note_fmt: "Интерактивная облегчённая веб-модель ({mb} МБ).",
    cat_ship: "Корабль",
    cat_base: "База",
    cat_vehicle: "Техника",
    cat_suit: "Скафандр",
    nat_real: "Реальный аппарат",
    nat_concept: "Проект на бумаге",
    nat_scifi: "Выдуманный (сериал)"
  },
  zh: {
    nav_all: "全部模型",
    load_btn: "旋转查看模型",
    loading: "正在加载3D模型...",
    missing_model: "3D文件正在导出，请稍后查看。",
    hint: "拖动旋转 · 滚轮/双指缩放 · 点击部件查看来源",
    toggle_added: "显示复原部件",
    toggle_cabin: "打开内部剖面",
    toggle_canopy: "升起透明罩",
    toggle_sizes: "显示尺寸",
    room_label: "舱室：",
    spin_centrifuge: "启动离心机 (21 转/分)",
    fold_ladders: "收起宇航服舱盖",
    linked_hint: "组合式航天器 — 单独以工作姿态查看独立模块：",
    leg_ours_lbl: "复原部件",
    leg_named_lbl: "仅正文提及",
    leg_finish_lbl: "表面细节",
    leg_doc_lbl: "源自文献",
    meter_title: "文献依据",
    meter_rec_short: "复原",
    meter_doc_short: "文献",
    meter_fin_short: "细节",
    meter_tip: "点击高亮显示复原部件",
    cam_label: "视角：",
    cam_whole: "整体",
    cam_cabin: "内部",
    cam_engines: "发动机",
    cam_top: "顶部",
    cta_film_prefix: "在影片中观看",
    cta_passport: "尺寸、部件与资料来源",
    th_size: "项目",
    th_source: "文献 (m)",
    th_ours: "模型 (m)",
    th_diff: "差值",
    th_where: "出处",
    footer_left: "© Star Meridian · 依据公开文件在Blender中制作，脚本借助AI编写。模型：CC BY-NC-SA 4.0 · 表格：CC BY 4.0 · 代码：MIT。与NASA或ESA无关。",
    report_err: "发现错误？提交 Issue",
    cls_document: "源自文献",
    cls_named: "正文提及",
    cls_finish: "表面细节",
    cls_ours: "复原部件",
    cls_tour: "核心部件",
    tour_label: "核心部件：",
    insp_idle: "将鼠标移到任意部件上，或点击下方核心部件查看说明。",
    insp_clear: "清除 ×",
    mesh_note_fmt: "网页优化版可交互3D模型（{mb} MB）。",
    cat_ship: "飞船",
    cat_base: "基地与居住舱",
    cat_vehicle: "载具",
    cat_suit: "宇航服",
    nat_real: "真实建造",
    nat_concept: "历史图纸方案",
    nat_scifi: "原创科幻"
  }
};

const previewAll = new URLSearchParams(window.location.search).get("preview") === "all";
const filmId = document.body.dataset.filmId || "film-01-mars";

let currentLang = "en";
let catalog = { films: [], models: [] };
let currentFilm = null;
let filmModels = [];
let activeModel = null;

// Per-model metadata
let partsMap = new Map();
let partClassCounts = { document: 0, named: 0, finish: 0, ours: 0 };
let tourStops = [];
let activeTourStop = null;

// Three.js active scene state
let rafId = null;
let resizeHandler = null;
let renderer = null;
let scene = null;
let camera = null;
let controls = null;
let modelRoot = null;
let cabinLight = null;
let sizeOverlayGroup = null;
let sizeAnchorPoints = [];
let allMeshes = [];
let cabinRemovableMeshes = [];
let cabinSectionMeshes = [];
let bakedScaleMeshes = [];
let centrifugeRotor = null;
let centrifugeCounter = null;
let foldEntries = [];
let hingeNode = null;
let hingeBaseRotZ = 0;
let activeRoomId = null;
let originalMaterials = new WeakMap();
let hoverMatCache = new WeakMap();
let pinMatCache = new WeakMap();
let state = { added: false, cabinOpen: false, showSizes: false, spinCentrifuge: false, laddersClosed: false };
let modelCenter = new THREE.Vector3();
let modelSize = new THREE.Vector3(7, 8, 7);
let modelBox = new THREE.Box3();
let hoveredMesh = null;
let selectedMesh = null;
let modelLoaded = false;
let flyAnim = null;
let lastFrameTime = 0;

const matOurs = new THREE.MeshStandardMaterial({ color: 0xff9f1c, emissive: 0x6b3b00, emissiveIntensity: 0.45, roughness: 0.45, metalness: 0.1 });
const matNamed = new THREE.MeshStandardMaterial({ color: 0x56b4e9, emissive: 0x0b3550, emissiveIntensity: 0.32, roughness: 0.5, metalness: 0.1 });
const matDim = new THREE.MeshStandardMaterial({ color: 0x596274, roughness: 0.85, metalness: 0.1, transparent: true, opacity: 0.42 });

const trackedEvents = new Set();
function trackEvent(name, title) {
  if (trackedEvents.has(name)) return;
  trackedEvents.add(name);
  if (window.goatcounter && typeof window.goatcounter.count === "function") {
    window.goatcounter.count({ path: name, title: title || name, event: true });
  }
}

function t(key) {
  return (UI[currentLang] && UI[currentLang][key]) || UI.en[key] || key;
}

function loc(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[currentLang] || obj.en || "";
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

function formatMB(mb) {
  const comma = currentLang === "de" || currentLang === "es" || currentLang === "ru";
  return comma ? Number(mb).toFixed(1).replace(".", ",") : Number(mb).toFixed(1);
}

function formatFilmCta(m) {
  const prefix = t("cta_film_prefix");
  if (!m || !m.filmTimeLabel) return prefix;
  if (currentLang === "ja" || currentLang === "zh") return `${prefix}（${m.filmTimeLabel}）`;
  if (currentLang === "ko") return `${prefix} (${m.filmTimeLabel})`;
  return `${prefix}, ${m.filmTimeLabel}`;
}

function fitDistance(cam, size) {
  const v = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
  const wide = (Math.hypot(size.x, size.z) / 2) * 0.8;
  return Math.max(size.y / 2 / v, wide / (v * cam.aspect)) * 1.08 + wide * 0.8;
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cur += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cur);
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = []; cur = "";
    } else cur += ch;
  }
  if (cur.length > 0 || row.length > 0) { row.push(cur); rows.push(row); }
  if (!rows.length) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((r) => {
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = (r[idx] || "").trim(); });
    return obj;
  });
}

let ntrsOnline = true;
function resolveSourceHref(url) {
  if (!url) return "#";
  if (!ntrsOnline && url.includes("ntrs.nasa.gov")) {
    return `https://web.archive.org/web/${url}`;
  }
  return url;
}

function syncNtrsLinks() {
  document.querySelectorAll("a.src-link[data-orig-href]").forEach((a) => {
    const orig = a.dataset.origHref;
    a.href = resolveSourceHref(orig);
    if (!ntrsOnline && orig.includes("ntrs.nasa.gov")) {
      a.title = `${orig} (opened via Web Archive while NASA NTRS is down)`;
    } else if (a.dataset.origTitle) {
      a.title = a.dataset.origTitle;
    } else {
      a.removeAttribute("title");
    }
  });
}

async function checkNtrsHealth() {
  const probe = async (url, mode) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2600);
    try {
      const res = await fetch(url, { mode, cache: "no-store", signal: ctrl.signal });
      clearTimeout(timer);
      return mode === "cors" ? res.ok : true;
    } catch (_) {
      clearTimeout(timer);
      return false;
    }
  };
  const ok = (await probe("https://ntrs.nasa.gov/api/citations/20210026439", "cors"))
    || (await probe("https://ntrs.nasa.gov/favicon.ico", "no-cors"));
  ntrsOnline = ok;
  syncNtrsLinks();
}

function renderSourceLinks(container, text) {
  container.textContent = "";
  if (!text) return;
  const re = /((?:NASA\s+)?NTRS\s+(\d{8,})|ESA,\s*CDF\s+study\s+report[^;]*|U\.S\.\s*Army,\s*Project\s+Horizon,\s*1959[^;]*|https?:\/\/[^\s;,)]+)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) container.appendChild(document.createTextNode(text.slice(last, m.index)));
    const a = document.createElement("a");
    a.className = "src-link";
    a.target = "_blank";
    a.rel = "noopener";
    if (m[2]) {
      const ntrsUrl = `https://ntrs.nasa.gov/citations/${m[2]}`;
      a.dataset.origHref = ntrsUrl;
      a.href = resolveSourceHref(ntrsUrl);
      if (!ntrsOnline) a.title = `${ntrsUrl} (opened via Web Archive while NASA NTRS is down)`;
      a.textContent = m[1];
    } else if (m[1].startsWith("U.S.") || m[1].startsWith("ESA,")) {
      const orig = (activeModel && activeModel.primarySourceUrl) || HORIZON_PDF_URL;
      a.dataset.origHref = orig;
      a.href = resolveSourceHref(orig);
      a.textContent = m[1];
    } else {
      a.dataset.origHref = m[1];
      a.href = resolveSourceHref(m[1]);
      a.textContent = m[1].replace(/^https?:\/\//, "");
    }
    container.appendChild(a);
    last = re.lastIndex;
  }
  if (last < text.length) container.appendChild(document.createTextNode(text.slice(last)));
}

function updateLoadBtnLabel() {
  const btn = document.getElementById("load-btn");
  if (!btn || btn.disabled || !activeModel) return;
  if (!activeModel.ready) {
    btn.textContent = t("missing_model");
    return;
  }
  if (activeModel.sizeMB) {
    const unit = currentLang === "ru" ? "МБ" : "MB";
    btn.textContent = `${t("load_btn")} (${formatMB(activeModel.sizeMB)} ${unit})`;
  } else {
    btn.textContent = t("load_btn");
  }
}

function updateReconMeter() {
  const meter = document.getElementById("recon-meter");
  if (!meter) return;
  const c = partClassCounts;
  const total = c.document + c.named + c.finish + c.ours;
  if (!total) {
    meter.classList.remove("visible");
    return;
  }
  const setW = (id, count) => {
    const el = document.getElementById(id);
    if (el) el.style.width = `${((count / total) * 100).toFixed(2)}%`;
  };
  setW("seg-doc", c.document);
  setW("seg-named", c.named);
  setW("seg-finish", c.finish);
  setW("seg-ours", c.ours);

  const exact = [
    ((c.document + c.named) / total) * 100,
    (c.finish / total) * 100,
    (c.ours / total) * 100
  ];
  const floors = exact.map((v) => Math.floor(v));
  const rem = 100 - floors.reduce((a, b) => a + b, 0);
  const order = exact.map((v, i) => ({ i, frac: v - floors[i] })).sort((a, b) => b.frac - a.frac);
  for (let k = 0; k < rem; k++) floors[order[k].i] += 1;
  const [docPct, finPct, oursPct] = floors;

  const pctEl = document.getElementById("meter-pct");
  const subEl = document.getElementById("meter-sub");
  if (pctEl) pctEl.textContent = `${oursPct}% ${t("meter_rec_short")}`;
  if (subEl) subEl.textContent = `${docPct}% ${t("meter_doc_short")} · ${finPct}% ${t("meter_fin_short")} · ${oursPct}% ${t("meter_rec_short")}`;
  meter.title = `${t("meter_tip")} (${c.document + c.named} + ${c.finish} + ${c.ours} = ${total})`;

  // Sync dynamic legend counts
  const setTxt = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  setTxt("leg-ours", `${t("leg_ours_lbl")} (${c.ours})`);
  setTxt("leg-named", `${t("leg_named_lbl")} (${c.named})`);
  setTxt("leg-finish", `${t("leg_finish_lbl")} (${c.finish})`);
  setTxt("leg-doc", `${t("leg_doc_lbl")} (${c.document})`);

  if (modelLoaded) meter.classList.add("visible");
}

function disposeScene() {
  if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  if (resizeHandler) { window.removeEventListener("resize", resizeHandler); resizeHandler = null; }
  if (controls) { controls.dispose(); controls = null; }
  if (scene) {
    scene.traverse((obj) => {
      if (obj.isMesh) {
        if (obj.geometry) obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mt of mats) {
          if (mt && mt !== matOurs && mt !== matNamed && mt !== matDim && typeof mt.dispose === "function") {
            mt.dispose();
          }
        }
      }
    });
    scene = null;
  }
  if (renderer) { renderer.dispose(); renderer = null; }
  const host = document.getElementById("canvas-host");
  if (host) host.innerHTML = "";
  const sz = document.getElementById("size-labels");
  if (sz) sz.innerHTML = "";
  modelRoot = null;
  cabinLight = null;
  sizeOverlayGroup = null;
  sizeAnchorPoints = [];
  allMeshes = [];
  cabinRemovableMeshes = [];
  cabinSectionMeshes = [];
  bakedScaleMeshes = [];
  centrifugeRotor = null;
  centrifugeCounter = null;
  foldEntries = [];
  hingeNode = null;
  hingeBaseRotZ = 0;
  activeRoomId = null;
  originalMaterials = new WeakMap();
  hoverMatCache = new WeakMap();
  pinMatCache = new WeakMap();
  hoveredMesh = null;
  selectedMesh = null;
  activeTourStop = null;
  modelLoaded = false;
  flyAnim = null;
  state = { added: false, cabinOpen: false, showSizes: false, spinCentrifuge: false, laddersClosed: false };
}

function renderTabs() {
  const host = document.getElementById("model-tabs");
  if (!host) return;
  if (filmModels.length < 2) {
    host.hidden = true;
    return;
  }
  host.hidden = false;
  host.innerHTML = "";
  for (const m of filmModels) {
    const btn = document.createElement("button");
    btn.className = "model-tab";
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(activeModel && activeModel.id === m.id));
    const pip = document.createElement("span");
    pip.className = `nature-pip ${m.nature}`;
    pip.setAttribute("aria-hidden", "true");
    btn.append(pip, document.createTextNode(loc(m.tabLabel)));
    btn.addEventListener("click", () => {
      if (activeModel && activeModel.id === m.id) return;
      history.replaceState(null, "", m.hash);
      selectModel(m);
    });
    host.appendChild(btn);
  }
}

function renderModelCopy() {
  if (!activeModel) return;
  const m = activeModel;
  document.getElementById("model-eyebrow").textContent = loc(m.eyebrow);
  document.getElementById("model-title").textContent = loc(m.title);
  document.getElementById("model-subtitle").textContent = loc(m.subtitle);

  const nBadge = document.getElementById("model-nature-badge");
  const nPip = document.getElementById("model-nature-pip");
  const nTxt = document.getElementById("model-nature-text");
  nBadge.className = `nature-badge ${m.nature}`;
  nPip.className = `nature-pip ${m.nature}`;
  nTxt.textContent = t(`nat_${m.nature}`);
  document.getElementById("model-type-badge").textContent = t(`cat_${m.category}`);

  // Linked module 1-click jump bar (e.g. 102 m ship <-> standing Mars House)
  const jumpBar = document.getElementById("linked-jump-bar");
  const jumpBtn = document.getElementById("linked-jump-btn");
  const linkedTarget = m.linkedModule && filmModels.find((x) => x.id === m.linkedModule.targetId);
  if (linkedTarget) {
    jumpBar.hidden = false;
    jumpBtn.textContent = loc(m.linkedModule.label);
  } else {
    jumpBar.hidden = true;
  }

  // YouTube CTA with per-model timecode (hidden if film is not published yet)
  const ytBtn = document.getElementById("btn-watch-film");
  if (currentFilm && currentFilm.youtubeUrl) {
    ytBtn.style.display = "flex";
    ytBtn.href = `${currentFilm.youtubeUrl}${m.filmTimeSec ? `&t=${m.filmTimeSec}s` : ""}`;
    document.getElementById("watch-film-label").textContent = formatFilmCta(m);
  } else {
    ytBtn.style.display = "none";
  }

  // Interior / Canopy toggle visibility & label
  const cabBtn = document.getElementById("btn-cabin");
  const cabSpan = cabBtn && cabBtn.querySelector("[data-i18n]");
  if (cabBtn) {
    cabBtn.style.display = (m.hasInteriorToggle || m.hinge) ? "flex" : "none";
    if (cabSpan) cabSpan.textContent = m.hinge ? t("toggle_canopy") : t("toggle_cabin");
  }

  // Room switcher row (for multi-room base modules like Project Horizon base.glb)
  renderRoomButtons();

  // Spin centrifuge / fold suitport ladders buttons
  const spinBtn = document.getElementById("btn-spin");
  if (spinBtn) spinBtn.hidden = !m.hasCentrifuge;
  const ladBtn = document.getElementById("btn-ladders");
  if (ladBtn) ladBtn.hidden = !m.hasFoldLadders;

  document.getElementById("added-note-text").textContent = loc(m.addedNote);
  document.getElementById("model-notes").textContent = loc(m.notes);
  document.getElementById("mesh-note").textContent = t("mesh_note_fmt").replace("{mb}", formatMB(m.sizeMB || 8));

  // Facts grid
  const fg = document.getElementById("facts-grid");
  fg.innerHTML = "";
  for (const f of m.facts || []) {
    const card = document.createElement("div");
    card.className = "fact-card";
    const num = document.createElement("div");
    num.className = "fact-num";
    num.textContent = loc(f.num);
    const p = document.createElement("p");
    p.className = "fact-text";
    p.textContent = loc(f.text);
    card.append(num, p);
    fg.appendChild(card);
  }

  document.getElementById("btn-passport").href = m.passportUrl || m.primarySourceUrl || "#";
  const sizesDetails = document.getElementById("sizes-details");
  if (sizesDetails) sizesDetails.style.display = m.sizesCsv ? "block" : "none";
  document.getElementById("sizes-summary").textContent = loc(m.sizesSummary);
  document.getElementById("sizes-footnote").textContent = loc(m.sizesFootnote);

  const fl = document.getElementById("file-links");
  fl.innerHTML = "";
  const links = [
    ["PASSPORT.md", m.passportUrl],
    ["sizes.csv", m.sizesCsvUrl],
    ["parts.csv", m.partsCsvUrl],
    ["SOURCES.csv", currentFilm && currentFilm.sourcesCsvUrl],
    [currentFilm && currentFilm.calcScriptName, currentFilm && currentFilm.calcScriptUrl]
  ];
  for (const [label, href] of links) {
    if (!label || !href) continue;
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = label;
    fl.appendChild(a);
  }

  updateLoadBtnLabel();
  updateReconMeter();
  updateTourLabels();
  updateSizeLabelTexts();
  refreshInspector();
}

async function selectModel(model) {
  disposeScene();
  activeModel = model;
  activeRoomId = (model.rooms && model.rooms.length) ? model.rooms[0].id : null;
  partsMap = new Map();
  partClassCounts = { ...(model.partCounts || { document: 0, named: 0, finish: 0, ours: 0 }) };
  tourStops = [];

  // Reset UI controls to poster state
  const posterLayer = document.getElementById("poster-layer");
  const posterImg = document.getElementById("poster-img");
  const posterFallback = document.getElementById("poster-fallback");
  const loadBtn = document.getElementById("load-btn");
  const progWrap = document.getElementById("progress-wrap");
  const progFill = document.getElementById("progress-fill");

  posterLayer.style.display = "flex";
  posterImg.style.display = "block";
  posterFallback.style.display = "none";
  posterImg.src = model.preview.replace(/^\.\//, "../");
  progWrap.classList.remove("visible");
  progFill.style.width = "0%";
  loadBtn.disabled = !model.ready;

  ["btn-added", "btn-cabin", "btn-sizes", "btn-spin", "btn-ladders"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.disabled = true; el.setAttribute("aria-pressed", "false"); }
  });
  document.querySelectorAll(".cam-btn").forEach((b) => { b.disabled = true; });
  document.getElementById("added-caption").classList.remove("visible");
  document.getElementById("recon-meter").classList.remove("visible");
  document.getElementById("recon-meter").setAttribute("aria-pressed", "false");
  document.getElementById("stage-hint").style.display = "none";
  document.getElementById("stage-hud").style.display = "none";
  document.getElementById("tour-row").style.display = "none";
  document.getElementById("sizes-tbody").innerHTML = "";

  renderTabs();
  renderModelCopy();

  // Fetch per-model parts.csv, sizes.csv, tour.json in parallel
  if (model.partsCsv) {
    fetch(model.partsCsv).then((r) => r.ok ? r.text() : null).then((txt) => {
      if (!txt || activeModel !== model) return;
      const rows = parseCSV(txt);
      const counts = { document: 0, named: 0, finish: 0, ours: 0 };
      for (const r of rows) {
        if (!r.object) continue;
        const key = r.object.toLowerCase();
        partsMap.set(key, r);
        const st = (r.state || "").toLowerCase();
        if (st === "cover" || st === "cut" || st === "ground") continue;
        if (key.endsWith("_front") || key.endsWith("_cover") || key.endsWith("_cut") || key === "rk_cab_section" || key === "figure_1_80_m" || key === "figure_suit") continue;
        const cls = (r.class || "").toLowerCase();
        if (cls in counts) counts[cls] += 1;
      }
      if (counts.document + counts.named + counts.finish + counts.ours > 0) {
        partClassCounts = counts;
        updateReconMeter();
      }
    }).catch(() => {});
  }

  if (model.sizesCsv) {
    fetch(model.sizesCsv).then((r) => r.ok ? r.text() : null).then((txt) => {
      if (!txt || activeModel !== model) return;
      const rows = parseCSV(txt);
      const tbody = document.getElementById("sizes-tbody");
      tbody.innerHTML = "";
      for (const r of rows) {
        const tr = document.createElement("tr");
        const isMeasured = (r["how we know"] || "").toLowerCase().includes("measured");
        const docCol = r["NASA, m"] || r["ESA, m"] || r["source, m"] || "";
        const docVal = docCol ? `${docCol}${isMeasured ? "*" : ""}` : "";
        const cells = [r["size"], docVal, r["our model, m"], r["difference, %"] ? `${r["difference, %"]}%` : ""];
        for (const c of cells) {
          const td = document.createElement("td");
          td.textContent = c || "";
          tr.appendChild(td);
        }
        const whereTd = document.createElement("td");
        if (r["where"]) {
          const a = document.createElement("a");
          a.className = "src-link";
          const orig = model.primarySourceUrl || "#";
          a.dataset.origHref = orig;
          a.dataset.origTitle = model.primarySourceLabel || "";
          a.href = resolveSourceHref(orig);
          a.target = "_blank";
          a.rel = "noopener";
          a.title = !ntrsOnline && orig.includes("ntrs.nasa.gov")
            ? `${orig} (opened via Web Archive while NASA NTRS is down)`
            : (model.primarySourceLabel || "");
          a.textContent = r["where"];
          whereTd.appendChild(a);
        }
        tr.appendChild(whereTd);
        tbody.appendChild(tr);
      }
    }).catch(() => {});
  }

  if (model.tourJson) {
    fetch(model.tourJson).then((r) => r.ok ? r.json() : null).then((data) => {
      if (!data || activeModel !== model) return;
      if (Array.isArray(data.stops) && data.stops.length) {
        tourStops = data.stops;
        renderTourButtons();
      }
    }).catch(() => {});
  }
}

function cleanNodeName(name) {
  return (name || "").replace(/\.\d{3}$/, "").toLowerCase();
}

function getMeshInfo(mesh) {
  let cur = mesh;
  while (cur) {
    const key = cleanNodeName(cur.name);
    const csv = partsMap.get(key);
    const extraClass = cur.userData && cur.userData.class;
    if (csv || extraClass) {
      return {
        key,
        name: (csv && csv.part) || cur.name,
        cls: extraClass || (csv && csv.class) || "document",
        source: (csv && csv.source) || "",
        note: (csv && csv.note) || ""
      };
    }
    cur = cur.parent;
  }
  return { key: cleanNodeName(mesh.name), name: mesh.name || "Part", cls: "document", source: "", note: "" };
}

function isCabinCoverMesh(mesh) {
  let cur = mesh;
  while (cur) {
    const n = cleanNodeName(cur.name);
    if (cur.userData && (cur.userData.cabin_wall || cur.userData.cabin_front || cur.userData.removable_wall || cur.userData.role === "cabin_wall")) return true;
    if (/(cabin_wall|cabin_front|cab_wall|wall_front|cutaway|removable|_shell_cut|_front$)/.test(n)) return true;
    cur = cur.parent;
  }
  return false;
}

function isFallbackCabinShell(mesh) {
  const n = cleanNodeName(mesh.name);
  const p = mesh.parent ? cleanNodeName(mesh.parent.name) : "";
  return /(rk_cab_shell|rk_cab_blanket|rk_cab_liner|rk_cab_bolts|rk_cab_fasteners|rk_cab_rings|rk_hatch_|rk_win_)/.test(`${n} ${p}`);
}

function isCabinSectionMesh(mesh) {
  let cur = mesh;
  while (cur) {
    const n = cleanNodeName(cur.name);
    if (cur.userData && cur.userData.role === "section") return true;
    if (n === "rk_cab_section") return true;
    cur = cur.parent;
  }
  return false;
}

function isBakedScaleMesh(mesh) {
  let cur = mesh;
  while (cur) {
    const n = cleanNodeName(cur.name);
    if (cur.userData && (cur.userData.scale_ref || cur.userData.role === "scale")) return true;
    if (/(scale_human|human_scale|astronaut_scale|ruler_4|scale_bar|dim_45|size_ref|figure_1_80|figure_suit)/.test(n)) return true;
    cur = cur.parent;
  }
  return false;
}

function isGroundMesh(mesh) {
  let cur = mesh;
  while (cur) {
    if (cur.userData && cur.userData.state === "ground") return true;
    cur = cur.parent;
  }
  return false;
}

function getDimLabel(kind) {
  const dl = activeModel && activeModel.dimLabels;
  if (dl) {
    const pack = dl[currentLang] || dl.en;
    if (pack && pack[kind]) return pack[kind];
  }
  return "";
}

function buildSizeOverlay() {
  if (sizeOverlayGroup && scene) scene.remove(sizeOverlayGroup);
  sizeOverlayGroup = new THREE.Group();
  sizeOverlayGroup.visible = state.showSizes;
  sizeAnchorPoints = [];

  const goldMat = new THREE.LineBasicMaterial({ color: 0xe6b35a });
  const min = modelBox.min;
  const max = modelBox.max;
  const cx = modelCenter.x;
  const cz = modelCenter.z;
  const addLine = (a, b, mat) => {
    const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
    sizeOverlayGroup.add(new THREE.Line(geo, mat));
  };

  const sideX = max.x + Math.max(0.8, modelSize.x * 0.1);
  addLine(new THREE.Vector3(sideX, min.y, cz), new THREE.Vector3(sideX, max.y, cz), goldMat);
  sizeAnchorPoints.push({ kind: "height", fallback: `${modelSize.y.toFixed(1)} m`, pos: new THREE.Vector3(sideX + 0.15, (min.y + max.y) * 0.5, cz) });

  const baseZ = max.z + Math.max(0.7, modelSize.z * 0.1);
  addLine(new THREE.Vector3(min.x, min.y + 0.08, baseZ), new THREE.Vector3(max.x, min.y + 0.08, baseZ), goldMat);
  sizeAnchorPoints.push({ kind: "width", fallback: `${modelSize.x.toFixed(1)} m`, pos: new THREE.Vector3(cx, min.y + 0.25, baseZ + 0.15) });

  scene.add(sizeOverlayGroup);
  const host = document.getElementById("size-labels");
  host.innerHTML = "";
  for (const pt of sizeAnchorPoints) {
    const el = document.createElement("div");
    el.className = "dim-badge";
    el.textContent = getDimLabel(pt.kind) || pt.fallback;
    el.style.display = state.showSizes ? "block" : "none";
    host.appendChild(el);
    pt.el = el;
  }
}

function updateSizeLabelTexts() {
  for (const pt of sizeAnchorPoints) {
    if (pt.el) pt.el.textContent = getDimLabel(pt.kind) || pt.fallback;
  }
}

function projectSizeLabels() {
  if (!camera || !renderer || !sizeAnchorPoints.length) return;
  const w = renderer.domElement.clientWidth;
  const h = renderer.domElement.clientHeight;
  const v = new THREE.Vector3();
  for (const pt of sizeAnchorPoints) {
    if (!pt.el) continue;
    if (!state.showSizes) { pt.el.style.display = "none"; continue; }
    v.copy(pt.pos).project(camera);
    if (v.z > 1) { pt.el.style.display = "none"; continue; }
    pt.el.style.display = "block";
    pt.el.style.left = `${(v.x * 0.5 + 0.5) * w}px`;
    pt.el.style.top = `${(-v.y * 0.5 + 0.5) * h}px`;
  }
}

function getHighlightMaterial(baseMat, strong) {
  if (!baseMat) return baseMat;
  const cache = strong ? pinMatCache : hoverMatCache;
  if (Array.isArray(baseMat)) return baseMat.map((m) => getHighlightMaterial(m, strong));
  let cached = cache.get(baseMat);
  if (!cached) {
    cached = baseMat.clone();
    if ("emissive" in cached && cached.emissive) {
      cached.emissive = new THREE.Color(0xe6b35a);
      cached.emissiveIntensity = strong ? 0.52 : 0.34;
    }
    cache.set(baseMat, cached);
  }
  return cached;
}

function meshMatchesTour(mesh, stop) {
  if (!stop || !stop.matchPrefixes || !stop.matchPrefixes.length) return false;
  let cur = mesh;
  while (cur) {
    const n = cleanNodeName(cur.name);
    for (const p of stop.matchPrefixes) if (n.startsWith(p.toLowerCase())) return true;
    cur = cur.parent;
  }
  return false;
}

function renderRoomButtons() {
  const row = document.getElementById("room-row");
  const host = document.getElementById("room-buttons");
  if (!row || !host) return;
  const rooms = activeModel && activeModel.rooms;
  if (!rooms || !rooms.length) {
    row.style.display = "none";
    return;
  }
  host.innerHTML = "";
  for (const rm of rooms) {
    const btn = document.createElement("button");
    btn.className = "cam-btn";
    btn.type = "button";
    btn.disabled = !modelLoaded;
    btn.setAttribute("aria-pressed", String(state.cabinOpen && activeRoomId === rm.id));
    btn.textContent = loc(rm.label);
    btn.addEventListener("click", () => {
      if (!modelLoaded) return;
      activeRoomId = rm.id;
      if (!state.cabinOpen) {
        state.cabinOpen = true;
        document.getElementById("btn-cabin").setAttribute("aria-pressed", "true");
      }
      renderRoomButtons();
      applyVisualStates();
    });
    host.appendChild(btn);
  }
  row.style.display = "flex";
}

function meshMatchesAnyPrefix(mesh, prefixes) {
  if (!prefixes || !prefixes.length) return false;
  let cur = mesh;
  while (cur) {
    const n = cleanNodeName(cur.name);
    for (const p of prefixes) if (n.startsWith(p.toLowerCase())) return true;
    cur = cur.parent;
  }
  return false;
}

function applyVisualStates() {
  const cut = activeModel && activeModel.cutaway;
  for (const m of allMeshes) {
    if (bakedScaleMeshes.includes(m)) {
      m.visible = activeModel && activeModel.alwaysShowScale ? true : state.showSizes;
      continue;
    }
    if (isGroundMesh(m)) {
      m.visible = true;
      continue;
    }
    if (cut) {
      const isOut = meshMatchesAnyPrefix(m, cut.outside);
      const isCutShell = meshMatchesAnyPrefix(m, cut.cutShell);
      const isRoomAny = meshMatchesAnyPrefix(m, cut.roomPrefix ? [cut.roomPrefix] : []);
      if (isOut) {
        m.visible = !state.cabinOpen;
      } else if (isCutShell) {
        m.visible = state.cabinOpen;
      } else if (isRoomAny) {
        const wanted = activeRoomId ? `${cut.roomPrefix}${activeRoomId}` : cut.roomPrefix;
        m.visible = state.cabinOpen && meshMatchesAnyPrefix(m, [wanted]);
      } else {
        m.visible = true;
      }
    } else if (cabinSectionMeshes.includes(m)) {
      m.visible = state.cabinOpen;
    } else {
      m.visible = !(state.cabinOpen && cabinRemovableMeshes.includes(m));
    }

    const orig = originalMaterials.get(m);
    let baseMat = orig;
    if (state.added) {
      const info = getMeshInfo(m);
      if (info.cls === "ours") baseMat = matOurs;
      else if (info.cls === "named") baseMat = matNamed;
      else baseMat = matDim;
    }

    const isPinned = selectedMesh === m;
    const isHovered = hoveredMesh === m;
    const isTourHit = activeTourStop && meshMatchesTour(m, activeTourStop);
    if (isPinned || isTourHit) m.material = getHighlightMaterial(baseMat, true);
    else if (isHovered) m.material = getHighlightMaterial(baseMat, false);
    else if (baseMat) m.material = baseMat;
  }
  if (hingeNode && activeModel && activeModel.hinge) {
    const deg = state.cabinOpen ? (activeModel.hinge.deg || 70) : 0;
    hingeNode.rotation.z = hingeBaseRotZ + THREE.MathUtils.degToRad(deg);
  }
  if (foldEntries.length) {
    const axisX = new THREE.Vector3(1, 0, 0);
    for (const fe of foldEntries) {
      if (fe.hideWhenClosed) {
        fe.obj.visible = !state.laddersClosed;
      } else {
        const rad = state.laddersClosed ? THREE.MathUtils.degToRad(fe.deg) : 0;
        const qDelta = new THREE.Quaternion().setFromAxisAngle(axisX, rad);
        fe.obj.quaternion.copy(fe.baseQuat).multiply(qDelta);
      }
    }
  }
  if (cabinLight) cabinLight.intensity = state.cabinOpen ? 1.2 : 0;
  if (sizeOverlayGroup) sizeOverlayGroup.visible = state.showSizes;
  projectSizeLabels();
}

function flyTo(pos, target, durationMs = 700) {
  if (!camera || !controls) return;
  if (durationMs <= 0) {
    flyAnim = null;
    camera.position.copy(pos);
    controls.target.copy(target);
    controls.update();
    return;
  }
  flyAnim = {
    startPos: camera.position.clone(),
    endPos: pos.clone(),
    startTarget: controls.target.clone(),
    endTarget: target.clone(),
    startTime: performance.now(),
    duration: durationMs
  };
}

function setCameraView(preset, instant = false) {
  if (!camera || !controls) return;
  const presets = activeModel && activeModel.cameraPresets;
  if (presets && presets[preset]) {
    const p = presets[preset];
    flyTo(new THREE.Vector3(...p.pos), new THREE.Vector3(...p.target), instant ? 0 : 700);
    return;
  }
  const maxDim = Math.max(modelSize.x, modelSize.y, modelSize.z);
  const dist = maxDim * 1.38;
  const c = modelCenter;
  let pos, tgt;
  if (preset === "whole") {
    const far = Math.max(dist, fitDistance(camera, modelSize));
    pos = new THREE.Vector3(c.x + far * 0.72, c.y + far * 0.16, c.z + far * 0.67);
    tgt = c.clone();
  } else if (preset === "cabin") {
    pos = new THREE.Vector3(c.x, c.y + modelSize.y * 0.15, c.z + maxDim * 0.65);
    tgt = c.clone();
  } else if (preset === "engines") {
    pos = new THREE.Vector3(c.x + maxDim * 0.55, modelBox.min.y + modelSize.y * 0.25, c.z + maxDim * 0.55);
    tgt = new THREE.Vector3(c.x, modelBox.min.y + modelSize.y * 0.35, c.z);
  } else if (preset === "top") {
    pos = new THREE.Vector3(c.x + 0.2, modelBox.max.y + dist * 0.95, c.z + 0.6);
    tgt = c.clone();
  } else return;
  flyTo(pos, tgt, instant ? 0 : 700);
}

function renderTourButtons() {
  const row = document.getElementById("tour-row");
  const host = document.getElementById("tour-buttons");
  if (!row || !host || !tourStops.length) return;
  host.innerHTML = "";
  for (const stop of tourStops) {
    const btn = document.createElement("button");
    btn.className = "tour-btn";
    btn.type = "button";
    btn.dataset.stopId = stop.id;
    btn.setAttribute("aria-pressed", String(activeTourStop && activeTourStop.id === stop.id));
    btn.disabled = !modelLoaded;
    const dot = document.createElement("span");
    dot.className = "pin-dot";
    const lbl = document.createElement("span");
    lbl.className = "tour-btn-text";
    lbl.textContent = loc(stop.label);
    btn.append(dot, lbl);
    btn.addEventListener("click", () => activateTourStop(stop));
    host.appendChild(btn);
  }
  row.style.display = "flex";
}

function updateTourLabels() {
  document.querySelectorAll(".tour-btn").forEach((btn) => {
    const stop = tourStops.find((s) => s.id === btn.dataset.stopId);
    const lbl = btn.querySelector(".tour-btn-text");
    if (stop && lbl) lbl.textContent = loc(stop.label);
  });
}

function syncTourButtonsUI() {
  document.querySelectorAll(".tour-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(Boolean(activeTourStop && activeTourStop.id === btn.dataset.stopId)));
  });
}

function activateTourStop(stop) {
  if (!modelLoaded || !activeModel) return;
  trackEvent(`ev-tour-${activeModel.id}`, `${activeModel.id}: Guided key part`);
  selectedMesh = null;
  hoveredMesh = null;
  if (activeTourStop && activeTourStop.id === stop.id) {
    activeTourStop = null;
    syncTourButtonsUI();
    applyVisualStates();
    refreshInspector();
    return;
  }
  activeTourStop = stop;
  syncTourButtonsUI();
  if (typeof stop.openCabin === "boolean" && state.cabinOpen !== stop.openCabin) {
    state.cabinOpen = stop.openCabin;
    document.getElementById("btn-cabin").setAttribute("aria-pressed", String(state.cabinOpen));
  }
  if (Array.isArray(stop.camera) && Array.isArray(stop.target)) {
    flyTo(new THREE.Vector3(...stop.camera), new THREE.Vector3(...stop.target), 750);
  }
  applyVisualStates();
  refreshInspector();
}

function clearSelection() {
  selectedMesh = null;
  activeTourStop = null;
  syncTourButtonsUI();
  applyVisualStates();
  refreshInspector();
}

function refreshInspector() {
  const targets = [
    { box: "stage-hud", name: "hud-name", cls: "hud-class", desc: "hud-desc", meta: "hud-meta", clr: "hud-clear", isHud: true },
    { box: "inspector-box", name: "insp-name", cls: "insp-class", desc: "insp-desc", meta: "insp-meta", clr: "insp-clear", isHud: false }
  ];
  const meshToShow = selectedMesh || hoveredMesh;
  for (const ids of targets) {
    const box = document.getElementById(ids.box);
    if (!box) continue;
    const nameEl = document.getElementById(ids.name);
    const clsEl = document.getElementById(ids.cls);
    const descEl = document.getElementById(ids.desc);
    const metaEl = document.getElementById(ids.meta);
    const clrEl = document.getElementById(ids.clr);
    if (meshToShow) {
      const info = getMeshInfo(meshToShow);
      nameEl.textContent = info.name;
      clsEl.textContent = t(`cls_${info.cls}`);
      clsEl.className = `class-tag class-${info.cls}`;
      descEl.textContent = info.note || "";
      renderSourceLinks(metaEl, info.source || "");
      const pinned = Boolean(selectedMesh);
      clrEl.classList.toggle("visible", pinned);
      box.classList.add("active");
      if (ids.isHud) box.classList.toggle("pinned", pinned);
    } else if (activeTourStop) {
      nameEl.textContent = loc(activeTourStop.title);
      clsEl.textContent = t("cls_tour");
      clsEl.className = "class-tag class-tour";
      descEl.textContent = loc(activeTourStop.desc);
      renderSourceLinks(metaEl, activeTourStop.source || "");
      clrEl.classList.add("visible");
      box.classList.add("active");
      if (ids.isHud) box.classList.add("pinned");
    } else {
      clrEl.classList.remove("visible");
      box.classList.remove("active");
      if (ids.isHud) box.classList.remove("pinned");
    }
  }
}

function loadActiveModel3D() {
  if (!activeModel || !activeModel.ready) return;
  const m = activeModel;
  const loadBtn = document.getElementById("load-btn");
  const progWrap = document.getElementById("progress-wrap");
  const progFill = document.getElementById("progress-fill");
  const progLabel = document.getElementById("progress-label");

  loadBtn.disabled = true;
  progWrap.classList.add("visible");
  progLabel.textContent = t("loading");

  const host = document.getElementById("canvas-host");
  const w = host.clientWidth || 800;
  const h = host.clientHeight || 500;

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.localClippingEnabled = true;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.innerHTML = "";
  host.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.52;

  const keyLight = new THREE.DirectionalLight(0xffebd0, 3.1);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.025;
  scene.add(keyLight);
  scene.add(keyLight.target);
  scene.add(new THREE.DirectionalLight(0x98bce6, 0.95).translateX(-12).translateY(9).translateZ(-11));
  scene.add(new THREE.HemisphereLight(0xaec4e3, 0x6b3e26, 0.42));

  cabinLight = new THREE.PointLight(0xffe8c8, 0, 5, 1.5);
  scene.add(cabinLight);

  camera = new THREE.PerspectiveCamera(42, w / h, 0.05, 600);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;

  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/");
  loader.setDRACOLoader(draco);
  loader.setMeshoptDecoder(MeshoptDecoder);

  loader.load(
    m.glb,
    (gltf) => {
      if (activeModel !== m) return;
      modelRoot = gltf.scene;
      scene.add(modelRoot);

      modelRoot.traverse((obj) => {
        const cn = cleanNodeName(obj.name);
        if (cn === "hab_centrifuge_rotor") centrifugeRotor = obj;
        if (cn === "hab_centrifuge_counterweight") centrifugeCounter = obj;
        if (m.hinge && cn === m.hinge.node.toLowerCase()) {
          hingeNode = obj;
          hingeBaseRotZ = obj.rotation.z;
        }
        if (obj.userData && typeof obj.userData.fold_deg === "number") {
          foldEntries.push({ obj, baseQuat: obj.quaternion.clone(), deg: obj.userData.fold_deg, hideWhenClosed: false });
        } else if (obj.userData && obj.userData.fold_with) {
          const hideFeet = cn.endsWith("_feet");
          foldEntries.push({ obj, baseQuat: obj.quaternion.clone(), deg: 0, foldWith: obj.userData.fold_with.toLowerCase(), hideWhenClosed: hideFeet });
        }
        if (obj.isMesh) {
          allMeshes.push(obj);
          originalMaterials.set(obj, obj.material);
          const isScale = isBakedScaleMesh(obj);
          if (isScale) bakedScaleMeshes.push(obj);
          if (isCabinSectionMesh(obj)) cabinSectionMeshes.push(obj);
          obj.castShadow = !isScale;
          obj.receiveShadow = !isScale;
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of mats) if (mat && "envMapIntensity" in mat) mat.envMapIntensity = 0.85;
        }
      });

      for (const fe of foldEntries) {
        if (fe.foldWith && !fe.hideWhenClosed) {
          const parentFold = foldEntries.find((p) => cleanNodeName(p.obj.name) === fe.foldWith);
          if (parentFold) fe.deg = parentFold.deg;
        }
      }

      const explicitCabin = allMeshes.filter((x) => isCabinCoverMesh(x));
      cabinRemovableMeshes = explicitCabin.length > 0 ? explicitCabin : allMeshes.filter((x) => isFallbackCabinShell(x));

      modelBox = new THREE.Box3();
      let hasGround = false;
      for (const x of allMeshes) {
        if (isGroundMesh(x)) { hasGround = true; continue; }
        if (!bakedScaleMeshes.includes(x)) modelBox.expandByObject(x);
      }
      if (modelBox.isEmpty()) modelBox.setFromObject(modelRoot);
      modelBox.getCenter(modelCenter);
      modelBox.getSize(modelSize);

      const maxDim = Math.max(modelSize.x, modelSize.y, modelSize.z);
      controls.minDistance = Math.max(0.8, maxDim * 0.05);
      controls.maxDistance = Math.max(42, maxDim * 3.2);
      cabinLight.position.set(modelCenter.x, modelCenter.y + modelSize.y * 0.25, modelCenter.z + 0.25);

      const sr = Math.max(9, maxDim * 1.1);
      keyLight.target.position.copy(modelCenter);
      keyLight.position.set(modelCenter.x + sr * 1.2, modelCenter.y + sr * 1.4, modelCenter.z + sr);
      keyLight.shadow.camera.left = -sr;
      keyLight.shadow.camera.right = sr;
      keyLight.shadow.camera.top = sr;
      keyLight.shadow.camera.bottom = -sr;
      keyLight.shadow.camera.near = Math.max(1, sr * 0.2);
      keyLight.shadow.camera.far = sr * 5;

      // Grounded shadow pad (FrontSide only; skip if model brings its own Martian ground patch)
      if (!hasGround) {
        const padGeo = new THREE.CircleGeometry(Math.max(7.2, maxDim * 0.85), 64);
        padGeo.rotateX(-Math.PI / 2);
        const shadowCatcher = new THREE.Mesh(padGeo, new THREE.ShadowMaterial({ opacity: 0.45, side: THREE.FrontSide }));
        shadowCatcher.position.set(modelCenter.x, modelBox.min.y + 0.001, modelCenter.z);
        shadowCatcher.receiveShadow = true;
        shadowCatcher.raycast = () => {};
        scene.add(shadowCatcher);
      }

      if (m.figureGlb) {
        loader.load(m.figureGlb, (g) => {
          if (activeModel !== m || !scene) return;
          const fig = g.scene;
          const at = m.figureAt || [1.45, 0, 5.0];
          fig.position.set(at[0], modelBox.min.y, at[2]);
          fig.rotation.y = Math.PI / 4;
          scene.add(fig);
        });
      }

      buildSizeOverlay();
      setCameraView("whole", true);
      applyVisualStates();

      modelLoaded = true;
      ["btn-added", "btn-cabin", "btn-sizes"].forEach((id) => { document.getElementById(id).disabled = false; });
      if (m.hasCentrifuge) document.getElementById("btn-spin").disabled = false;
      const ladBtnLoaded = document.getElementById("btn-ladders");
      if (ladBtnLoaded && m.hasFoldLadders && foldEntries.length) ladBtnLoaded.disabled = false;
      document.querySelectorAll(".cam-btn, .tour-btn").forEach((b) => { b.disabled = false; });
      renderRoomButtons();
      document.getElementById("stage-hint").style.display = "block";
      document.getElementById("stage-hud").style.display = "block";
      document.getElementById("poster-layer").style.display = "none";
      updateReconMeter();

      if (m.cabinGlb) {
        loader.load(m.cabinGlb, (g) => {
          if (activeModel !== m || !scene) return;
          const isPlain = (x) => { for (let c = x; c; c = c.parent) if (cleanNodeName(c.name).startsWith("in_")) return true; return false; };
          const plain = allMeshes.filter(isPlain);
          if (plain.includes(selectedMesh)) clearSelection();
          if (plain.includes(hoveredMesh)) hoveredMesh = null;
          allMeshes = allMeshes.filter((x) => !plain.includes(x));
          cabinRemovableMeshes = cabinRemovableMeshes.filter((x) => !plain.includes(x));
          plain.forEach((x) => { originalMaterials.delete(x); x.removeFromParent(); });
          scene.add(g.scene);
          g.scene.traverse((x) => {
            if (!x.isMesh) return;
            allMeshes.push(x);
            originalMaterials.set(x, x.material);
            if (isCabinCoverMesh(x)) cabinRemovableMeshes.push(x);
            x.castShadow = x.receiveShadow = true;
            for (const mat of Array.isArray(x.material) ? x.material : [x.material]) if (mat && "envMapIntensity" in mat) mat.envMapIntensity = 0.85;
          });
          applyVisualStates();
        });
      }

      controls.addEventListener("start", () => { flyAnim = null; });

      const raycaster = new THREE.Raycaster();
      const ptr = new THREE.Vector2();
      let downX = 0, downY = 0, isPointerDown = false, lastHover = 0;

      const pickMeshAt = (cx, cy) => {
        const rect = renderer.domElement.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        ptr.x = ((cx - rect.left) / rect.width) * 2 - 1;
        ptr.y = -((cy - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ptr, camera);
        const visible = allMeshes.filter((x) => x.visible && !bakedScaleMeshes.includes(x) && !isGroundMesh(x));
        const hits = raycaster.intersectObjects(visible, false);
        return hits.length ? hits[0].object : null;
      };

      renderer.domElement.addEventListener("pointerdown", (e) => {
        isPointerDown = true; downX = e.clientX; downY = e.clientY;
        const hint = document.getElementById("stage-hint");
        if (hint) hint.classList.add("hidden");
      });
      renderer.domElement.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || isPointerDown) return;
        const now = performance.now();
        if (now - lastHover < 45) return;
        lastHover = now;
        const hit = pickMeshAt(e.clientX, e.clientY);
        if (hit !== hoveredMesh) {
          hoveredMesh = hit;
          renderer.domElement.style.cursor = hit ? "pointer" : "grab";
          applyVisualStates();
          refreshInspector();
        }
      });
      renderer.domElement.addEventListener("pointerleave", () => {
        if (hoveredMesh) {
          hoveredMesh = null;
          renderer.domElement.style.cursor = "grab";
          applyVisualStates();
          refreshInspector();
        }
      });
      renderer.domElement.addEventListener("pointerup", (e) => {
        isPointerDown = false;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
        const hit = pickMeshAt(e.clientX, e.clientY);
        if (hit) {
          activeTourStop = null;
          syncTourButtonsUI();
          selectedMesh = selectedMesh === hit ? null : hit;
        } else {
          selectedMesh = null;
          activeTourStop = null;
          syncTourButtonsUI();
        }
        applyVisualStates();
        refreshInspector();
      });

      resizeHandler = () => {
        const nw = host.clientWidth || 800;
        const nh = host.clientHeight || 500;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
        projectSizeLabels();
      };
      window.addEventListener("resize", resizeHandler);

      lastFrameTime = performance.now();
      const animate = (now) => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(0.1, (now - lastFrameTime) / 1000);
        lastFrameTime = now;
        if (state.spinCentrifuge) {
          const omega = (21 * Math.PI * 2) / 60;
          if (centrifugeRotor) centrifugeRotor.rotation.y += omega * dt;
          if (centrifugeCounter) centrifugeCounter.rotation.y -= omega * dt;
        }
        if (flyAnim) {
          const raw = Math.min(1, (now - flyAnim.startTime) / flyAnim.duration);
          const ease = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
          camera.position.lerpVectors(flyAnim.startPos, flyAnim.endPos, ease);
          controls.target.lerpVectors(flyAnim.startTarget, flyAnim.endTarget, ease);
          if (raw >= 1) flyAnim = null;
        }
        controls.update();
        renderer.render(scene, camera);
        if (state.showSizes) projectSizeLabels();
      };
      rafId = requestAnimationFrame(animate);
    },
    (xhr) => {
      if (xhr.total > 0) {
        const pct = Math.min(100, Math.round((xhr.loaded / xhr.total) * 100));
        progFill.style.width = `${pct}%`;
        progLabel.textContent = `${t("loading")} ${pct}%`;
      }
    },
    () => {
      progFill.style.width = "0%";
      progLabel.textContent = t("missing_model");
      loadBtn.disabled = false;
    }
  );
}

function toggleReconstructedMode() {
  if (!modelLoaded || !activeModel) return;
  state.added = !state.added;
  if (state.added) trackEvent(`ev-show-added-${activeModel.id}`, `${activeModel.id}: Show reconstructed parts`);
  document.getElementById("btn-added").setAttribute("aria-pressed", String(state.added));
  document.getElementById("recon-meter").setAttribute("aria-pressed", String(state.added));
  document.getElementById("added-caption").classList.toggle("visible", state.added);
  applyVisualStates();
}

function setLang(code) {
  currentLang = UI[code] ? code : "en";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key === "load_btn") return;
    if (UI[currentLang][key]) el.textContent = UI[currentLang][key];
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang));
  });
  try { localStorage.setItem("sm_lang", currentLang); } catch (_) {}
  renderTabs();
  renderModelCopy();
}

function resolveModelFromHash() {
  const h = window.location.hash.replace(/^#/, "");
  return filmModels.find((m) => m.id === h) || filmModels[0];
}

async function init() {
  const posterImg = document.getElementById("poster-img");
  const posterFallback = document.getElementById("poster-fallback");
  posterImg.addEventListener("error", () => {
    posterImg.style.display = "none";
    posterFallback.style.display = "block";
  });

  document.getElementById("load-btn").addEventListener("click", () => {
    if (!activeModel) return;
    trackEvent(`ev-load-3d-${activeModel.id}`, `${activeModel.id}: Turn 3D model`);
    loadActiveModel3D();
  });

  document.getElementById("btn-added").addEventListener("click", toggleReconstructedMode);
  document.getElementById("recon-meter").addEventListener("click", toggleReconstructedMode);

  document.getElementById("btn-cabin").addEventListener("click", (e) => {
    if (!modelLoaded || !activeModel) return;
    state.cabinOpen = !state.cabinOpen;
    if (state.cabinOpen) trackEvent(`ev-open-cabin-${activeModel.id}`, `${activeModel.id}: Open interior`);
    e.currentTarget.setAttribute("aria-pressed", String(state.cabinOpen));
    renderRoomButtons();
    applyVisualStates();
    if (state.cabinOpen && !activeModel.hinge) setCameraView("cabin");
  });

  document.getElementById("btn-sizes").addEventListener("click", (e) => {
    if (!modelLoaded || !activeModel) return;
    state.showSizes = !state.showSizes;
    if (state.showSizes) trackEvent(`ev-show-sizes-${activeModel.id}`, `${activeModel.id}: Show sizes`);
    e.currentTarget.setAttribute("aria-pressed", String(state.showSizes));
    applyVisualStates();
  });

  document.getElementById("btn-spin").addEventListener("click", (e) => {
    if (!modelLoaded || !activeModel) return;
    state.spinCentrifuge = !state.spinCentrifuge;
    e.currentTarget.setAttribute("aria-pressed", String(state.spinCentrifuge));
  });

  const ladBtnInit = document.getElementById("btn-ladders");
  if (ladBtnInit) {
    ladBtnInit.addEventListener("click", (e) => {
      if (!modelLoaded || !activeModel) return;
      state.laddersClosed = !state.laddersClosed;
      e.currentTarget.setAttribute("aria-pressed", String(state.laddersClosed));
      applyVisualStates();
    });
  }

  document.getElementById("btn-watch-film").addEventListener("click", () => {
    if (activeModel) trackEvent(`ev-watch-film-bar-${activeModel.id}`, `${activeModel.id}: See it in the film`);
  });

  document.getElementById("linked-jump-btn").addEventListener("click", () => {
    if (!activeModel || !activeModel.linkedModule) return;
    const target = filmModels.find((x) => x.id === activeModel.linkedModule.targetId);
    if (!target) return;
    trackEvent(`ev-jump-${activeModel.id}-to-${target.id}`, `Jump ${activeModel.id} -> ${target.id}`);
    history.replaceState(null, "", target.hash);
    selectModel(target);
  });

  document.getElementById("insp-clear").addEventListener("click", clearSelection);
  document.getElementById("hud-clear").addEventListener("click", clearSelection);

  document.querySelectorAll(".cam-btn[data-view]").forEach((b) => {
    b.addEventListener("click", () => {
      activeTourStop = null;
      syncTourButtonsUI();
      applyVisualStates();
      refreshInspector();
      setCameraView(b.dataset.view);
    });
  });

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });

  window.addEventListener("hashchange", () => {
    const target = resolveModelFromHash();
    if (target && target !== activeModel) selectModel(target);
  });

  try {
    const resp = await fetch(CATALOG_URL);
    if (resp.ok) catalog = await resp.json();
  } catch (_) {}

  currentFilm = catalog.films.find((f) => f.id === filmId) || catalog.films[0] || null;
  filmModels = catalog.models.filter((m) => m.filmId === filmId && (previewAll || m.ready));
  if (currentFilm && currentFilm.githubDirUrl) {
    document.getElementById("nav-github").href = currentFilm.githubDirUrl;
  }

  setLang(detectLang());
  checkNtrsHealth();
  const initial = resolveModelFromHash();
  if (initial) selectModel(initial);
}

init();
