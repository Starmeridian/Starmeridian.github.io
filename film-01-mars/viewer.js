import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { addCallouts, fitDistance } from "./callouts.js?v=13";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const MODEL_URL = "./mav-2022/mav_2022.glb";
const CABIN_URL = "./mav-2022/mav_cabin.glb";
const PARTS_CSV_URL = "./mav-2022/parts.csv";
const SIZES_CSV_URL = "./mav-2022/sizes.csv";
const TOUR_JSON_URL = "./mav-2022/tour.json";
const PRIMARY_SOURCE_URL = "https://ntrs.nasa.gov/citations/20210026439";
const PRIMARY_SOURCE_LABEL = "NASA NTRS 20210026439 (2022)";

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
    toggle_added: "Show reconstructed parts",
    toggle_cabin: "Open the cabin",
    toggle_sizes: "Show sizes",
    added_note: "114 parts were not drawn in NASA's paper — reconstructed by us.",
    leg_ours: "Reconstructed (114)",
    leg_named: "Named in text (33)",
    leg_finish: "Surface finish (59)",
    leg_doc: "From NASA docs (116)",
    meter_title: "Source fidelity",
    meter_rec_short: "reconstructed",
    meter_doc_short: "docs",
    meter_fin_short: "finish",
    meter_tip: "Click to highlight reconstructed parts",
    model_notes: "Never built: 3D model reconstructed from NASA's 2022 paper. Cabin air mix is not specified in the MAV paper; we use NASA's standard Moon/Mars spacecraft atmosphere.",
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
    cls_document: "From NASA docs",
    cls_named: "Named in NASA text",
    cls_finish: "Surface finish",
    cls_ours: "Reconstructed",
    dim_height: "4.5 m nozzle to docking ring",
    dim_width: "7.2 m tank circle",
    dim_cabin: "2.3 m cabin",
    dim_human: "1.8 m person",
    mesh_note: "Preview image shows the weathered film model; the interactive 3D model is a clean browser-optimised mesh (13.5 MB).",
    tour_label: "Key parts:",
    insp_idle: "Hover over any part to inspect it, or pick a key part below.",
    insp_clear: "Clear ×",
    cls_tour: "Key part"
  },
  de: {
    nav_all: "Alle Modelle",
    eyebrow: "FILM 1 · MAV 2022",
    title: "Die Rakete, mit der zwei Astronauten vom Mars abheben würden",
    subtitle: "NASA, 2022. Ein Konzept, nie gebaut.",
    load_btn: "Modell drehen",
    loading: "3D-Modell wird geladen...",
    missing_model: "3D-Datei wird gerade exportiert — bitte später erneut versuchen.",
    hint: "Ziehen zum Drehen · Scrollen/Zoomen · Teil antippen für Details",
    toggle_added: "Rekonstruierte Teile zeigen",
    toggle_cabin: "Kabine öffnen",
    toggle_sizes: "Maße zeigen",
    added_note: "114 Teile waren in den NASA-Plänen nicht gezeichnet — von uns rekonstruiert.",
    leg_ours: "Rekonstruiert (114)",
    leg_named: "Im Text genannt (33)",
    leg_finish: "Oberflächendetails (59)",
    leg_doc: "Aus NASA-Dokument (116)",
    meter_title: "Quellenbasis",
    meter_rec_short: "rekonstruiert",
    meter_doc_short: "Doku",
    meter_fin_short: "Detail",
    meter_tip: "Klicken, um rekonstruierte Teile hervorzuheben",
    model_notes: "Nie gebaut: 3D-Modell nach dem NASA-Dokument von 2022. Die Kabinenluft nennt das Dokument nicht; wir nutzen die NASA-Standardatmosphäre für Mond- und Marsraumschiffe.",
    cam_label: "Ansicht:",
    cam_whole: "Ganz",
    cam_cabin: "Kabine",
    cam_engines: "Triebwerke",
    cam_top: "Oben",
    fnum1: "4,5 m",
    fnum2: "27,6 %",
    fnum3: "14,3 t · ~11",
    fact1: "Von der Düse bis zum Kopplungsring ist sie nur 4,5 m hoch.",
    fact2: "Sie würde mit kaum mehr als einem Viertel ihres Oxidators landen.",
    fact3: "Ein Roboter müsste die übrigen 14,3 Tonnen in etwa 11 Fahrten bringen.",
    cta_film: "Im Film ansehen, 11:08",
    cta_passport: "Maße, Teile und Quellen",
    sizes_summary: "Hauptmaße: NASA-Dokument vs. unser 3D-Modell (13 Prüfungen)",
    sizes_footnote: "* am NASA-Entwurf gemessen (die anderen vier Zahlen stehen im Text)",
    th_size: "Maß",
    th_nasa: "NASA, m",
    th_ours: "Unser Modell, m",
    th_diff: "Diff.",
    th_where: "Fundstelle",
    footer_left: "© Star Meridian · In Blender nach den Dokumenten gebaut, mit KI-gestützten Skripten. Modell: CC BY-NC-SA 4.0 · Tabellen: CC BY 4.0 · Skripte: MIT. Nicht verbunden mit der NASA.",
    report_err: "Fehler gefunden? Issue öffnen",
    cls_document: "Aus NASA-Dokument",
    cls_named: "Im NASA-Text genannt",
    cls_finish: "Oberflächendetail",
    cls_ours: "Rekonstruiert",
    dim_height: "4,5 m Düse bis Kopplungsring",
    dim_width: "7,2 m Tankkreis",
    dim_cabin: "2,3 m Kabine",
    dim_human: "1,8 m Mensch",
    mesh_note: "Das Vorschaubild zeigt das Filmmodell mit Staub und Abnutzung; das interaktive 3D-Modell ist eine saubere Browser-Version (13,5 MB).",
    tour_label: "Wichtige Teile:",
    insp_idle: "Maus über ein Teil führen oder unten ein wichtiges Teil wählen.",
    insp_clear: "Schließen ×",
    cls_tour: "Hauptteil"
  },
  es: {
    nav_all: "Todos los modelos",
    eyebrow: "FILM 1 · MAV 2022",
    title: "El cohete con el que dos astronautas despegarían de Marte",
    subtitle: "NASA, 2022. Un concepto, nunca construido.",
    load_btn: "Girar el modelo",
    loading: "Cargando modelo 3D...",
    missing_model: "El archivo 3D se está exportando — vuelve pronto.",
    hint: "Arrastra para girar · Pellizca/desplaza para zoom · Toca una pieza",
    toggle_added: "Ver partes reconstruidas",
    toggle_cabin: "Abrir la cabina",
    toggle_sizes: "Mostrar medidas",
    added_note: "114 piezas no estaban dibujadas en el estudio de la NASA: las reconstruimos nosotros.",
    leg_ours: "Reconstruido (114)",
    leg_named: "Citado en texto (33)",
    leg_finish: "Acabado exterior (59)",
    leg_doc: "Del documento NASA (116)",
    meter_title: "Base documental",
    meter_rec_short: "reconstruido",
    meter_doc_short: "docs",
    meter_fin_short: "acabado",
    meter_tip: "Haz clic para resaltar las partes reconstruidas",
    model_notes: "Nunca se construyó: modelo 3D según el estudio de la NASA de 2022. El documento no detalla el aire de la cabina; usamos la atmósfera estándar de la NASA para naves lunares y marcianas.",
    cam_label: "Vista:",
    cam_whole: "Completo",
    cam_cabin: "Cabina",
    cam_engines: "Motores",
    cam_top: "Arriba",
    fnum1: "4,5 m",
    fnum2: "27,6 %",
    fnum3: "14,3 t · ~11",
    fact1: "Mide solo 4,5 m de alto, desde la tobera hasta el anillo de acoplamiento.",
    fact2: "Aterrizaría con poco más de una cuarta parte de su oxidante.",
    fact3: "Un robot traería las otras 14,3 toneladas en unos 11 viajes.",
    cta_film: "Ver en el documental, 11:08",
    cta_passport: "Medidas, piezas y fuentes",
    sizes_summary: "Medidas principales: documento de la NASA vs. nuestro modelo 3D (13 pruebas)",
    sizes_footnote: "* medido sobre el plano de la NASA (las otras cuatro cifras figuran en el texto)",
    th_size: "Medida",
    th_nasa: "NASA, m",
    th_ours: "Nuestro modelo, m",
    th_diff: "Dif.",
    th_where: "Dónde",
    footer_left: "© Star Meridian · Hecho en Blender a partir de los documentos, con scripts escritos con ayuda de IA. Modelo: CC BY-NC-SA 4.0 · Tablas: CC BY 4.0 · Código: MIT. Sin afiliación con la NASA.",
    report_err: "¿Encontraste un error? Abre un issue",
    cls_document: "Del documento NASA",
    cls_named: "Citado por la NASA",
    cls_finish: "Acabado exterior",
    cls_ours: "Reconstruido",
    dim_height: "4,5 m tobera a anillo",
    dim_width: "7,2 m círculo de tanques",
    dim_cabin: "2,3 m cabina",
    dim_human: "1,8 m persona",
    mesh_note: "La imagen previa muestra el modelo del documental con polvo; el modelo interactivo 3D es una malla limpia para navegador (13,5 MB).",
    tour_label: "Partes clave:",
    insp_idle: "Pasa el cursor por cualquier pieza o elige una parte clave abajo.",
    insp_clear: "Cerrar ×",
    cls_tour: "Parte clave"
  },
  ja: {
    nav_all: "全モデル",
    eyebrow: "FILM 1 · MAV 2022",
    title: "火星から2人の宇宙飛行士を打ち上げるロケット",
    subtitle: "NASA、2022年。構想案（未製造）。",
    load_btn: "モデルを回す",
    loading: "3Dモデルを読み込み中...",
    missing_model: "3Dファイルは現在書き出し中です。",
    hint: "ドラッグで回転 · スクロール/ピンチで拡大 · 部品タップで詳細",
    toggle_added: "復元・補完部分を表示",
    toggle_cabin: "船室を開く",
    toggle_sizes: "寸法を表示",
    added_note: "114個の部品はNASAの図面に描かれておらず、欠落部分を独自に復元しました。",
    leg_ours: "復元部品 (114)",
    leg_named: "本文のみ記載 (33)",
    leg_finish: "表面仕上げ (59)",
    leg_doc: "NASA資料より (116)",
    meter_title: "出典内訳",
    meter_rec_short: "復元",
    meter_doc_short: "資料",
    meter_fin_short: "仕上げ",
    meter_tip: "クリックして復元部品を強調表示",
    model_notes: "実機は未製造：2022年のNASA論文に基づく3D復元モデルです。船内の空気組成は論文に未記載のため、NASAの月・火星宇宙船向け標準組成を採用しています。",
    cam_label: "視点:",
    cam_whole: "全体",
    cam_cabin: "船室",
    cam_engines: "エンジン",
    cam_top: "上面",
    fnum1: "4.5 m",
    fnum2: "27.6%",
    fnum3: "14.3 t · 約11回",
    fact1: "ノズル先端からドッキングリングまでの高さはわずか4.5 mです。",
    fact2: "着陸時の酸化剤は必要な量の4分の1強しか積んでいません。",
    fact3: "残りの14.3トンはロボットが約11往復して運びます。",
    cta_film: "本編で見る（11:08）",
    cta_passport: "寸法・部品・出典",
    sizes_summary: "主要寸法：NASA論文と3Dモデルの照合（13項目）",
    sizes_footnote: "* NASA図面から計測（残り4項目は本文に明記）",
    th_size: "項目",
    th_nasa: "NASA (m)",
    th_ours: "制作モデル (m)",
    th_diff: "差",
    th_where: "出典箇所",
    footer_left: "© Star Meridian · 公表資料をもとにBlenderで制作（スクリプト作成にAIを使用）。モデル：CC BY-NC-SA 4.0 · 表：CC BY 4.0 · コード：MIT。NASAとは無関係です。",
    report_err: "誤りを発見したら Issue へ",
    cls_document: "NASA資料より",
    cls_named: "NASA本文に記載",
    cls_finish: "表面仕上げ",
    cls_ours: "復元部品",
    dim_height: "4.5 m ノズル〜ドッキングリング",
    dim_width: "7.2 m タンク外径",
    dim_cabin: "2.3 m 船室",
    dim_human: "1.8 m 人物比較",
    mesh_note: "プレビュー画像は本編映像用の砂埃付きモデルです。ブラウザ上で回転するのは軽量版3Dモデル（13.5 MB）です。",
    tour_label: "主要部位:",
    insp_idle: "部品にカーソルを合わせるか、下の主要部位を選んでください。",
    insp_clear: "閉じる ×",
    cls_tour: "主要部位"
  },
  ko: {
    nav_all: "모든 모델",
    eyebrow: "FILM 1 · MAV 2022",
    title: "화성에서 우주인 두 명을 쏘아 올릴 로켓",
    subtitle: "NASA, 2022년. 콘셉트(미제작).",
    load_btn: "모델 돌려 보기",
    loading: "3D 모델 불러오는 중...",
    missing_model: "3D 파일을 준비 중입니다.",
    hint: "드래그하여 회전 · 스크롤/핀치로 확대 · 부품을 탭해 출처 확인",
    toggle_added: "복원된 부품 표시",
    toggle_cabin: "선실 열기",
    toggle_sizes: "치수 보기",
    added_note: "114개 부품은 NASA 도면에 그려져 있지 않아 빠진 부분을 직접 복원했습니다.",
    leg_ours: "복원 부품 (114)",
    leg_named: "본문 언급 (33)",
    leg_finish: "표면 마감 (59)",
    leg_doc: "NASA 문서 (116)",
    meter_title: "출처 비율",
    meter_rec_short: "복원",
    meter_doc_short: "문서",
    meter_fin_short: "마감",
    meter_tip: "클릭하여 복원된 부품 강조",
    model_notes: "실제 미제작: 2022년 NASA 논문 기반 3D 복원 모델입니다. 선실 공기 조성은 논문에 명시되지 않아 NASA의 달·화성 우주선 표준 기준을 적용했습니다.",
    cam_label: "시점:",
    cam_whole: "전체",
    cam_cabin: "선실",
    cam_engines: "엔진",
    cam_top: "상단",
    fnum1: "4.5 m",
    fnum2: "27.6%",
    fnum3: "14.3 t · ~11회",
    fact1: "노즐 끝에서 도킹 링까지 높이가 4.5 m에 불과합니다.",
    fact2: "착륙 시 필요한 산화제의 4분의 1 조금 넘게만 싣고 내립니다.",
    fact3: "나머지 14.3톤은 로봇이 약 11번 오가며 채워 넣습니다.",
    cta_film: "본편에서 보기 (11:08)",
    cta_passport: "치수, 부품 및 출처",
    sizes_summary: "주요 치수: NASA 문서와 우리 3D 모델 대조 (13항목)",
    sizes_footnote: "* NASA 도면에서 측정 (나머지 4개는 본문에 명시)",
    th_size: "항목",
    th_nasa: "NASA, m",
    th_ours: "모델, m",
    th_diff: "차이",
    th_where: "출처 위치",
    footer_left: "© Star Meridian · 공개 문서를 바탕으로 Blender로 제작 (스크립트 작성에 AI 활용). 모델: CC BY-NC-SA 4.0 · 표: CC BY 4.0 · 코드: MIT. NASA와 무관합니다.",
    report_err: "오류를 찾으셨나요? Issue 열기",
    cls_document: "NASA 문서",
    cls_named: "NASA 본문 언급",
    cls_finish: "표면 마감",
    cls_ours: "복원 부품",
    dim_height: "4.5 m 노즐~도킹 링",
    dim_width: "7.2 m 탱크 외경",
    dim_cabin: "2.3 m 선실",
    dim_human: "1.8 m 사람 크기",
    mesh_note: "미리보기 이미지는 본편 영상용 먼지·질감이 적용된 모델이며, 브라우저에서는 웹 최적화 3D 모델(13.5 MB)이 회전합니다.",
    tour_label: "주요 부위:",
    insp_idle: "부품 위에 마우스를 올리거나 아래 주요 부위를 선택하세요.",
    insp_clear: "닫기 ×",
    cls_tour: "주요 부위"
  },
  ru: {
    nav_all: "Все модели",
    eyebrow: "ФИЛЬМ 1 · MAV 2022",
    title: "Ракета, которая должна поднять двух астронавтов с Марса",
    subtitle: "NASA, 2022. Проект, никогда не строилась.",
    load_btn: "Покрутить модель",
    loading: "Загружаем 3D-модель...",
    missing_model: "3D-файл ещё выгружается — загляните чуть позже.",
    hint: "Тяните для вращения · Колёсико/щипок — масштаб · Нажмите на деталь для справки",
    toggle_added: "Показать реконструкцию",
    toggle_cabin: "Открыть кабину",
    toggle_sizes: "Показать размеры",
    added_note: "114 деталей не было на чертежах NASA — мы восстановили недостающее сами.",
    leg_ours: "Реконструкция (114)",
    leg_named: "Названо в тексте (33)",
    leg_finish: "Отделка и крепежи (59)",
    leg_doc: "По чертежам NASA (116)",
    meter_title: "Документальность",
    meter_rec_short: "реконструкция",
    meter_doc_short: "док.",
    meter_fin_short: "отделка",
    meter_tip: "Нажмите, чтобы подсветить восстановленные детали",
    model_notes: "Построено не было: 3D-модель по документу NASA 2022 года. Состав воздуха в кабине в статье не указан — взят стандарт NASA для лунных и марсианских кораблей.",
    cam_label: "Вид:",
    cam_whole: "Вся ракета",
    cam_cabin: "Кабина",
    cam_engines: "Двигатели",
    cam_top: "Сверху",
    fnum1: "4,5 м",
    fnum2: "27,6 %",
    fnum3: "14,3 т · ~11",
    fact1: "От среза сопла до стыковочного кольца всего 4,5 метра.",
    fact2: "Она садится чуть больше чем с четвертью нужного окислителя.",
    fact3: "Остальные 14,3 тонны робот привезёт примерно за 11 рейсов.",
    cta_film: "Смотреть в фильме, 11:08",
    cta_passport: "Размеры, детали и источники",
    sizes_summary: "Главные размеры: документ NASA и наша 3D-модель (13 проверок)",
    sizes_footnote: "* измерено по чертежу NASA (остальные четыре размера напечатаны в тексте)",
    th_size: "Размер",
    th_nasa: "NASA, м",
    th_ours: "Наша модель, м",
    th_diff: "Разница",
    th_where: "Откуда",
    footer_left: "© Star Meridian · Собрано в Blender по документам, скрипты написаны с помощью ИИ. Модель: CC BY-NC-SA 4.0 · Таблицы: CC BY 4.0 · Код: MIT. Не связано с NASA.",
    report_err: "Нашли ошибку? Открыть issue",
    cls_document: "По чертежам NASA",
    cls_named: "Названо в тексте NASA",
    cls_finish: "Отделка и крепежи",
    cls_ours: "Реконструкция",
    dim_height: "4,5 м от сопла до кольца",
    dim_width: "7,2 м по кругу баков",
    dim_cabin: "2,3 м кабина",
    dim_human: "1,8 м человек",
    mesh_note: "На превью показана модель из фильма с пылью и износом; в браузере крутится облегчённая веб-модель (13,5 МБ).",
    tour_label: "Главные узлы:",
    insp_idle: "Наведите курсор на деталь или выберите главный узел ниже.",
    insp_clear: "Сбросить ×",
    cls_tour: "Главный узел"
  },
  zh: {
    nav_all: "全部模型",
    eyebrow: "FILM 1 · MAV 2022",
    title: "将两名宇航员送离火星的火箭",
    subtitle: "NASA，2022年概念方案，从未建造。",
    load_btn: "旋转查看模型",
    loading: "正在加载3D模型...",
    missing_model: "3D文件正在导出，请稍后查看。",
    hint: "拖动旋转 · 滚轮/双指缩放 · 点击部件查看来源",
    toggle_added: "显示复原部件",
    toggle_cabin: "打开座舱",
    toggle_sizes: "显示尺寸",
    added_note: "114个部件未在NASA图纸中画出，由我们据工程资料自行复原补全。",
    leg_ours: "复原部件 (114)",
    leg_named: "仅正文提及 (33)",
    leg_finish: "表面细节 (59)",
    leg_doc: "源自NASA图纸 (116)",
    meter_title: "文献依据",
    meter_rec_short: "复原",
    meter_doc_short: "文献",
    meter_fin_short: "细节",
    meter_tip: "点击高亮显示复原部件",
    model_notes: "从未建造：依据2022年NASA论文复原的3D模型。论文未注明座舱空气成分，此处采用NASA为月球和火星飞船建议的标准气体配置。",
    cam_label: "视角：",
    cam_whole: "整体",
    cam_cabin: "座舱",
    cam_engines: "发动机",
    cam_top: "顶部",
    fnum1: "4.5 m",
    fnum2: "27.6%",
    fnum3: "14.3 t · 约11次",
    fact1: "从喷口到对接环总高仅有4.5米。",
    fact2: "着陆时只携带了略多于四分之一的氧化剂。",
    fact3: "其余14.3吨需由机器人往返约11次运送加注。",
    cta_film: "在影片中观看（11:08）",
    cta_passport: "尺寸、部件与资料来源",
    sizes_summary: "主要尺寸：NASA文件与我们的3D模型对照（13项核验）",
    sizes_footnote: "* 依据NASA图纸量取（其余4项在正文中直接给出）",
    th_size: "项目",
    th_nasa: "NASA (m)",
    th_ours: "模型 (m)",
    th_diff: "差值",
    th_where: "出处",
    footer_left: "© Star Meridian · 依据公开文件在Blender中制作，脚本借助AI编写。模型：CC BY-NC-SA 4.0 · 表格：CC BY 4.0 · 代码：MIT。与NASA无关。",
    report_err: "发现错误？提交 Issue",
    cls_document: "源自NASA图纸",
    cls_named: "NASA正文提及",
    cls_finish: "表面细节",
    cls_ours: "复原部件",
    dim_height: "4.5 m 喷口至对接环",
    dim_width: "7.2 m 储箱包络直径",
    dim_cabin: "2.3 m 座舱",
    dim_human: "1.8 m 人物比例",
    mesh_note: "预览图为影片中的风化积尘版本；浏览器中可交互旋转的是网页精简版3D模型（13.5 MB）。",
    tour_label: "核心部件：",
    insp_idle: "将鼠标移到任意部件上，或点击下方核心部件查看说明。",
    insp_clear: "清除 ×",
    cls_tour: "核心部件"
  }
};

