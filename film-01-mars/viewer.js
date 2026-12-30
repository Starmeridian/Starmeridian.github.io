import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const MODEL_URL = "./mav-2022/mav_2022.glb";
const PARTS_CSV_URL = "./mav-2022/parts.csv";
const SIZES_CSV_URL = "./mav-2022/sizes.csv";

const COPY = {
  en: {
    nav_all: "All models",
    eyebrow: "FILM 1 · MAV 2022",
    title: "The rocket that would lift two astronauts off Mars",
    subtitle: "NASA, 2022. A concept, never built.",
    load_btn: "Turn the model",
    loading: "Loading 3D model...",
    missing_model: "3D file is being exported — check back soon.",
    hint: "Drag to rotate · Pinch/scroll to zoom · Tap a part to inspect",
    toggle_added: "Show what we added",
    toggle_cabin: "Open the cabin",
    toggle_sizes: "Show sizes",
    added_note: "21 parts are not in the documents. We had to invent them.",
    leg_ours: "Added by us (21)",
    leg_named: "Named only (24)",
    leg_finish: "Finish detail (42)",
    leg_doc: "From document (101)",
    cam_label: "View:",
    cam_whole: "Whole",
    cam_cabin: "Cabin",
    cam_engines: "Engines",
    cam_top: "Top",
    fnum1: "4.5 m",
    fnum2: "27.6%",
    fnum3: "14.3 t · ~11",
    fact1: "It is only 4.5 m tall, from the nozzle to the docking ring.",
    fact2: "It would land with little more than a quarter of its oxidizer.",
    fact3: "A robot would bring the other 14.3 tonnes in about 11 trips.",
    cta_film: "See it in the film, 11:08",
    cta_passport: "Sizes, parts and sources",
    sizes_summary: "Main sizes: NASA document vs our 3D model (13 checks)",
    sizes_footnote: "* measured on NASA's drawing (the other four are printed in the text)",
    th_size: "Size",
    th_nasa: "NASA, m",
    th_ours: "Our model, m",
    th_diff: "Diff",
    th_where: "Where",
    footer_left: "© Star Meridian · Built in Blender from the documents, with AI-assisted scripts. Model: CC BY-NC-SA 4.0 · Tables: CC BY 4.0 · Scripts: MIT. Not affiliated with NASA.",
    report_err: "Found a mistake? Open an issue",
    cls_document: "From document",
    cls_named: "Named by NASA",
    cls_finish: "Finish detail",
    cls_ours: "Added by us",
    dim_height: "4.5 m nozzle to docking ring",
    dim_width: "7.2 m tank circle",
    dim_cabin: "2.3 m cabin",
    dim_human: "1.8 m person",
    mesh_note: "Preview image shows the weathered film model; the interactive 3D model is a clean browser-optimised mesh (5.3 MB)."
  },
  ru: {
    nav_all: "Все модели",
    eyebrow: "ФИЛЬМ 1 · MAV 2022",
    title: "Ракета, которая подняла бы с Марса двух астронавтов",
    subtitle: "Концепция NASA, 2022. Не построена.",
    load_btn: "Покрутить модель",
    loading: "Загрузка 3D-модели...",
    missing_model: "3D-файл сейчас выгружается — скоро появится.",
    hint: "Тяните для вращения · Колёсико/щипок для зума · Клик по детали для справки",
    toggle_added: "Показать, что додумали мы",
    toggle_cabin: "Открыть кабину",
    toggle_sizes: "Показать размеры",
    added_note: "21 детали нет в документах. Их пришлось додумать нам.",
    leg_ours: "Додумано нами (21)",
    leg_named: "Упомянуто NASA (24)",
    leg_finish: "Отделка (42)",
    leg_doc: "По документу (101)",
    cam_label: "Ракурс:",
    cam_whole: "Целиком",
    cam_cabin: "Кабина",
    cam_engines: "Двигатели",
    cam_top: "Сверху",
    fnum1: "4,5 м",
    fnum2: "27,6%",
    fnum3: "14,3 т · ~11",
    fact1: "От сопла до стыковочного кольца всего 4,5 м.",
    fact2: "Садится она, имея чуть больше четверти окислителя.",
    fact3: "Остальные 14,3 т робот привёз бы примерно за 11 рейсов.",
    cta_film: "Смотреть в фильме, 11:08",
    cta_passport: "Размеры, детали и источники",
    sizes_summary: "Главные размеры: документ NASA и наша 3D-модель (13 проверок)",
    sizes_footnote: "* измерено по чертежу NASA (остальные четыре числа напечатаны в тексте)",
    th_size: "Размер",
    th_nasa: "NASA, м",
    th_ours: "У нас, м",
    th_diff: "Разница",
    th_where: "Где в статье",
    footer_left: "© Star Meridian · Модели построены по документам в Blender, скрипты написаны с помощью ИИ. Модель: CC BY-NC-SA 4.0 · Таблицы: CC BY 4.0 · Код: MIT. Не связано с NASA.",
    report_err: "Нашли ошибку? Открыть issue",
    cls_document: "По документу",
    cls_named: "Упомянуто NASA",
    cls_finish: "Отделка",
    cls_ours: "Додумано нами",
    dim_height: "4,5 м от сопла до стыковочного кольца",
    dim_width: "7,2 м круг вокруг баков",
    dim_cabin: "2,3 м кабина",
    dim_human: "1,8 м человек",
    mesh_note: "На заставке показана модель из фильма с пылью и износом; в браузере вращается чистая облегчённая 3D-модель (5,3 МБ)."
  }
};

