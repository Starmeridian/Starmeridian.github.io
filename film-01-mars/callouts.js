// Numbered captions on the model, a person for scale, and the line "never built". Used by viewer.js of this page.
const TEXT = {
  en: ["Packed heat shield: a fabric ring that inflates before the landing", "First-stage tanks: two nested sets. Copper only marks the stage, it is not a real colour", "Hatch: the crew enters here", "Small thrusters: they turn the craft", "Cabin for two people", "Person, 1.80 m", "It was never built: a model after a NASA document of 2022", "The paper on this rocket does not name the air in the cabin. We took the one that NASA proposes for spacecraft at the Moon and Mars"],
  de: ["Gefalteter Hitzeschild: ein Stoffring, der sich vor der Landung aufbläst", "Tanks der ersten Stufe: zwei ineinandergesetzte Paare. Kupfer markiert nur die Stufe, es ist keine echte Farbe", "Luke: hier steigt die Besatzung ein", "Kleine Triebwerke: sie drehen das Schiff", "Kabine für zwei Personen", "Mensch, 1,80 m", "Nie gebaut: Modell nach einem NASA-Dokument von 2022", "Die Kabinenluft nennt das Dokument zur Rakete nicht. Wir haben die genommen, die die NASA für Raumschiffe an Mond und Mars vorschlägt"],
  es: ["Escudo térmico plegado: un anillo de tela que se infla antes del aterrizaje", "Tanques de la primera etapa: dos juegos, uno dentro del otro. El cobre solo marca la etapa, no es el color real", "Escotilla: por aquí entra la tripulación", "Motores pequeños: giran la nave", "Cabina para dos personas", "Persona, 1,80 m", "Nunca se construyó: modelo según un documento de la NASA de 2022", "El documento sobre este cohete no indica el aire de la cabina. Tomamos el que la NASA propone para las naves en la Luna y Marte"],
  ja: ["折りたたまれた耐熱シールド：着陸前に膨らむ布製のリング", "第1段タンク：入れ子構造が2組。銅色は第1段を区別するための色で、実際の色ではない", "ハッチ：乗員の入口", "小型スラスター：機体の向きを変える", "2人用の船室", "人物 1.80 m", "実機は造られていない：2022年のNASA文書に基づくモデル", "このロケットの文書には船内の空気組成の記載がない。NASAが月・火星の宇宙船向けに提案している構成を採用した"],
  ko: ["접힌 열 차폐막: 착륙 전에 부풀어 오르는 직물 고리", "1단 탱크: 이중 구조 두 세트. 구리색은 1단 구분용일 뿐 실제 색이 아님", "해치: 승무원 출입구", "소형 추력기: 기체의 방향 전환", "2인용 선실", "사람 1.80 m", "실제로 제작되지 않음: 2022년 NASA 문서 기반 모델", "이 로켓의 문서에는 선실 공기 조성이 나와 있지 않음. NASA가 달·화성 우주선용으로 제안한 기준을 적용함"],
  ru: ["Сложенная теплозащита: кольцо из ткани, перед посадкой его надувают", "Баки первой ступени: два комплекта, бак в баке. Медный цвет только отмечает ступень, это не настоящий цвет", "Люк: здесь входит экипаж", "Малые двигатели: поворачивают корабль", "Кабина на двоих", "Человек, 1,80 м", "Построено не было: модель по документу NASA 2022 года", "Воздух в кабине в статье о ракете не назван; взят тот, что NASA предлагает для кораблей у Луны и Марса"],
  zh: ["折叠的隔热罩：着陆前充气展开的织物环", "第一级贮箱：两组，内外嵌套。铜色仅用于区分第一级，并非真实颜色", "舱门：乘员由此进入", "小型推力器：调整飞船姿态", "双人座舱", "人物 1.80 米", "从未建造：依据2022年NASA文件制作的模型", "关于这枚火箭的文件未说明座舱空气成分；我们采用了NASA为月球和火星飞船建议的标准"]
};
const SPOT = [[4.35, 1.9, 1.25], [2.95, 5.35, 2.2], [0.05, 6.35, 1.3], [3.55, 6.35, 0.55], [0.05, 7.25, 1.05]];
const FACE = [[1, .2, .3], [.7, 0, .7], [0, 0, 1], [1, 0, .5], [0, .4, 1]];
export const FIGURE_AT = [1.45, 0, 5.0];
// distance at which the whole model fits the window, narrow phones too
export function fitDistance(THREE, camera, size) {
  const v = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), wide = Math.hypot(size.x, size.z) / 2 * .80;
  return Math.max(size.y / 2 / v, wide / (v * camera.aspect)) * 1.08 + wide * .8;
}
export function addCallouts({ THREE, scene, camera, viewport, loader, groundY, figureUrl, isHidden }) {
  const css = document.createElement("style");
  css.textContent = `.co-dot{position:absolute;left:0;top:0;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;background:#e6b35a;color:#14161a;font:700 13px/24px system-ui,sans-serif;text-align:center;pointer-events:none;box-shadow:0 0 0 3px rgba(20,22,26,.55)}
.co-dot[hidden]{display:none}@media(max-width:600px){.co-dot{width:18px;height:18px;margin:-9px 0 0 -9px;font-size:11px;line-height:18px;box-shadow:0 0 0 2px rgba(20,22,26,.55)}}.co-list{margin:12px 0 0;padding:0 14px 12px;list-style:none;display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));font-size:14px;line-height:1.4}.co-list li{display:flex;gap:10px;align-items:flex-start}.co-list b{flex:0 0 24px;height:24px;border-radius:50%;background:#e6b35a;color:#14161a;font:700 13px/24px system-ui,sans-serif;text-align:center}.co-never{margin:12px 14px 0;font-weight:600}.co-air{margin:0;padding:0 14px 12px;font-size:14px;line-height:1.4}`;
  document.head.append(css);
  const never = document.createElement("p"), list = document.createElement("ul"), air = document.createElement("p"); air.className = "co-air"; never.className = "co-never"; list.className = "co-list"; viewport.after(never, list, air);
  const n = SPOT.length + 1, at = SPOT.map((p) => new THREE.Vector3(...p)), face = FACE.map((p) => new THREE.Vector3(...p).normalize()); at.push(new THREE.Vector3(FIGURE_AT[0], groundY + 2.05, FIGURE_AT[2])); face.push(null);
  const dots = at.map((_, i) => { const d = document.createElement("div"); d.className = "co-dot"; d.textContent = i + 1; d.setAttribute("aria-hidden", "true"); d.hidden = true; viewport.append(d); return d; });
  const write = () => { const t = TEXT[document.documentElement.lang] || TEXT.en; never.textContent = t[n]; air.textContent = t[n + 1]; list.replaceChildren(...t.slice(0, n).map((s, i) => { const l = document.createElement("li"), b = document.createElement("b"), x = document.createElement("span"); b.textContent = i + 1; x.textContent = s; l.append(b, x); return l; })); };
  write(); new MutationObserver(write).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  let figure = null; loader.load(figureUrl, (g) => { figure = g.scene; figure.position.set(FIGURE_AT[0], groundY, FIGURE_AT[2]); figure.rotation.y = Math.PI / 4; scene.add(figure); });
  const v = new THREE.Vector3(), e = new THREE.Vector3();
  return function update() {
    const w = viewport.clientWidth, h = viewport.clientHeight, off = isHidden && isHidden();
    at.forEach((p, i) => { v.copy(p).project(camera); const front = !face[i] || e.copy(camera.position).sub(p).dot(face[i]) > 0, on = !off && front && v.z < 1 && Math.abs(v.x) < .97 && Math.abs(v.y) < .97 && (i < n - 1 || figure); dots[i].hidden = !on; if (on) dots[i].style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px)`; });
  };
}