let currentLang = "en";
let modelSizeMB = 13.5;
const partsMap = new Map();
let partClassCounts = { document: 116, named: 33, finish: 59, ours: 114 };

function updateReconMeter() {
  const meter = document.getElementById("recon-meter");
  if (!meter) return;
  const c = partClassCounts;
  const total = c.document + c.named + c.finish + c.ours;
  if (!total) return;

  const setW = (id, count) => {
    const el = document.getElementById(id);
    if (el) el.style.width = `${((count / total) * 100).toFixed(2)}%`;
  };
  setW("seg-doc", c.document);
  setW("seg-named", c.named);
  setW("seg-finish", c.finish);
  setW("seg-ours", c.ours);

  // Largest-remainder integer percentages summing to 100% across 3 viewer buckets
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
  if (modelLoaded) meter.classList.add("visible");
}

function t(key) {
  return (COPY[currentLang] && COPY[currentLang][key]) || COPY.en[key] || key;
}

function updateLoadBtnLabel() {
  const btn = document.getElementById("load-btn");
  if (!btn || btn.disabled) return;
  if (modelSizeMB !== null) {
    const comma = currentLang === "de" || currentLang === "es" || currentLang === "ru";
    const num = comma ? modelSizeMB.toFixed(1).replace(".", ",") : modelSizeMB.toFixed(1);
    const unit = currentLang === "ru" ? "МБ" : "MB";
    btn.textContent = `${t("load_btn")} (${num} ${unit})`;
  } else {
    btn.textContent = t("load_btn");
  }
}