let currentLang = "en";
let modelSizeMB = 5.3;
const partsMap = new Map();

function t(key) {
  return (COPY[currentLang] && COPY[currentLang][key]) || COPY.en[key] || key;
}

function updateLoadBtnLabel() {
  const btn = document.getElementById("load-btn");
  if (!btn || btn.disabled) return;
  if (modelSizeMB !== null) {
    const unit = currentLang === "ru" ? "МБ" : "MB";
    const num = currentLang === "ru" ? modelSizeMB.toFixed(1).replace(".", ",") : modelSizeMB.toFixed(1);
    btn.textContent = `${t("load_btn")} (${num} ${unit})`;
  } else {
    btn.textContent = t("load_btn");
  }
}

function setLang(lang) {
  currentLang = COPY[lang] ? lang : "en";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key === "load_btn") return;
    const val = t(key);
    if (val) el.textContent = val;
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.getAttribute("data-lang") === currentLang);
  });
  updateLoadBtnLabel();
  updateSizeLabelTexts();
  try { localStorage.setItem("sm_lang", currentLang); } catch (_) {}
}

// RFC4180 CSV parser (handles quoted commas)
function parseCSV(text) {
  const rows = [];
  let row = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cur);
      cur = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cur);
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.length > 0 || row.length > 0) {
    row.push(cur);
    rows.push(row);
  }
  if (!rows.length) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((r) => {
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = (r[idx] || "").trim(); });
    return obj;
  });
}

async function initMetadata() {
  // Poster fallback if preview PNG is not yet present
  const posterImg = document.getElementById("poster-img");
  const fallback = document.getElementById("poster-fallback");
  posterImg.addEventListener("error", () => {
    posterImg.style.display = "none";
    fallback.style.display = "block";
  });

  // Load parts.csv for part inspector and fallback class lookup
  try {
    const resp = await fetch(PARTS_CSV_URL);
    if (resp.ok) {
      const rows = parseCSV(await resp.text());
      for (const r of rows) {
        if (r.object) partsMap.set(r.object.toLowerCase(), r);
      }
    }
  } catch (_) {}

  // Populate inline sizes table from sizes.csv (mark measured rows with *)
  try {
    const resp = await fetch(SIZES_CSV_URL);
    if (resp.ok) {
      const rows = parseCSV(await resp.text());
      const tbody = document.getElementById("sizes-tbody");
      tbody.innerHTML = "";
      for (const r of rows) {
        const tr = document.createElement("tr");
        const isMeasured = (r["how we know"] || "").toLowerCase().includes("measured");
        const nasaVal = r["NASA, m"] ? `${r["NASA, m"]}${isMeasured ? "*" : ""}` : "";
        const cells = [r["size"], nasaVal, r["our model, m"], r["difference, %"] ? `${r["difference, %"]}%` : "", r["where"]];
        for (const c of cells) {
          const td = document.createElement("td");
          td.textContent = c || "";
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
    }
  } catch (_) {}
}

// Three.js state
let renderer, scene, camera, controls, modelRoot, cabinLight;
let sizeOverlayGroup = null;
let sizeAnchorPoints = [];
let allMeshes = [];
let cabinRemovableMeshes = [];
let cabinSectionMeshes = [];
let bakedScaleMeshes = [];
let originalMaterials = new WeakMap();
let state = { added: false, cabinOpen: false, showSizes: false };
let modelCenter = new THREE.Vector3();
let modelSize = new THREE.Vector3(7, 8, 7);
let modelBox = new THREE.Box3();
let selectedMesh = null;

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
    if (cur.userData && (cur.userData.cabin_wall || cur.userData.removable_wall || cur.userData.role === "cabin_wall")) {
      return true;
    }
    if (/(cabin_wall|cab_wall|wall_front|cutaway|removable)/.test(n)) return true;
    cur = cur.parent;
  }
  return false;
}

