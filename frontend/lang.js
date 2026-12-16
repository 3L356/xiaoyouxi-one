// ==============================================
// 多语言配置文件 lang.js
// 用途：首页游戏列表卡片自动翻译
// 规则：
// 1. 保留 zh 中文，国内本地调试自动显示中文
// 2. 其余为海外高流量语种，海外访客浏览器语言自动匹配
// 3. 无法识别的浏览器语言，默认回退 en 英文
// 4. 新增游戏规则：每个语种内统一添加 xxx_title、xxx_desc
//    首页卡片标签写上 data-i18n="xxx_title" / data-i18n="xxx_desc"
// 5. 【重要】此脚本只作用首页列表，games 里面独立游戏页面不受控制
// 6. 当前语种缺少某个 key 时，自动回退英文；英文也没有才显示 key
// ==============================================
const langPack = {
  // 中文 - 本地调试使用
  <!--zh: {
    site_title: "小游戏合集",
    site_sub: "免费休闲小游戏",
    search_text: "搜索游戏...",
    catch_title: "接球游戏",
    catch_desc: "移动挡板接住小球",
    snake_title: "贪吃蛇",
    snake_desc: "吃掉食物，避开墙壁",
    breakout_title: "打砖块",
    breakout_desc: "弹球击碎所有砖块",
    match3_title: "三消宝石",
    match3_desc: "连线相同宝石消除",
    runner_title: "跑酷跳跃",
    runner_desc: "向前奔跑，跳过障碍",
    shoot_plane_title: "飞机射击",
    shoot_plane_desc: "击落气球，躲避陨石",
    footer_text: "© Mini Games"
  },-->
  // 英语 - 默认兜底语言
  en: {
    site_title: "Mini Games",
    site_sub: "Free casual games",
    search_text: "Search games...",
    catch_title: "Catch Ball",
    catch_desc: "Move paddle to catch the ball",
    snake_title: "Snake Game",
    snake_desc: "Eat food and avoid walls",
    breakout_title: "Brick Breaker",
    breakout_desc: "Bounce the ball and break bricks",
    match3_title: "Match 3 Gems",
    match3_desc: "Connect matching gems",
    runner_title: "Runner Jump",
    runner_desc: "Run forward and jump obstacles",
    shoot_plane_title: "Plane Shooter",
    shoot_plane_desc: "Shoot balloons and dodge meteors",
    footer_text: "© Mini Games"
  },

  // 韩语
  ko: {
    site_title: "미니 게임",
    site_sub: "무료 캐주얼 게임",
    search_text: "게임 검색...",
    catch_title: "공 잡기",
    catch_desc: "패들을 움직여 공을 받으세요",
    snake_title: "스네이크 게임",
    snake_desc: "먹이를 먹고 벽을 피하세요",
    breakout_title: "벽돌 깨기",
    breakout_desc: "공을 튕겨 벽돌을 깨세요",
    match3_title: "보석 매치 3",
    match3_desc: "같은 보석을 연결하세요",
    runner_title: "러너 점프",
    runner_desc: "앞으로 달리며 장애물을 넘으세요",
    shoot_plane_title: "비행기 슈팅",
    shoot_plane_desc: "풍선을 쏘고 운석을 피하세요",
    footer_text: "© Mini Games"
  },

  // 西班牙语（西班牙、拉美大流量）
  es: {
    site_title: "Mini Juegos",
    site_sub: "Juegos casuales gratuitos",
    search_text: "Buscar juegos...",
    catch_title: "Atrapar Pelota",
    catch_desc: "Mueve la paleta para atrapar la pelota",
    snake_title: "Juego de la Serpiente",
    snake_desc: "Come comida y evita las paredes",
    breakout_title: "Rompe Ladrillos",
    breakout_desc: "Rebota la pelota y rompe los ladrillos",
    match3_title: "Match 3 de Gemas",
    match3_desc: "Conecta gemas iguales",
    runner_title: "Runner Jump",
    runner_desc: "Corre y salta los obstáculos",
    shoot_plane_title: "Avión Shooter",
    shoot_plane_desc: "Dispara globos y esquiva meteoritos",
    footer_text: "© Mini Games"
  },

  // 法语
  fr: {
    site_title: "Mini Jeux",
    site_sub: "Jeux décontractés gratuits",
    search_text: "Rechercher des jeux...",
    catch_title: "Attraper la Balle",
    catch_desc: "Déplace la raquette pour attraper la balle",
    snake_title: "Jeu du Serpent",
    snake_desc: "Mange la nourriture, évite les murs",
    breakout_title: "Casse-Briques",
    breakout_desc: "Fais rebondir la balle et casse les briques",
    match3_title: "Match 3 de Gemmes",
    match3_desc: "Relie les gemmes identiques",
    runner_title: "Runner Jump",
    runner_desc: "Cours et saute les obstacles",
    shoot_plane_title: "Avion Tireur",
    shoot_plane_desc: "Tire sur les ballons et évite les météores",
    footer_text: "© Mini Games"
  },

  // 德语
  de: {
    site_title: "Mini-Spiele",
    site_sub: "Kostenlose Gelegenheitsspiele",
    search_text: "Spiele suchen...",
    catch_title: "Ball Fangen",
    catch_desc: "Bewege den Schläger, um den Ball zu fangen",
    snake_title: "Schlangenspiel",
    snake_desc: "Iss Futter, vermeide Wände",
    breakout_title: "Steinbrecher",
    breakout_desc: "Lass den Ball prallen und zerbrich Steine",
    match3_title: "Edelstein Match 3",
    match3_desc: "Verbinde gleiche Edelsteine",
    runner_title: "Runner Sprung",
    runner_desc: "Laufe und springe über Hindernisse",
    shoot_plane_title: "Flugzeug Shooter",
    shoot_plane_desc: "Schieße Ballons ab und weiche Meteoriten aus",
    footer_text: "© Mini Games"
  },

  // 葡萄牙语（巴西流量很高）
  pt: {
    site_title: "Mini Jogos",
    site_sub: "Jogos casuais grátis",
    search_text: "Buscar jogos...",
    catch_title: "Pegar a Bola",
    catch_desc: "Mova a raquete para pegar a bola",
    snake_title: "Jogo da Cobrinha",
    snake_desc: "Coma comida e evite as paredes",
    breakout_title: "Quebra Tijolos",
    breakout_desc: "Rebata a bola e quebre os tijolos",
    match3_title: "Match 3 de Gemas",
    match3_desc: "Conecte gemas iguais",
    runner_title: "Runner Jump",
    runner_desc: "Corra e pule os obstáculos",
    shoot_plane_title: "Avião Atirador",
    shoot_plane_desc: "Atire nos balões e desvie dos meteoros",
    footer_text: "© Mini Games"
  },

  // 俄语
  ru: {
    site_title: "Мини игры",
    site_sub: "Бесплатные казуальные игры",
    search_text: "Поиск игр...",
    catch_title: "Поймай мяч",
    catch_desc: "Двигай ракетку, чтобы поймать мяч",
    snake_title: "Змейка",
    snake_desc: "Ешь еду, избегай стен",
    breakout_title: "Арканоид",
    breakout_desc: "Отбивай мяч и разбивай блоки",
    match3_title: "Три в ряд",
    match3_desc: "Соединяй одинаковые камни",
    runner_title: "Бег с прыжками",
    runner_desc: "Беги вперёд и перепрыгивай препятствия",
    shoot_plane_title: "Самолёт-шутер",
    shoot_plane_desc: "Сбивай шары и уворачивайся от метеоритов",
    footer_text: "© Mini Games"
  },

  // 日语
  ja: {
    site_title: "ミニゲーム",
    site_sub: "無料カジュアルゲーム",
    search_text: "ゲームを検索...",
    catch_title: "ボールキャッチ",
    catch_desc: "パドルを動かしてボールをキャッチ",
    snake_title: "スネークゲーム",
    snake_desc: "エサを食べて壁に当たらない",
    breakout_title: "ブロックくずし",
    breakout_desc: "ボールを弾いてブロックを壊そう",
    match3_title: "宝石マッチ3",
    match3_desc: "同じ宝石をつなげて消そう",
    runner_title: "ランナージャンプ",
    runner_desc: "走って障害物を飛び越えよう",
    shoot_plane_title: "飛行機シューティング",
    shoot_plane_desc: "風船を撃ち、隕石をよけよう",
    footer_text: "© Mini Games"
  },

  // 印尼语（东南亚高流量）
  id: {
    site_title: "Mini Game",
    site_sub: "Game santai gratis",
    search_text: "Cari game...",
    catch_title: "Tangkap Bola",
    catch_desc: "Gerakkan dayung untuk menangkap bola",
    snake_title: "Game Ular",
    snake_desc: "Makan makanan dan hindari dinding",
    breakout_title: "Pemecah Bata",
    breakout_desc: "Pantulkan bola dan hancurkan bata",
    match3_title: "Match 3 Permata",
    match3_desc: "Hubungkan permata yang sama",
    runner_title: "Runner Lompat",
    runner_desc: "Berlari dan lompati rintangan",
    shoot_plane_title: "Pesawat Penembak",
    shoot_plane_desc: "Tembak balon dan hindari meteor",
    footer_text: "© Mini Games"
  },

  // 越南语
  vi: {
    site_title: "Trò Chơi Nhỏ",
    site_sub: "Trò chơi giải trí miễn phí",
    search_text: "Tìm trò chơi...",
    catch_title: "Bắt Bóng",
    catch_desc: "Di chuyển máng chặn để bắt bóng",
    snake_title: "Trò Chơi Rắn",
    snake_desc: "Ăn mồi và tránh tường",
    breakout_title: "Đập Gạch",
    breakout_desc: "Bật bóng để phá các viên gạch",
    match3_title: "Nối 3 Đá Quý",
    match3_desc: "Nối các đá quý giống nhau",
    runner_title: "Chạy Nhảy",
    runner_desc: "Chạy về phía trước và nhảy qua chướng ngại vật",
    shoot_plane_title: "Máy Bay Bắn Súng",
    shoot_plane_desc: "Bắn bóng bay và né thiên thạch",
    footer_text: "© Mini Games"
  },

  // 阿拉伯语（中东区域）
  ar: {
    site_title: "ألعاب مصغرة",
    site_sub: "ألعاب عارضة مجانية",
    search_text: "ابحث عن لعبة...",
    catch_title: "امسك الكرة",
    catch_desc: "حرك المضرب لامسك الكرة",
    snake_title: "لعبة الثعبان",
    snake_desc: "كل الطعام وابتعد عن الجدران",
    breakout_title: "كسر الطوب",
    breakout_desc: "ارتد بالكرة واكسر الطوب",
    match3_title: "مطابقة الجواهر",
    match3_desc: "اربط الجواهر المتشابهة",
    runner_title: "ركض وقفز",
    runner_desc: "اركض للأمام واقفز فوق العوائق",
    shoot_plane_title: "طائرة إطلاق نار",
    shoot_plane_desc: "أطلق على البالونات وتجنب النيازك",
    footer_text: "© Mini Games"
  },

  // 土耳其语
  tr: {
    site_title: "Mini Oyunlar",
    site_sub: "Ücretsiz rahat oyunlar",
    search_text: "Oyun ara...",
    catch_title: "Topu Yakala",
    catch_desc: "Raketi hareket ettirerek topu yakala",
    snake_title: "Yılan Oyunu",
    snake_desc: "Yemek ye, duvarlardan kaçın",
    breakout_title: "Blok Kırma",
    breakout_desc: "Topu sektir ve blokları kır",
    match3_title: "Taş Eşleştirme",
    match3_desc: "Aynı taşları birleştir",
    runner_title: "Koşu Zıplama",
    runner_desc: "İleri koş ve engelleri atla",
    shoot_plane_title: "Uçak Atış Oyunu",
    shoot_plane_desc: "Balonları vur, meteorlardan kaç",
    footer_text: "© Mini Games"
  },

  // 意大利语
  it: {
    site_title: "Mini Giochi",
    site_sub: "Giochi casual gratuiti",
    search_text: "Cerca giochi...",
    catch_title: "Cattura la Palla",
    catch_desc: "Sposta la racchetta per catturare la palla",
    snake_title: "Gioco del Serpente",
    snake_desc: "Mangia il cibo, evita i muri",
    breakout_title: "Rompi i Mattoni",
    breakout_desc: "Fa rimbalzare la palla e rompi i mattoni",
    match3_title: "Match 3 di Gemme",
    match3_desc: "Collega le gemme uguali",
    runner_title: "Runner Salto",
    runner_desc: "Corri e salta gli ostacoli",
    shoot_plane_title: "Aereo Sparatutto",
    shoot_plane_desc: "Spara ai palloncini e schiva i meteoriti",
    footer_text: "© Mini Games"
  },

  // 荷兰语
  nl: {
    site_title: "Mini Spellen",
    site_sub: "Gratis casual spellen",
    search_text: "Spellen zoeken...",
    catch_title: "Bal Vangen",
    catch_desc: "Verplaats de paddle om de bal te vangen",
    snake_title: "Slangenspel",
    snake_desc: "Eet voedsel, vermijd muren",
    breakout_title: "Bakstenen Breken",
    breakout_desc: "Kaats de bal en breek bakstenen",
    match3_title: "Edelsteen Match 3",
    match3_desc: "Verbind dezelfde edelstenen",
    runner_title: "Runner Sprong",
    runner_desc: "Ren en spring over obstakels",
    shoot_plane_title: "Vliegtuig Schieter",
    shoot_plane_desc: "Schiet ballonnen neer en ontwijk meteorieten",
    footer_text: "© Mini Games"
  },

  // 波兰语
  pl: {
    site_title: "Mini Gry",
    site_sub: "Darmowe gry casual",
    search_text: "Szukaj gier...",
    catch_title: "Złap Piłkę",
    catch_desc: "Przesuń paletkę aby złapać piłkę",
    snake_title: "Gra Wąż",
    snake_desc: "Jedz jedzenie, unikaj ścian",
    breakout_title: "Rozbij Cegły",
    breakout_desc: "Odbijaj piłkę i rozbijaj cegły",
    match3_title: "Dopasuj Klejnoty",
    match3_desc: "Łącz takie same klejnoty",
    runner_title: "Bieg i Skok",
    runner_desc: "Biegnij i skacz przez przeszkody",
    shoot_plane_title: "Samolot Strzelec",
    shoot_plane_desc: "Strzelaj balony i unikaj meteorów",
    footer_text: "© Mini Games"
  },

  // 泰语
  th: {
    site_title: "มินิเกม",
    site_sub: "เกมสบายๆ ฟรี",
    search_text: "ค้นหาเกม...",
    catch_title: "จับลูกบอล",
    catch_desc: "เลื่อนไม้ตีเพื่อจับลูกบอล",
    snake_title: "เกมงู",
    snake_desc: "กินอาหาร หลีกเลี่ยงกำแพง",
    breakout_title: "ทุบอิฐ",
    breakout_desc: "เด้งบอลแล้วทุบอิฐให้แตก",
    match3_title: "เรียงอัญมณี",
    match3_desc: "ลากอัญมณีสีเดียวกัน",
    runner_title: "วิ่งกระโดด",
    runner_desc: "วิ่งไปข้างหน้าและกระโดดข้ามสิ่งกีดขวาง",
    shoot_plane_title: "เครื่องบินยิง",
    shoot_plane_desc: "ยิงลูกโป่งและหลบอุกกาบาต",
    footer_text: "© Mini Games"
  },

  // 马来语
  ms: {
    site_title: "Permainan Mini",
    site_sub: "Permainan kasual percuma",
    search_text: "Cari permainan...",
    catch_title: "Tangkap Bola",
    catch_desc: "Gerakkan dayung untuk tangkap bola",
    snake_title: "Permainan Ular",
    snake_desc: "Makan makanan, elak dinding",
    breakout_title: "Pecah Bata",
    breakout_desc: "Pantulkan bola dan pecahkan bata",
    match3_title: "Padanan Permata",
    match3_desc: "Sambung permata yang sama",
    runner_title: "Pelari Lompat",
    runner_desc: "Lari ke hadapan dan lompati halangan",
    shoot_plane_title: "Kapal Terbang Menembak",
    shoot_plane_desc: "Tembak belon dan elak meteor",
    footer_text: "© Mini Games"
  },

  // 菲律宾语
  tl: {
    site_title: "Mini Games",
    site_sub: "Libreng casual games",
    search_text: "Maghanap ng mga laro...",
    catch_title: "Huliin ang Bola",
    catch_desc: "Ilipat ang paddle para hulihin ang bola",
    snake_title: "Ahas Game",
    snake_desc: "Kumain ng pagkain at iwasan ang pader",
    breakout_title: "Basagin ang mga Brick",
    breakout_desc: "I-bounce ang bola at basagin ang mga brick",
    match3_title: "Match 3 na Hiyas",
    match3_desc: "Pag-ugnayin ang magkatulad na hiyas",
    runner_title: "Runner Jump",
    runner_desc: "Tumakbo at tumalon sa mga hadlang",
    shoot_plane_title: "Plane Shooter",
    shoot_plane_desc: "Barilin ang mga lobo at iwasan ang meteor",
    footer_text: "© Mini Games"
  },

  // 瑞典语
  sv: {
    site_title: "Minispel",
    site_sub: "Gratis casualspel",
    search_text: "Sök spel...",
    catch_title: "Fånga Boll",
    catch_desc: "Flytta paddeln för att fånga bollen",
    snake_title: "Ormspel",
    snake_desc: "Ät mat och undvik väggar",
    breakout_title: "Murgrörare",
    breakout_desc: "Studsa bollen och bryt tegelstenar",
    match3_title: "Pärlmatch 3",
    match3_desc: "Koppla ihop likadana pärlor",
    runner_title: "Runner Hopp",
    runner_desc: "Spring och hoppa över hinder",
    shoot_plane_title: "Flygplan Skjutspel",
    shoot_plane_desc: "Skjut ballonger och undvik meteoriter",
    footer_text: "© Mini Games"
  },

  // 丹麦语
  da: {
    site_title: "Mini Spil",
    site_sub: "Gratis afslappede spil",
    search_text: "Søg efter spil...",
    catch_title: "Fang Bold",
    catch_desc: "Flyt padlen for at fange bolden",
    snake_title: "Slangespil",
    snake_desc: "Spis mad og undgå vægge",
    breakout_title: "Murstensbrænder",
    breakout_desc: "Lad bolden prelle og bryd mursten",
    match3_title: "Match 3 Ædelsten",
    match3_desc: "Forbind ens ædelsten",
    runner_title: "Løber Spring",
    runner_desc: "Løb frem og spring over forhindringer",
    shoot_plane_title: "Fly Skydespil",
    shoot_plane_desc: "Skyd balloner og undgå meteoritter",
    footer_text: "© Mini Games"
  },

  // 挪威语
  no: {
    site_title: "Mini Spill",
    site_sub: "Gratis uformelle spill",
    search_text: "Søk etter spill...",
    catch_title: "Fang Ball",
    catch_desc: "Flytt paddelen for å fange ballen",
    snake_title: "Slangespill",
    snake_desc: "Spis mat og unngå vegger",
    breakout_title: "Mursteinbryter",
    breakout_desc: "Sprett ballen og knus murstein",
    match3_title: "Match 3 Edelstener",
    match3_desc: "Koble like edelstener",
    runner_title: "Løper Hopp",
    runner_desc: "Løp fremover og hopp over hindringer",
    shoot_plane_title: "Fly Skytespill",
    shoot_plane_desc: "Skyt ballonger og unngå meteoritter",
    footer_text: "© Mini Games"
  },

  // 希腊语
  el: {
    site_title: "Μίνι παιχνίδια",
    site_sub: "Δωρεάν χαλαρά παιχνίδια",
    search_text: "Αναζήτηση παιχνιδιών...",
    catch_title: "Πιάσε την μπάλα",
    catch_desc: "Μετακίνησε το κουπί για να πιάσεις την μπάλα",
    snake_title: "Παιχνίδι φιδιού",
    snake_desc: "Φάε φαγητό και απέφυγε τους τοίχους",
    breakout_title: "Σπάσε τούβλα",
    breakout_desc: "Αναπήδησε την μπάλα και σπάσε τα τούβλα",
    match3_title: "Ταίριασμα πολύτιμων λίθων",
    match3_desc: "Σύνδεσε ίδιους λίθους",
    runner_title: "Τρέξιμο και άλμα",
    runner_desc: "Τρέξε μπροστά και πήδα τα εμπόδια",
    shoot_plane_title: "Αεροπλάνο shooter",
    shoot_plane_desc: "Πυροβόλησε μπαλόνια και απόφυγε μετεωρίτες",
    footer_text: "© Mini Games"
  }
};