function detectLang() {
  const saved = (() => { try { return localStorage.getItem("sm_lang"); } catch (_) { return null; } })();
  if (saved && COPY[saved]) return saved;
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("de")) return "de";
  if (nav.startsWith("es")) return "es";
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("ko")) return "ko";
  if (nav.startsWith("ru")) return "ru";
  if (nav.startsWith("zh")) return "zh";
  return "en";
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
    b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === currentLang));
  });
  updateLoadBtnLabel();
  updateSizeLabelTexts();
  updateTourLabels();
  updateReconMeter();
  refreshInspector();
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

// Auto-detect NASA NTRS availability on page load; seamlessly route to Wayback Machine if NTRS is down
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

// Render citations safely with clearly visible clickable links (NTRS IDs & URLs)
function renderSourceLinks(container, text) {
  container.textContent = "";
  if (!text) return;
  const re = /((?:NASA\s+)?NTRS\s+(\d{8,})|https?:\/\/[^\s;,)]+)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      container.appendChild(document.createTextNode(text.slice(last, m.index)));
    }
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
    } else {
      a.dataset.origHref = m[1];
      a.href = resolveSourceHref(m[1]);
      a.textContent = m[1].replace(/^https?:\/\//, "");
    }
    container.appendChild(a);
    last = re.lastIndex;
  }
  if (last < text.length) {
    container.appendChild(document.createTextNode(text.slice(last)));
  }
}