function isFallbackCabinShell(mesh) {
  const n = cleanNodeName(mesh.name);
  const p = mesh.parent ? cleanNodeName(mesh.parent.name) : "";
  const test = `${n} ${p}`;
  return /(rk_cab_shell|rk_cab_blanket|rk_cab_liner|rk_cab_bolts|rk_cab_fasteners|rk_cab_rings|rk_hatch_|rk_win_)/.test(test);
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
    if (/(scale_human|human_scale|astronaut_scale|ruler_4|scale_bar|dim_45|size_ref)/.test(n)) return true;
    cur = cur.parent;
  }
  return false;
}

function buildSizeOverlay() {
  if (sizeOverlayGroup) scene.remove(sizeOverlayGroup);
  sizeOverlayGroup = new THREE.Group();
  sizeOverlayGroup.visible = state.showSizes;
  sizeAnchorPoints = [];

  const goldMat = new THREE.LineBasicMaterial({ color: 0xe6b35a });
  const subtleMat = new THREE.LineBasicMaterial({ color: 0x56b4e9 });

  const min = modelBox.min;
  const max = modelBox.max;
  const cx = modelCenter.x;
  const cz = modelCenter.z;

  // Locate rocket nozzle bottom and docking ring top accurately if present
  let dockTopY = max.y;
  let nozzleBotY = Math.max(min.y, max.y - 4.5);
  let cabinY = max.y - 1.2;
  let cabinRadius = 1.15;
  const tmpBox = new THREE.Box3();
  let foundNozzle = false;
  let foundDock = false;
  let foundCabin = false;

  for (const m of allMeshes) {
    const k = cleanNodeName(m.name);
    if (k === "rk_dock_ring") {
      tmpBox.setFromObject(m);
      if (!foundDock || tmpBox.max.y > dockTopY) dockTopY = tmpBox.max.y;
      foundDock = true;
    } else if (k.includes("rk_eng") && k.includes("bell")) {
      tmpBox.setFromObject(m);
      if (!foundNozzle || tmpBox.min.y < nozzleBotY) nozzleBotY = tmpBox.min.y;
      foundNozzle = true;
    } else if (k === "rk_cab_shell") {
      tmpBox.setFromObject(m);
      cabinY = (tmpBox.min.y + tmpBox.max.y) * 0.5;
      cabinRadius = (tmpBox.max.x - tmpBox.min.x) * 0.5;
      foundCabin = true;
    }
  }
  if (!foundNozzle) nozzleBotY = dockTopY - 4.5;

  const sideX = max.x + 0.85;
  const addLine = (a, b, mat) => {
    const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
    sizeOverlayGroup.add(new THREE.Line(geo, mat));
  };

  // Use baked ruler & human positions if present in GLB, otherwise draw clean fallback overlays
  const bakedRuler = bakedScaleMeshes.find((m) => cleanNodeName(m.name).includes("ruler"));
  const bakedHuman = bakedScaleMeshes.find((m) => cleanNodeName(m.name).includes("human"));

  if (bakedRuler) {
    const rb = new THREE.Box3().setFromObject(bakedRuler);
    const rc = new THREE.Vector3();
    rb.getCenter(rc);
    sizeAnchorPoints.push({ key: "dim_height", pos: new THREE.Vector3(rc.x, rc.y, rc.z) });
  } else {
    addLine(new THREE.Vector3(sideX, nozzleBotY, cz), new THREE.Vector3(sideX, dockTopY, cz), goldMat);
    addLine(new THREE.Vector3(sideX - 0.25, nozzleBotY, cz), new THREE.Vector3(sideX + 0.25, nozzleBotY, cz), goldMat);
    addLine(new THREE.Vector3(sideX - 0.25, dockTopY, cz), new THREE.Vector3(sideX + 0.25, dockTopY, cz), goldMat);
    sizeAnchorPoints.push({ key: "dim_height", pos: new THREE.Vector3(sideX + 0.15, (nozzleBotY + dockTopY) * 0.5, cz) });
  }

  // 7.2 m width bar at base
  const baseZ = max.z + 0.7;
  const halfW = 3.6;
  addLine(new THREE.Vector3(cx - halfW, min.y + 0.08, baseZ), new THREE.Vector3(cx + halfW, min.y + 0.08, baseZ), goldMat);
  addLine(new THREE.Vector3(cx - halfW, min.y + 0.08, baseZ - 0.25), new THREE.Vector3(cx - halfW, min.y + 0.08, baseZ + 0.25), goldMat);
  addLine(new THREE.Vector3(cx + halfW, min.y + 0.08, baseZ - 0.25), new THREE.Vector3(cx + halfW, min.y + 0.08, baseZ + 0.25), goldMat);
  sizeAnchorPoints.push({ key: "dim_width", pos: new THREE.Vector3(cx, min.y + 0.25, baseZ + 0.15) });

  // 2.3 m cabin diameter marker
  if (foundCabin) {
    addLine(new THREE.Vector3(cx - cabinRadius, cabinY, max.z * 0.45), new THREE.Vector3(cx + cabinRadius, cabinY, max.z * 0.45), subtleMat);
    sizeAnchorPoints.push({ key: "dim_cabin", pos: new THREE.Vector3(cx, cabinY + 0.3, max.z * 0.45) });
  }

  if (bakedHuman) {
    const hb = new THREE.Box3().setFromObject(bakedHuman);
    const hc = new THREE.Vector3();
    hb.getCenter(hc);
    sizeAnchorPoints.push({ key: "dim_human", pos: new THREE.Vector3(hc.x, hb.max.y + 0.35, hc.z) });
  } else {
    const hx = min.x - 1.1;
    const hz = cz;
    const humanMat = new THREE.MeshStandardMaterial({ color: 0xe6b35a, roughness: 0.7, metalness: 0.1, transparent: true, opacity: 0.82 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 1.05, 6, 12), humanMat);
    body.position.set(hx, min.y + 0.72, hz);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 12), humanMat);
    head.position.set(hx, min.y + 1.635, hz);
    sizeOverlayGroup.add(body, head);
    sizeAnchorPoints.push({ key: "dim_human", pos: new THREE.Vector3(hx, min.y + 2.05, hz) });
  }

  scene.add(sizeOverlayGroup);
  rebuildSizeBadges();
}

