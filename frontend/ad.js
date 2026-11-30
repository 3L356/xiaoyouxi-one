// ad.js 公共广告脚本
const AD_CONFIG = {
    // 广告开关，调试的时候改成 false，上线true
    enableAd: true,
    // 广告间隔：每玩几局弹一次广告
    adEveryRound: 2
};
let playCount = 0;

// 加载广告（可以在游戏开始/结束调用）
function loadGameAd() {
    if(!AD_CONFIG.enableAd) return;
    playCount +=1;
    if(playCount % AD_CONFIG.adEveryRound !==0) return;

    // ========== 这里替换成你的广告平台代码（AppLovin / AdSense）==========
    console.log("👉 这里触发广告，到时候替换广告SDK");
    // 示例：AdSense 原生广告、或者AppLovin MAX的showAd()
    // =================================================================
}

// 预加载广告（页面打开提前缓存广告）
function preloadAd() {
    if(!AD_CONFIG.enableAd) return;
    console.log("预加载广告");
}

// 导出给各个游戏页面调用
window.GameAd = {
    loadGameAd,
    preloadAd
}