async function initMetadata() {
  // Poster fallback if preview PNG is not yet present
  const posterImg = document.getElementById("poster-img");
  const fallback = document.getElementById("poster-fallback");
  posterImg.addEventListener("error", () => {
    posterImg.style.display = "none";
    fallback.style.display = "block";
  });

  // Load parts.csv for part inspector and dynamic reconstruction % meter
  try {
    const resp = await fetch(PARTS_CSV_URL);
    if (resp.ok) {
      const rows = parseCSV(await resp.text());
      const counts = { document: 0, named: 0, finish: 0, ours: 0 };
      for (const r of rows) {
        if (r.object) {
          const objKey = r.object.toLowerCase();
          partsMap.set(objKey, r);
          if (!objKey.endsWith("_front") && objKey !== "rk_cab_section") {
            const cls = (r.class || "").toLowerCase();
            if (cls in counts) counts[cls] += 1;
          }
        }
      }
      if (counts.document + counts.named + counts.finish + counts.ours > 0) {
        partClassCounts = counts;
        updateReconMeter();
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
        const cells = [r["size"], nasaVal, r["our model, m"], r["difference, %"] ? `${r["difference, %"]}%` : ""];
        for (const c of cells) {
          const td = document.createElement("td");
          td.textContent = c || "";
          tr.appendChild(td);
        }
        const whereTd = document.createElement("td");
        if (r["where"]) {
          const a = document.createElement("a");
          a.className = "src-link";
          a.dataset.origHref = PRIMARY_SOURCE_URL;
          a.dataset.origTitle = PRIMARY_SOURCE_LABEL;
          a.href = resolveSourceHref(PRIMARY_SOURCE_URL);
          a.target = "_blank";
          a.rel = "noopener";
          a.title = !ntrsOnline && PRIMARY_SOURCE_URL.includes("ntrs.nasa.gov")
            ? `${PRIMARY_SOURCE_URL} (opened via Web Archive while NASA NTRS is down)`
            : PRIMARY_SOURCE_LABEL;
          a.textContent = r["where"];
          whereTd.appendChild(a);
        }
        tr.appendChild(whereTd);
        tbody.appendChild(tr);
      }
    }
  } catch (_) {}
  // Load per-model guided tour stops (tour.json)
  try {
    const resp = await fetch(TOUR_JSON_URL);
    if (resp.ok) {
      const data = await resp.json();
      if (data && Array.isArray(data.stops) && data.stops.length) {
        tourStops = data.stops;
        renderTourButtons();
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
let hoverMatCache = new WeakMap();
let pinMatCache = new WeakMap();
let state = { added: false, cabinOpen: false, showSizes: false };
let modelCenter = new THREE.Vector3();
let modelSize = new THREE.Vector3(7, 8, 7);
let modelBox = new THREE.Box3();
let hoveredMesh = null;
let selectedMesh = null;
let tourStops = [];
let activeTourStop = null;
let modelLoaded = false;
let flyAnim = null;
let updateCallouts = () => {};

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
    if (cur.userData && (cur.userData.cabin_wall || cur.userData.cabin_front || cur.userData.removable_wall || cur.userData.role === "cabin_wall")) {
      return true;
    }
    if (/(cabin_wall|cabin_front|cab_wall|wall_front|cutaway|removable)/.test(n)) return true;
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

function pickLoc(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[currentLang] || obj.en || "";
}

function getHighlightMaterial(baseMat, strong) {
  if (!baseMat) return baseMat;
  const cache = strong ? pinMatCache : hoverMatCache;
  if (Array.isArray(baseMat)) {
    return baseMat.map((m) => getHighlightMaterial(m, strong));
  }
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
    for (const p of stop.matchPrefixes) {
      if (n.startsWith(p.toLowerCase())) return true;
    }
    cur = cur.parent;
  }
  return false;
}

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

    if (isPinned || isTourHit) {
      m.material = getHighlightMaterial(baseMat, true);
    } else if (isHovered) {
      m.material = getHighlightMaterial(baseMat, false);
    } else if (baseMat) {
      m.material = baseMat;
    }
  }
  if (cabinLight) cabinLight.intensity = state.cabinOpen ? 1.2 : 0;
  if (sizeOverlayGroup) sizeOverlayGroup.visible = state.showSizes;
  projectSizeLabels();
}

function cancelFly() {
  flyAnim = null;
}

function flyTo(pos, target, durationMs = 700) {
  if (!camera || !controls) return;
  if (durationMs <= 0) {
    cancelFly();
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
  const maxDim = Math.max(modelSize.x, modelSize.y, modelSize.z);
  const dist = maxDim * 1.38;
  const c = modelCenter;
  let pos, tgt;
  if (preset === "whole") {
    const far = Math.max(dist, fitDistance(THREE, camera, modelSize));      // the whole rocket fits a narrow phone
    pos = new THREE.Vector3(c.x + far * 0.72, c.y + far * 0.16, c.z + far * 0.67);
    tgt = c.clone();
  } else if (preset === "cabin") {
    pos = new THREE.Vector3(-0.35, 6.95, 3.60);
    tgt = new THREE.Vector3(0.02, 6.30, 0);
  } else if (preset === "engines") {
    pos = new THREE.Vector3(3.85, 2.55, 3.95);
    tgt = new THREE.Vector3(0, 4.05, 0);
  } else if (preset === "top") {
    pos = new THREE.Vector3(c.x + 0.2, modelBox.max.y + dist * 0.95, c.z + 0.6);
    tgt = c.clone();
  } else {
    return;
  }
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
    lbl.textContent = pickLoc(stop.label);
    btn.append(dot, lbl);
    btn.addEventListener("click", () => activateTourStop(stop));
    host.appendChild(btn);
  }
  row.style.display = "flex";
}

function updateTourLabels() {
  if (!tourStops.length) return;
  document.querySelectorAll(".tour-btn").forEach((btn) => {
    const stop = tourStops.find((s) => s.id === btn.dataset.stopId);
    const lbl = btn.querySelector(".tour-btn-text");
    if (stop && lbl) lbl.textContent = pickLoc(stop.label);
  });
}

function syncTourButtonsUI() {
  document.querySelectorAll(".tour-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(Boolean(activeTourStop && activeTourStop.id === btn.dataset.stopId)));
  });
}