function rebuildSizeBadges() {
  const host = document.getElementById("size-labels");
  host.innerHTML = "";
  for (const pt of sizeAnchorPoints) {
    const el = document.createElement("div");
    el.className = "dim-badge";
    el.dataset.key = pt.key;
    el.textContent = t(pt.key);
    el.style.display = state.showSizes ? "block" : "none";
    host.appendChild(el);
    pt.el = el;
  }
}

function updateSizeLabelTexts() {
  for (const pt of sizeAnchorPoints) {
    if (pt.el) pt.el.textContent = t(pt.key);
  }
}

function projectSizeLabels() {
  if (!camera || !renderer || !sizeAnchorPoints.length) return;
  const w = renderer.domElement.clientWidth;
  const h = renderer.domElement.clientHeight;
  const v = new THREE.Vector3();
  for (const pt of sizeAnchorPoints) {
    if (!pt.el) continue;
    if (!state.showSizes) {
      pt.el.style.display = "none";
      continue;
    }
    v.copy(pt.pos).project(camera);
    if (v.z > 1) {
      pt.el.style.display = "none";
      continue;
    }
    pt.el.style.display = "block";
    pt.el.style.left = `${(v.x * 0.5 + 0.5) * w}px`;
    pt.el.style.top = `${(-v.y * 0.5 + 0.5) * h}px`;
  }
}

