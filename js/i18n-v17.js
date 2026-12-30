/* ==========================================================================
   DUA-Evo Bilingual Layer (English & 简体中文) — v17 PEAR Minimalist Edition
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
    "#ov-title": "核心洞见：手部结构同时塑造多智能体协同与技能自演化",
    "#ov-desc": "同一套“拇指对掌 + 四指包络”的 1 + 4 功能划分，既用于组织在线触觉多智能体协同，更让离线技能能够从单条演示出发精准归因、持续自演化。",
    "#tldr-badge": "TL;DR",
    "#ov-thesis": "DUA-Evo 围绕手部解剖结构打通<b>双核心能力</b>：在线阶段，由<b>规划器、拇指与四指</b>组成多智能体团队，通过提拉前触觉核验稳健执行；离线阶段，驱动<b>角色解耦的技能自演化</b>——多模态评论家将失败精准归因至对应角色、冻结已熟练阶段，仅凭单条演示视频即可让技能持续进化，全程<b>零权重更新</b>。",
    "#pil1-h": "1 + 4 手部结构多智能体",
    "#pil1-p": "自然适配不同灵巧手硬件，从仿真 Shadow Hand 无缝迁移至真机 Sharpa Wave 触觉手。",
    "#pil2-h": "提拉前触觉快速核验",
    "#pil2-p": "85.4% 的稳固抓取零额外大模型调用即可直接提拉，仅在触觉异常时触发定向纠偏。",
    "#pil3-h": "角色解耦的技能自演化",
    "#pil3-p": "跨规划器、拇指与四指独立归因并冻结已熟练阶段，仅凭单条演示即可从 0% 进化至 83.0% 成功率。",
    "#fig1-cap": "<b>图 1：</b>手部结构同时指导在线触觉协同与离线技能演化，在 Bench2Dex（<b>74.69%</b>）与真机双臂任务（<b>79.0%</b>）上均取得领先表现。",

    // 02 Method & PEAR-Style Minimal Strip
    "#meth-tag": "02 · 方法概览",
    "#meth-title": "方法框架：触觉闭环协同与单视频技能演化",
    "#meth-desc": "在线阶段在提拉前通过触觉核验把关，离线阶段由多模态评论家仅凭单条演示视频演化角色技能，全程冻结大模型权重。",
    "#es-hint": "技能演化与角色定向注入对比",
    "#es-replay": "↻ 重播",
    "#esc-0": "范式",
    "#esc-1": "1 · 单视频起手",
    "#esc-2": "2 · 离线归因",
    "#esc-3": "3 · 技能注入",
    "#esc-4": "4 · 最终表现",
    "#es-b-who": "单体大模型",
    "#es-b-sub": "Single-Agent + Pop-Evo",
    "#es-b-1": "单份冗长提示词统管 24 自由度",
    "#es-b-2k": "失败归因耦合",
    "#es-b-2d": "规划与指尖接触失误混杂",
    "#es-b-3k": "整篇重写",
    "#es-b-3d": "修改易冲掉已熟练阶段",
    "#es-b-4d": "60 条轨迹仍停滞",
    "#es-o-sub": "1 + 4 CTDE · 零权重更新",
    "#es-o-1": "角色初始技能 (v0) · 无阶段真值",
    "#es-o-2k": "跨角色精准归因",
    "#es-o-2d": "独立定位并冻结已熟练阶段",
    "#es-r-p": "规划器",
    "#es-r-t": "拇指",
    "#es-r-f": "四指",
    "#es-s-p": "子目标编排",
    "#es-s-t": "对掌防滑",
    "#es-s-f": "包络稳握",
    "#es-o-4d": "85.4% 快速通道 · 零更新",
    "#evo-title": "离线技能自演化曲线",
    "[data-evmode='sr']": "全任务成功率 SR",
    "[data-evmode='lscr']": "阶段完成率 LSCR",
    "#evo-replay": "↻ 重播",
    "#fig2-cap": "<b>图 2：</b>完整的在线触觉协同与离线 CTDE 技能演化系统架构。",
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