function activateTourStop(stop) {
  if (!modelLoaded) return;
  trackEvent("ev-tour-mav-2022", "MAV 2022: Guided key part");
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
    const cabBtn = document.getElementById("btn-cabin");
    if (cabBtn) cabBtn.setAttribute("aria-pressed", String(state.cabinOpen));
  }
  if (Array.isArray(stop.camera) && Array.isArray(stop.target)) {
    flyTo(
      new THREE.Vector3(stop.camera[0], stop.camera[1], stop.camera[2]),
      new THREE.Vector3(stop.target[0], stop.target[1], stop.target[2]),
      750
    );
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
    {
      box: document.getElementById("stage-hud"),
      nameEl: document.getElementById("hud-name"),
      clsEl: document.getElementById("hud-class"),
      descEl: document.getElementById("hud-desc"),
      metaEl: document.getElementById("hud-meta"),
      clearEl: document.getElementById("hud-clear"),
      isHud: true
    },
    {
      box: document.getElementById("inspector-box"),
      nameEl: document.getElementById("insp-name"),
      clsEl: document.getElementById("insp-class"),
      descEl: document.getElementById("insp-desc"),
      metaEl: document.getElementById("insp-meta"),
      clearEl: document.getElementById("insp-clear"),
      isHud: false
    }
  ];

  const meshToShow = selectedMesh || hoveredMesh;
  for (const ui of targets) {
    if (!ui.box) continue;
    if (meshToShow) {
      const info = getMeshInfo(meshToShow);
      ui.nameEl.textContent = info.name;
      ui.clsEl.textContent = t(`cls_${info.cls}`);
      ui.clsEl.className = `class-tag class-${info.cls}`;
      ui.descEl.textContent = info.note || "";
      renderSourceLinks(ui.metaEl, info.source || "");
      const pinned = Boolean(selectedMesh);
      ui.clearEl.classList.toggle("visible", pinned);
      ui.box.classList.add("active");
      if (ui.isHud) ui.box.classList.toggle("pinned", pinned);
    } else if (activeTourStop) {
      ui.nameEl.textContent = pickLoc(activeTourStop.title);
      ui.clsEl.textContent = t("cls_tour");
      ui.clsEl.className = "class-tag class-tour";
      ui.descEl.textContent = pickLoc(activeTourStop.desc);
      renderSourceLinks(ui.metaEl, activeTourStop.source || "");
      ui.clearEl.classList.add("visible");
      ui.box.classList.add("active");
      if (ui.isHud) ui.box.classList.add("pinned");
    } else {
      ui.clearEl.classList.remove("visible");
      ui.box.classList.remove("active");
      if (ui.isHud) ui.box.classList.remove("pinned");
    }
  }
}