const matOurs = new THREE.MeshStandardMaterial({ color: 0xff9f1c, emissive: 0x6b3b00, emissiveIntensity: 0.45, roughness: 0.45, metalness: 0.1 });
const matNamed = new THREE.MeshStandardMaterial({ color: 0x56b4e9, emissive: 0x0b3550, emissiveIntensity: 0.32, roughness: 0.5, metalness: 0.1 });
const matDim = new THREE.MeshStandardMaterial({ color: 0x596274, roughness: 0.85, metalness: 0.1, transparent: true, opacity: 0.42 });

function applyVisualStates() {
  for (const m of allMeshes) {
    if (bakedScaleMeshes.includes(m)) {
      m.visible = state.showSizes;
      continue;
    }
    if (cabinSectionMeshes.includes(m)) {
      m.visible = state.cabinOpen;
    } else {
      const isHidden = state.cabinOpen && cabinRemovableMeshes.includes(m);
      m.visible = !isHidden;
    }

    const orig = originalMaterials.get(m);
    if (!state.added) {
      if (orig) m.material = orig;
    } else {
      const info = getMeshInfo(m);
      if (info.cls === "ours") m.material = matOurs;
      else if (info.cls === "named") m.material = matNamed;
      else m.material = matDim;
    }
  }
  if (cabinLight) cabinLight.intensity = state.cabinOpen ? 1.2 : 0;
  if (sizeOverlayGroup) sizeOverlayGroup.visible = state.showSizes;
  projectSizeLabels();
}

function setCameraView(preset) {
  if (!camera || !controls) return;
  const maxDim = Math.max(modelSize.x, modelSize.y, modelSize.z);
  const dist = maxDim * 1.38;
  const c = modelCenter;
  if (preset === "whole") {
    camera.position.set(c.x + dist * 0.72, c.y + dist * 0.25, c.z + dist * 0.78);
    controls.target.copy(c);
  } else if (preset === "cabin") {
    camera.position.set(-0.35, 6.95, 3.60);
    controls.target.set(0.02, 6.30, 0);
  } else if (preset === "engines") {
    const ey = modelBox.min.y + 1.4;
    camera.position.set(c.x + 4.4, ey - 0.5, c.z + 4.4);
    controls.target.set(c.x, ey + 0.4, c.z);
  } else if (preset === "top") {
    camera.position.set(c.x + 0.2, modelBox.max.y + dist * 0.95, c.z + 0.6);
    controls.target.copy(c);
  }
  controls.update();
}

function showInspector(mesh) {
  const box = document.getElementById("inspector-box");
  if (!mesh) {
    box.classList.remove("visible");
    return;
  }
  const info = getMeshInfo(mesh);
  document.getElementById("insp-name").textContent = info.name;
  const clsEl = document.getElementById("insp-class");
  clsEl.textContent = t(`cls_${info.cls}`);
  clsEl.className = `class-tag class-${info.cls}`;
  const bits = [];
  if (info.source) bits.push(info.source);
  if (info.note) bits.push(info.note);
  bits.push(`id: ${info.key}`);
  document.getElementById("insp-meta").textContent = bits.join(" · ");
  box.classList.add("visible");
}

function enableControls() {
  ["btn-added", "btn-cabin", "btn-sizes"].forEach((id) => {
    document.getElementById(id).disabled = false;
  });
  document.querySelectorAll(".cam-btn").forEach((b) => { b.disabled = false; });
  document.getElementById("stage-hint").style.display = "block";
}

