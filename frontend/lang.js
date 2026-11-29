// 多语言包
const langPack = {
  zh: {
    site_title: "小游戏合集",
    site_sub: "免费休闲小游戏",
    catch_title: "接球游戏",
    catch_desc: "移动挡板接住小球",
    footer_text: "© 2026 Mini Games"
  },
  en: {
    site_title: "Mini Games",
    site_sub: "Free casual games",
    catch_title: "Catch Ball",
    catch_desc: "Move paddle to catch the ball",
    footer_text: "© 2026 Mini Games"
  },
  ko: {
    site_title: "미니 게임",
    site_sub: "무료 캐주얼 게임",
    catch_title: "공 잡기",
    catch_desc: "패들을 움직여 공을 받으세요",
    footer_text: "© 2026 Mini Games"
  }
};

// 自动识别浏览器语言
function getLang() {
  const navLang = navigator.language || navigator.userLanguage;
  if (navLang.startsWith("zh")) return "zh";
  if (navLang.startsWith("ko")) return "ko";
  return "en";
}
const currentLang = getLang();

// 渲染所有带 data-i18n 的文字
function renderLang() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (langPack[currentLang][key]) {
      el.innerText = langPack[currentLang][key];
    }
  });
  // 首页标题单独渲染
  const titleEl = document.getElementById("site-title");
  const subEl = document.getElementById("site-sub");
  if(titleEl) titleEl.innerText = langPack[currentLang].site_title;
  if(subEl) subEl.innerText = langPack[currentLang].site_sub;
}

// 页面加载自动执行
renderLang();