function enableControls() {
  modelLoaded = true;
  ["btn-added", "btn-cabin", "btn-sizes"].forEach((id) => {
    document.getElementById(id).disabled = false;
  });
  document.querySelectorAll(".cam-btn, .tour-btn").forEach((b) => { b.disabled = false; });
  document.getElementById("stage-hint").style.display = "block";
  const hud = document.getElementById("stage-hud");
  if (hud) hud.style.display = "block";
  updateReconMeter();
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
  keyLight.position.set(13, 18, 11);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 4;
  keyLight.shadow.camera.far = 48;
  keyLight.shadow.camera.left = -9;
  keyLight.shadow.camera.right = 9;
  keyLight.shadow.camera.top = 9;
  keyLight.shadow.camera.bottom = -9;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.025;
  scene.add(keyLight);
  scene.add(keyLight.target);

  const rimLight = new THREE.DirectionalLight(0x98bce6, 0.95);
  rimLight.position.set(-12, 9, -11);
  scene.add(rimLight);

  const hemi = new THREE.HemisphereLight(0xaec4e3, 0x6b3e26, 0.42);
  scene.add(hemi);

  cabinLight = new THREE.PointLight(0xffe8c8, 0, 4.2, 1.5);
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
          const isScale = isBakedScaleMesh(obj);
          if (isScale) bakedScaleMeshes.push(obj);
          if (isCabinSectionMesh(obj)) cabinSectionMeshes.push(obj);
          obj.castShadow = !isScale;
          obj.receiveShadow = !isScale;
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const mat of mats) {
              if ("envMapIntensity" in mat) mat.envMapIntensity = 0.85;
            }
          }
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

      // Center directional shadow frustum on vehicle
      keyLight.target.position.copy(modelCenter);
      keyLight.position.set(modelCenter.x + 12, modelCenter.y + 14, modelCenter.z + 10);

      // Subtle grounded Martian shadow pad (FrontSide only so underside engine view stays unobstructed)
      const padTexCanvas = document.createElement("canvas");
      padTexCanvas.width = 256;
      padTexCanvas.height = 256;
      const pctx = padTexCanvas.getContext("2d");
      const grad = pctx.createRadialGradient(128, 128, 12, 128, 128, 126);
      grad.addColorStop(0, "rgba(116, 74, 48, 0.34)");
      grad.addColorStop(0.55, "rgba(74, 48, 34, 0.16)");
      grad.addColorStop(1, "rgba(16, 18, 24, 0.0)");
      pctx.fillStyle = grad;
      pctx.fillRect(0, 0, 256, 256);
      const padTex = new THREE.CanvasTexture(padTexCanvas);

      const padGeo = new THREE.CircleGeometry(7.2, 64);
      padGeo.rotateX(-Math.PI / 2);
      const groundTint = new THREE.Mesh(
        padGeo,
        new THREE.MeshBasicMaterial({ map: padTex, transparent: true, depthWrite: false, side: THREE.FrontSide })
      );
      groundTint.position.set(modelCenter.x, modelBox.min.y - 0.002, modelCenter.z);
      groundTint.raycast = () => {};
      scene.add(groundTint);

      const shadowCatcher = new THREE.Mesh(
        padGeo,
        new THREE.ShadowMaterial({ opacity: 0.48, side: THREE.FrontSide })
      );
      shadowCatcher.position.set(modelCenter.x, modelBox.min.y + 0.001, modelCenter.z);
      shadowCatcher.receiveShadow = true;
      shadowCatcher.raycast = () => {};
      scene.add(shadowCatcher);

      buildSizeOverlay();
      updateCallouts = addCallouts({ THREE, scene, camera, viewport: document.getElementById("viewport"), loader, groundY: modelBox.min.y, figureUrl: "./mav-2022/figure_scale.glb", isHidden: () => state.cabinOpen });
      setCameraView("whole", true);
      applyVisualStates();
      enableControls();

      document.getElementById("poster-layer").style.display = "none";

      // The rocket file holds a plain cabin; the detailed cabin comes in a second file and takes its place
      loader.load(CABIN_URL, (g) => {
        const isPlain = (m) => { for (let c = m; c; c = c.parent) if (cleanNodeName(c.name).startsWith("in_")) return true; return false; };
        const plain = allMeshes.filter(isPlain);
        if (plain.includes(selectedMesh)) clearSelection();
        if (plain.includes(hoveredMesh)) hoveredMesh = null;
        allMeshes = allMeshes.filter((m) => !plain.includes(m));
        cabinRemovableMeshes = cabinRemovableMeshes.filter((m) => !plain.includes(m));
        plain.forEach((m) => { originalMaterials.delete(m); m.removeFromParent(); });
        scene.add(g.scene);
        g.scene.traverse((m) => {
          if (!m.isMesh) return;
          allMeshes.push(m);
          originalMaterials.set(m, m.material);
          if (isCabinCoverMesh(m)) cabinRemovableMeshes.push(m);
          m.castShadow = m.receiveShadow = true;
          for (const mat of Array.isArray(m.material) ? m.material : [m.material]) if ("envMapIntensity" in mat) mat.envMapIntensity = 0.85;
        });
        applyVisualStates();
      });

      controls.addEventListener("start", cancelFly);

      // Hover + click/tap raycaster for part inspector & highlight
      const raycaster = new THREE.Raycaster();
      const ptr = new THREE.Vector2();
      let downX = 0, downY = 0;
      let isPointerDown = false;
      let lastHoverCheck = 0;

      const pickMeshAt = (clientX, clientY) => {
        const rect = renderer.domElement.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        ptr.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        ptr.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ptr, camera);
        const visible = allMeshes.filter((m) => m.visible && !bakedScaleMeshes.includes(m));
        const hits = raycaster.intersectObjects(visible, false);
        return hits.length ? hits[0].object : null;
      };

      renderer.domElement.addEventListener("pointerdown", (e) => {
        isPointerDown = true;
        downX = e.clientX;
        downY = e.clientY;
        const hint = document.getElementById("stage-hint");
        if (hint) hint.classList.add("hidden");
      });

      renderer.domElement.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch" || isPointerDown) return;
        const now = performance.now();
        if (now - lastHoverCheck < 45) return;
        lastHoverCheck = now;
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

      window.addEventListener("pointerup", () => { isPointerDown = false; });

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
        if (flyAnim) {
          const elapsed = performance.now() - flyAnim.startTime;
          const raw = Math.min(1, elapsed / flyAnim.duration);
          const ease = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
          camera.position.lerpVectors(flyAnim.startPos, flyAnim.endPos, ease);
          controls.target.lerpVectors(flyAnim.startTarget, flyAnim.endTarget, ease);
          if (raw >= 1) flyAnim = null;
        }
        controls.update();
        updateCallouts();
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

