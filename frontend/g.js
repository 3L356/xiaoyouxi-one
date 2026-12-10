// 全局公共广告：首页 Banner + Social Bar
(function(){
    // 首页 Banner 广告
    const bannerScript = document.createElement('script');
    bannerScript.async = true;
    bannerScript.fetchpriority = "high";
    bannerScript.dataset.cfasync = "false";
    bannerScript.src = "https://bauval.org/21/dc96d1d7dfa0195bb6a59ae286511341";
    bannerScript.onload = function(){
        const div = document.createElement('div');
        div.id = "container-dc96d1d7dfa0195bb6a59ae286511341";
        const searchBox = document.querySelector('.search-box');
        if(searchBox) searchBox.after(div);
    };
    document.body.appendChild(bannerScript);

    // Social Bar 悬浮广告
    const socialBar = document.createElement('script');
    socialBar.dataset.cfasync = "false";
    socialBar.src = "https://bauval.org/14/0b6f6969625d29740e85c0481eff198c";
    document.body.appendChild(socialBar);
})();