function loadModel() {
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
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.innerHTML = "";
  host.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.2);
  keyLight.position.set(12, 16, 10);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xa7c4e5, 0.75);
  fillLight.position.set(-10, 6, -8);
  scene.add(fillLight);

  const hemi = new THREE.HemisphereLight(0xcdd8f0, 0x2a241e, 0.55);
  scene.add(hemi);

  cabinLight = new THREE.PointLight(0xfff1dc, 0, 4.2, 1.5);
  cabinLight.position.set(0, 6.68, 0.25);
  scene.add(cabinLight);

  camera = new THREE.PerspectiveCamera(42, w / h, 0.05, 250);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 1.1;
  controls.maxDistance = 42;

  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/");
  loader.setDRACOLoader(draco);
  loader.setMeshoptDecoder(MeshoptDecoder);

  loader.load(
    MODEL_URL,
    (gltf) => {
      modelRoot = gltf.scene;
      scene.add(modelRoot);

      allMeshes = [];
      cabinRemovableMeshes = [];
      cabinSectionMeshes = [];
      bakedScaleMeshes = [];

      modelRoot.traverse((obj) => {
        if (obj.isMesh) {
          allMeshes.push(obj);
          originalMaterials.set(obj, obj.material);
          if (isBakedScaleMesh(obj)) bakedScaleMeshes.push(obj);
          if (isCabinSectionMesh(obj)) cabinSectionMeshes.push(obj);
        }
      });

      const explicitCabin = allMeshes.filter((m) => isCabinCoverMesh(m));
      cabinRemovableMeshes = explicitCabin.length > 0 ? explicitCabin : allMeshes.filter((m) => isFallbackCabinShell(m));

      // Compute bounding box excluding baked scale refs
      modelBox = new THREE.Box3();
      for (const m of allMeshes) {
        if (!bakedScaleMeshes.includes(m)) modelBox.expandByObject(m);
      }
      if (modelBox.isEmpty()) modelBox.setFromObject(modelRoot);
      modelBox.getCenter(modelCenter);
      modelBox.getSize(modelSize);

      buildSizeOverlay();
      setCameraView("whole");
      applyVisualStates();
      enableControls();

      document.getElementById("poster-layer").style.display = "none";

      // Click / tap raycaster for part inspector
      const raycaster = new THREE.Raycaster();
      const ptr = new THREE.Vector2();
      let downX = 0, downY = 0;
      renderer.domElement.addEventListener("pointerdown", (e) => {
        downX = e.clientX;
        downY = e.clientY;
        const hint = document.getElementById("stage-hint");
        if (hint) hint.classList.add("hidden");
      });
      renderer.domElement.addEventListener("pointerup", (e) => {
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
        const rect = renderer.domElement.getBoundingClientRect();
        ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ptr, camera);
        const visible = allMeshes.filter((m) => m.visible && !bakedScaleMeshes.includes(m));
        const hits = raycaster.intersectObjects(visible, false);
        selectedMesh = hits.length ? hits[0].object : null;
        showInspector(selectedMesh);
      });

      const onResize = () => {
        const nw = host.clientWidth || 800;
        const nh = host.clientHeight || 500;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
        projectSizeLabels();
      };
      window.addEventListener("resize", onResize);

      const animate = () => {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
        if (state.showSizes) projectSizeLabels();
      };
      animate();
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

// Wire UI
document.getElementById("load-btn").addEventListener("click", loadModel);

document.getElementById("btn-added").addEventListener("click", (e) => {
  state.added = !state.added;
  e.currentTarget.setAttribute("aria-pressed", String(state.added));
  document.getElementById("added-caption").classList.toggle("visible", state.added);
  applyVisualStates();
});

document.getElementById("btn-cabin").addEventListener("click", (e) => {
  state.cabinOpen = !state.cabinOpen;
  e.currentTarget.setAttribute("aria-pressed", String(state.cabinOpen));
  applyVisualStates();
  if (state.cabinOpen) setCameraView("cabin");
});

document.getElementById("btn-sizes").addEventListener("click", (e) => {
  state.showSizes = !state.showSizes;
  e.currentTarget.setAttribute("aria-pressed", String(state.showSizes));
  applyVisualStates();
});

document.querySelectorAll(".cam-btn").forEach((b) => {
  b.addEventListener("click", () => setCameraView(b.getAttribute("data-view")));
});

document.querySelectorAll(".lang-btn").forEach((b) => {
  b.addEventListener("click", () => setLang(b.getAttribute("data-lang")));
});

const saved = (() => { try { return localStorage.getItem("sm_lang"); } catch (_) { return null; } })();
const initial = saved || (navigator.language && navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en");
setLang(initial);
initMetadata();