// Privacy-friendly interaction counters (once per visit per action, no cookies)
const trackedEvents = new Set();
function trackEvent(name, title) {
  if (trackedEvents.has(name)) return;
  trackedEvents.add(name);
  if (window.goatcounter && typeof window.goatcounter.count === "function") {
    window.goatcounter.count({ path: name, title: title || name, event: true });
  }
}

// Wire UI
document.getElementById("load-btn").addEventListener("click", () => {
  trackEvent("ev-load-3d-mav-2022", "MAV 2022: Turn 3D model");
  loadModel();
});

function toggleReconstructedMode() {
  if (!modelLoaded) return;
  state.added = !state.added;
  if (state.added) trackEvent("ev-show-added-mav-2022", "MAV 2022: Show reconstructed parts");
  const btn = document.getElementById("btn-added");
  const meter = document.getElementById("recon-meter");
  if (btn) btn.setAttribute("aria-pressed", String(state.added));
  if (meter) meter.setAttribute("aria-pressed", String(state.added));
  document.getElementById("added-caption").classList.toggle("visible", state.added);
  applyVisualStates();
}

document.getElementById("btn-added").addEventListener("click", toggleReconstructedMode);
const reconMeterBtn = document.getElementById("recon-meter");
if (reconMeterBtn) reconMeterBtn.addEventListener("click", toggleReconstructedMode);

