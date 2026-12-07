// ad.js 公共广告脚本
const AD_CONFIG = {
    // 广告总开关，调试改成 false，上线 true
    enableAd: true,
    // popunder：每玩 6 局才触发一次
    adEveryRound: 6
};
let playCount = 0;
let popunderLoaded = false;

// Popunder 广告链接，换成你自己复制到的那一条 src
const POPUNDER_SRC = "https://abscloud.org/1/c0508a0c5adbaea3906aec6dbe788e29";

// 加载广告（游戏结束调用）
function loadGameAd() {
    if (!AD_CONFIG.enableAd) return;
    playCount += 1;

    // 不是第 6 的倍数，直接退出
    if (playCount % AD_CONFIG.adEveryRound !== 0) return;
    if (popunderLoaded) return;

    // 动态插入 popunder 脚本
    const script = document.createElement("script");
    script.setAttribute("data-cfasync", "false");
    script.src = POPUNDER_SRC;
    document.head.appendChild(script);
    popunderLoaded = true;
    console.log("✅ 已加载 Popunder 弹窗广告");
}

// 预加载广告（页面打开调用，这里不加载 popunder）
function preloadAd() {
    if (!AD_CONFIG.enableAd) return;
    console.log("预加载广告模块就绪");
}

// 导出给各个游戏页面调用
window.GameAd = {
    loadGameAd,
    preloadAd
};