// ==============================================
// 语言检测函数 getLang()
// 获取浏览器当前语言，匹配上面定义的语言编码
// 匹配失败返回 en 英文兜底
// ==============================================
function getLang() {
  const navLang = navigator.language || navigator.userLanguage;
  if (navLang.startsWith("zh")) return "zh";
  if (navLang.startsWith("ko")) return "ko";
  if (navLang.startsWith("es")) return "es";
  if (navLang.startsWith("fr")) return "fr";
  if (navLang.startsWith("de")) return "de";
  if (navLang.startsWith("pt")) return "pt";
  if (navLang.startsWith("ru")) return "ru";
  if (navLang.startsWith("ja")) return "ja";
  if (navLang.startsWith("id")) return "id";
  if (navLang.startsWith("vi")) return "vi";
  if (navLang.startsWith("ar")) return "ar";
  if (navLang.startsWith("tr")) return "tr";
  if (navLang.startsWith("it")) return "it";
  if (navLang.startsWith("nl")) return "nl";
  if (navLang.startsWith("pl")) return "pl";
  if (navLang.startsWith("th")) return "th";
  if (navLang.startsWith("ms")) return "ms";
  if (navLang.startsWith("tl")) return "tl";
  if (navLang.startsWith("sv")) return "sv";
  if (navLang.startsWith("da")) return "da";
  if (navLang.startsWith("no")) return "no";
  if (navLang.startsWith("el")) return "el";
  // 所有不识别语言默认英文
  return "en";
}

// 当前选中语言
const currentLang = getLang();

// ==============================================
// 翻译取值函数 tLang(key)
// 优先当前语言 -> 英文 -> key 本身
// ==============================================
function tLang(key) {
  if (langPack[currentLang] && langPack[currentLang][key]) {
    return langPack[currentLang][key];
  }
  if (langPack.en && langPack.en[key]) {
    return langPack.en[key];
  }
  return key;
}

// ==============================================
// 翻译渲染函数 renderLang()
// 遍历页面所有带 data-i18n 属性的元素，替换文字
// 额外单独处理站点标题、副标题、搜索框占位
// ==============================================
function renderLang() {
  // 批量渲染全部带 data-i18n 的元素
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.innerText = tLang(key);
  });

  // 单独渲染页面主标题、副标题
  const titleEl = document.getElementById("site-title");
  const subEl = document.getElementById("site-sub");
  if (titleEl) titleEl.innerText = tLang("site_title");
  if (subEl) subEl.innerText = tLang("site_sub");

  // 搜索框占位文字
  const searchEl = document.getElementById("searchInput");
  if (searchEl) searchEl.placeholder = tLang("search_text");
}

// 页面加载自动执行翻译
renderLang();