document.getElementById("btn-cabin").addEventListener("click", (e) => {
  state.cabinOpen = !state.cabinOpen;
  if (state.cabinOpen) trackEvent("ev-open-cabin-mav-2022", "MAV 2022: Open the cabin");
  e.currentTarget.setAttribute("aria-pressed", String(state.cabinOpen));
  applyVisualStates();
  if (state.cabinOpen) setCameraView("cabin");
});

document.getElementById("btn-sizes").addEventListener("click", (e) => {
  state.showSizes = !state.showSizes;
  if (state.showSizes) trackEvent("ev-show-sizes-mav-2022", "MAV 2022: Show sizes");
  e.currentTarget.setAttribute("aria-pressed", String(state.showSizes));
  applyVisualStates();
});

const watchBarBtn = document.getElementById("btn-watch-film");
if (watchBarBtn) {
  watchBarBtn.addEventListener("click", () => {
    trackEvent("ev-watch-film-bar-mav-2022", "MAV 2022: See it in the film (top bar)");
  });
}

document.getElementById("insp-clear").addEventListener("click", clearSelection);
const hudClear = document.getElementById("hud-clear");
if (hudClear) hudClear.addEventListener("click", clearSelection);

document.querySelectorAll(".cam-btn").forEach((b) => {
  b.addEventListener("click", () => {
    activeTourStop = null;
    syncTourButtonsUI();
    applyVisualStates();
    refreshInspector();
    setCameraView(b.getAttribute("data-view"));
  });
});

document.querySelectorAll(".lang-btn").forEach((b) => {
  b.addEventListener("click", () => setLang(b.getAttribute("data-lang")));
});
setLang(detectLang());
checkNtrsHealth();
initMetadata();
