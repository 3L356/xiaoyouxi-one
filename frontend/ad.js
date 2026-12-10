// ad.js 公共广告脚本
const AD_CONFIG = {
    enableAd: true,
    adEveryRound: 6
};
let playCount = 0;
let isPopunderLoading = false;

const POPUNDER_SRC = "https://abscloud.org/1/c0508a0c5adbaea3906aec6dbe788e29";

function _runPopunderAd(reason) {
    if (!AD_CONFIG.enableAd) return;
    if (isPopunderLoading) {
        console.log(`Popunder 正在加载中，跳过【${reason}】`);
        return;
    }

    isPopunderLoading = true;
    const script = document.createElement("script");
    script.setAttribute("data-cfasync", "false");
    script.src = POPUNDER_SRC;

    script.onload = () => {
        console.log(`✅【${reason}】Popunder 脚本加载完成`);
        isPopunderLoading = false;
    };
    script.onerror = () => {
        console.log(`❌【${reason}】Popunder 脚本加载失败`);
        isPopunderLoading = false;
    };

    document.head.appendChild(script);
    console.log(`👉【${reason}】发起 Popunder 请求`);
}

// 游戏结束，按6局触发
function loadGameAd() {
    if (!AD_CONFIG.enableAd) return;
    playCount += 1;

    if (playCount % AD_CONFIG.adEveryRound !== 0) {
        console.log(`第${playCount}局，不触发 Popunder`);
        return;
    }
    _runPopunderAd("满6局");
}

// 复活一次专用：无局数判断，调用即尝试广告
function loadAdOnRevive() {
    _runPopunderAd("复活一次");
}

function preloadAd() {
    if (!AD_CONFIG.enableAd) return;
    console.log("预加载广告模块就绪");
}

window.GameAd = {
    loadGameAd,
    loadAdOnRevive,
    preloadAd
};
