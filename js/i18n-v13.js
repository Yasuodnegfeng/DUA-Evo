/* ==========================================================================
   DUA-Evo Bilingual Layer (English & 简体中文) — v13 Flowing Evolution Edition
   ========================================================================== */
(function () {
  "use strict";

  const ZH_MAP = {
    // Topbar Navigation
    ".nav-links a[href='#overview']": "核心洞见",
    ".nav-links a[href='#method']": "方法概览",
    ".nav-links a[href='#benchmarks']": "定量评测",
    ".nav-links a[href='#simulator']": "仿真全集",
    ".nav-links a[href='#realworld']": "真机实拍",
    ".nav-links a[href='#bibtex']": "引用",

    // Hero Cover
    "#hero-sub": "当手部结构塑造多智能体组织与离线技能演化",
    "#hero-btn-paper span": "论文 PDF",
    "#hero-btn-code span": "代码仓库",
    "#hero-btn-cite span": "引用",
    "#hero-authors": "周乐言<sup>1</sup>，王森<sup>1,†</sup>，朱立伟<sup>1</sup>，邓舒元<sup>2</sup>，王鹏凯<sup>1</sup>，王杰<sup>2</sup>，周三平<sup>1,‡</sup>",
    "#hero-affil": "<span><sup>1</sup>西安交通大学 人工智能与机器人研究所</span><span><sup>2</sup>中国科学技术大学</span><span><sup>†</sup>项目负责人（Project leader）</span><span><sup>‡</sup>通讯作者</span>",

    // 01 Core Insight
    "#ov-tag": "01 · 核心洞见",
    "#ov-title": "核心洞见：以手部解剖结构塑造多智能体组织",
    "#ov-desc": "既不让单个大模型过载，也不按五指割裂协同——DUA-Evo 借鉴人类“拇指对掌 + 四指包络”的协同结构。",
    "#tldr-badge": "TL;DR",
    "#ov-thesis": "DUA-Evo 将冻结大模型组织为全局<b>规划器</b>、<b>拇指</b>与<b>四指</b>智能体——提拉前通过触觉把关，并仅凭单条演示视频离线演化可读技能，全程<b>零权重更新</b>。",
    "#pil1-h": "解剖对齐的 1 + 4 角色分工",
    "#pil1-p": "自然适配不同灵巧手硬件，从仿真 Shadow Hand 无缝迁移至真机 Sharpa Wave 触觉手。",
    "#pil2-h": "提拉前触觉快速核验",
    "#pil2-p": "85.4% 的稳固抓取零额外大模型调用即可直接提拉，仅在触觉异常时触发定向纠偏。",
    "#pil3-h": "单视频免训练技能演化",
    "#pil3-p": "仅从一条无标注演示出发离线迭代技能并冻结已熟练阶段，无需强化学习或权重微调。",
    "#fig1-cap": "<b>图 1：</b>手部结构同时指导在线触觉协同与离线技能演化，在 Bench2Dex（<b>74.69%</b>）与真机双臂任务（<b>79.0%</b>）上均取得领先表现。",

    // 02 Method & Flowing Evolution Curve
    "#meth-tag": "02 · 方法概览",
    "#meth-title": "方法框架：触觉闭环协同与单视频技能演化",
    "#meth-desc": "在线阶段在提拉前通过触觉核验把关，离线阶段由多模态评论家仅凭单条演示视频演化角色技能，全程冻结大模型权重。",
    "#fig2-cap": "<b>图 2：</b>在线分布式执行在每次提拉前核验触觉接触；离线 CTDE 演化跨角色归因失败并冻结已熟练技能。",
    "#tl1-k": "01 · 单视频冷启动",
    "#tl1-h": "单条演示快速起手",
    "#tl1-p": "直接从一条无标注人类演示视频提取规划器、拇指与四指的初始技能文档。",
    "#tl2-k": "02 · 在线执行",
    "#tl2-h": "提拉前触觉核验",
    "#tl2-p": "提拉前确认预期触觉接触——正常抓取零额外调用直接通过，真实滑脱即时纠偏。",
    "#tl3-k": "03 · 离线演化",
    "#tl3-h": "免训练协同自演化",
    "#tl3-p": "多模态评论家定位角色失误并保护已掌握阶段，让全任务成功率无退化持续攀升。",
    "#evo-title": "离线技能自演化曲线（Canned Food · 悬停任意节点查看详情）",
    "#evo-sub": "从单条无标注视频（v0）出发，零权重更新、无阶段真值，逐轮稳步演化",
    "[data-evmode='sr']": "全任务成功率 SR",
    "[data-evmode='lscr']": "阶段完成率 LSCR",
    "#evo-replay": "↻ 重播",
    "#evo-foot-l": "单条演示冷启动（<b>v0</b>） · 累计开发轨迹 0 → 64",
    "#evo-foot-r": "独立泛化测试 (n=200)：83.0% SR · 92.7% LSCR",
    "#teaser-txt": "想进一步了解跨角色归因形式化、熟练度冻结协议与完整消融分析？",
    "#teaser-link": "阅读完整论文 (PDF) ↗",

    // 03 Benchmarks
    "#bm-tag": "03 · 定量评测",
    "#bm-title": "定量评测：全面领跑仿真任务、分布偏移与真实双臂硬件",
    "#bm-desc": "覆盖 1,600 次 Bench2Dex 官方仿真试验与 100 次真机物理试验，全程无阶段真值、零权重更新。",
    "#k1-k": "Bench2Dex · 8 项任务",
    "#k1-d": "1,600 次试验 · 领先 PyRUA-Dex† 与 TouchWAM",
    "#k2-k": "真机双臂人形 · 4 项任务",
    "#k2-d": "Sharpa Wave W01-SE · 零仿真迁移",
    "#k3-k": "零大模型快速通道",
    "#k3-d": "1.74 秒提拉前校验 · 节省 55.5% token",
    "#k4-k": "Full 双重偏移鲁棒性",
    "#k4-d": "空间与视觉双重偏移 · 零权重更新",
    "[data-bview='tasks']": "8 项 Bench2Dex 任务",
    "[data-bview='shifts']": "4 种分布偏移",
    "[data-bview='ablation']": "Q2 / Q3 消融实验",
    "[data-bview='real']": "真机 4 项任务",
    "#apx-summary": "展开查看论文完整原始数据表（表 1 – 表 5）",

    // 04 Simulator
    "#sim-tag": "04 · Bench2Dex 仿真全集",
    "#sim-title": "仿真演示：全部 8 项 Bench2Dex 长程双臂任务",
    "#sim-desc": "官方评测真实成功回放，统一采用纯净第三人称视角；点击任意视频可暂停或继续。",
    "#sim-cat-filter [data-fcat='all']": "全部 8 任务",
    "#sim-cat-filter [data-fcat='arrange']": "桌面整理与装载 (3)",
    "#sim-cat-filter [data-fcat='articulated']": "铰接容器与清理 (2)",
    "#sim-cat-filter [data-fcat='sorting']": "精细分类与装箱 (3)",

    // 05 Real World
    "#rw-tag": "05 · 真机双臂部署",
    "#rw-title": "真机部署：在双臂触觉人形机器人上直接演化验证",
    "#rw-desc": "每项任务均基于单条真机演示在双 Sharpa Wave 灵巧手上直接演化，零仿真迁移。",
    "#fig4-cap": "<b>图 4：</b>配备两只 Sharpa Wave 触觉灵巧手的双臂人形平台，在 100 次物理试验中取得 <b>79.0%</b> 总体成功率。",

    // 06 Citation & Footer
    "#cite-tag": "06 · 论文引用",
    "#cite-title": "论文引用",
    "#foot-desc": "<b>DUA-Evo</b> · 当手部结构塑造多智能体组织与离线技能演化"
  };

  const EN_CACHE = {};
  const listeners = [];

  function detectInitialLang() {
    const qs = new URLSearchParams(window.location.search).get("lang");
    if (qs === "zh" || qs === "en") return qs;
    try {
      const saved = localStorage.getItem("duaevo_lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return "en";
  }

  let currentLang = detectInitialLang();

  function captureEnglish() {
    Object.keys(ZH_MAP).forEach((sel) => {
      const el = document.querySelector(sel);
      if (el && !(sel in EN_CACHE)) {
        EN_CACHE[sel] = el.innerHTML;
      }
    });
  }

  function renderMath(root) {
    if (typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(root || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "option"],
        throwOnError: false,
        strict: false
      });
    } catch (_) {}
  }
  window.renderDuaMath = renderMath;

  function applyLang(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    captureEnglish();
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = currentLang === "zh"
      ? "DUA-Evo — 当手部结构塑造多智能体组织与技能演化"
      : "DUA-Evo — When Hand Structure Shapes Agent Organization and Skill Evolution";

    Object.keys(ZH_MAP).forEach((sel) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.innerHTML = currentLang === "zh" ? ZH_MAP[sel] : EN_CACHE[sel];
    });

    document.querySelectorAll("#lang-switch button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === currentLang));
    });

    try { localStorage.setItem("duaevo_lang", currentLang); } catch (_) {}
    renderMath(document.body);
    listeners.forEach((fn) => { try { fn(currentLang); } catch (_) {} });
  }

  window.DUAEVO_I18N = {
    get: () => currentLang,
    isZh: () => currentLang === "zh",
    set: applyLang,
    onChange: (fn) => { listeners.push(fn); }
  };

  document.addEventListener("DOMContentLoaded", () => {
    captureEnglish();
    document.querySelectorAll("#lang-switch button").forEach((b) => {
      b.addEventListener("click", () => {
        const next = b.getAttribute("data-lang");
        applyLang(next);
        try {
          const url = new URL(window.location.href);
          if (next === "zh") url.searchParams.set("lang", "zh");
          else url.searchParams.delete("lang");
          window.history.replaceState({}, "", url.toString());
        } catch (_) {}
      });
    });
    if (currentLang === "zh") applyLang("zh");
    else renderMath(document.body);
  });
})();
