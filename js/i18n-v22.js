/* ==========================================================================
   DUA-Evo Bilingual Layer (English & 简体中文) — v22 Animated Protocol Diagram Edition
   ========================================================================== */
(function () {
  "use strict";

  const ZH_MAP = {
    // Topbar Navigation
    ".nav-links a[href='#overview']": "核心洞见",
    ".nav-links a[href='#online']": "在线协同",
    ".nav-links a[href='#evolution']": "离线演化",
    ".nav-links a[href='#benchmarks']": "定量评测",
    ".nav-links a[href='#simulator']": "仿真全集",
    ".nav-links a[href='#realworld']": "真机实拍",
    ".nav-links a[href='#bibtex']": "引用",

    // Hero Cover
    "#hero-sub": "当手部结构塑造多智能体组织与离线技能演化",
    "#hero-btn-paper span": "论文 PDF",
    "#hero-btn-code span": "代码仓库",
    "#hero-btn-cite span": "引用",
    "#hero-authors": "周乐言<sup>1</sup>，王森<sup>1,†</sup>，朱立伟<sup>1</sup>，王鹏凯<sup>1</sup>，邓舒元<sup>2</sup>，王杰<sup>2</sup>，周三平<sup>1,‡</sup>",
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

    // 02 Online Tactile Coordination
    "#meth-tag": "02 · 在线触觉协同",
    "#meth-title": "在线协同：1 + 4 触觉驱动的多智能体灵巧控制",
    "#meth-desc": "全局规划器编排双臂子目标，拇指与四指智能体在提拉前核验触觉接触——85.4% 的稳固抓取零额外大模型调用即可直接提拉。",
    "#fig2-cap": "<b>图 2：</b>DUA-Evo 完整框架：(a) 在线分布式 1 + 4 触觉协同与确定性提拉前核验；(b) 单视频冷启动的离线 CTDE 技能演化。",
    "#proto-title": "抬前触觉校验门控 · 快速通道 vs. 定向纠偏",
    "#proto-sub": "100 Hz 触觉 · 7 类异常校验 · 零大模型快速通道",
    "#ptab-fast": "⚡ 快速通道 (85.4%)",
    "#ptab-repair": "↺ 定向纠偏 (14.6%)",
    "#pm1-k": "抬前校验耗时",
    "#pm1-v": "提速 9.1×",
    "#pm1-a": "DUA-Evo",
    "#pm1-b": "全程校验",
    "#pm2-k": "稳固抓取误干预率",
    "#pm2-v": "0% vs. 26.7%",
    "#pm2-a": "快速通道",
    "#pm2-b": "全程校验",
    "#pm3-k": "触觉异常重定位率",
    "#pm3-v": "67.4% 成功恢复",
    "#pm3-a": "DUA-Evo",
    "#pm3-b": "规划+单手",
    "[data-dsp='0']": "1. 在线 · 提拉前触觉核验",
    "[data-dsp='1']": "2. 离线 · 跨角色失败归因",
    "[data-dsp='2']": "3. 离线 · 冻结与技能注入",
    "[data-dsp='3']": "4. 在线 · 快速通道提拉 ✓",
    "#ds-task": "<b>示例任务：</b>“罐头食品托盘摆放”（空间 + 视觉双重分布偏移）",
    "#dsc-1": "1. 实景 / 触觉态",
    "#dsc-2": "2. 角色推理",
    "#dsc-3": "3. 门控 / 技能日志",
    "#dsc-4": "4. 状态回执",
    "#ds-on-title": "在线 · 1 + 4 协同",
    "#ds-on-sub": "规划器 · 拇指 · 四指",
    "#ds-off-title": "离线 · CTDE 演化",
    "#ds-off-sub": "评论家 · 熟练度冻结",
    "#ds-mem-h": "角色技能库",
    "#hw-title": "硬件无关的 1 + 4 触觉通道映射",
    "[data-hw='shadow']": "Shadow Hand (仿真)",
    "[data-hw='sharpa']": "Sharpa Wave (真机)",
    "#hw-foot": "同一套规划器 / 拇指 / 四指角色分工可直接适配不同触觉传感粒度，无需修改网络或控制架构。",
    "#figeff-cap": "<b>效率—成功率帕累托前沿：</b>凭借 85.4% 提拉前快速通道取得 <b>83.0% SR</b>，同时节省 <b>55.5% token</b>、单次抓取提速 <b>2.4×</b>。",

    // 03 Offline Skill Evolution
    "#evo-sec-tag": "03 · 离线技能演化",
    "#evo-sec-title": "离线演化：单条演示视频起步，零权重更新演进至 83.0% 成功率",
    "#evo-sec-desc": "从单条无标注人类演示冷启动，集中式多模态评论家跨角色精准归因并冻结已熟练阶段，在无阶段真值下稳步演化自然语言技能。",
    "#es1-k": "01 · 单视频起手",
    "#es1-h": "单演示技能解析",
    "#es1-p": "直接从一条无标注人类演示视频提取规划器、拇指与四指的初始技能文档（v0）。",
    "#es2-k": "02 · 跨角色归因",
    "#es2-h": "多模态评论家",
    "#es2-p": "对比视觉帧与 1 + 4 触觉轨迹，精准隔离失败归属角色，全程无需阶段真值。",
    "#es3-k": "03 · 零退化保护",
    "#es3-h": "阶段熟练度冻结",
    "#es3-p": "原样恢复已熟练物体章节并记录否决假设，确保迭代不会冲掉已掌握阶段。",
    "#es4-k": "04 · 精英择优",
    "#es4-h": "定向技能注入",
    "#es4-p": "配对轨迹验证无退化后将新技能定向注入对应角色（0% → 83.0% SR，零权重更新）。",
    "#evo-title": "离线技能自演化曲线",
    "[data-evmode='sr']": "全任务成功率 SR",
    "[data-evmode='lscr']": "阶段完成率 LSCR",
    "#evo-replay": "↻ 重播",
    "#teaser-txt": "想进一步了解跨角色归因形式化、熟练度冻结协议与完整消融分析？",
    "#teaser-link": "阅读完整论文 (PDF) ↗",

    // 04 Benchmarks
    "#bm-tag": "04 · 定量评测",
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

    // 05 Simulator
    "#sim-tag": "05 · Bench2Dex 仿真全集",
    "#sim-title": "仿真演示：全部 8 项 Bench2Dex 长程双臂任务",
    "#sim-desc": "官方评测真实成功回放，统一采用纯净第三人称视角；点击任意视频可暂停或继续。",
    "#sim-cat-filter [data-fcat='all']": "全部 8 任务",
    "#sim-cat-filter [data-fcat='arrange']": "桌面整理与装载 (3)",
    "#sim-cat-filter [data-fcat='articulated']": "铰接容器与清理 (2)",
    "#sim-cat-filter [data-fcat='sorting']": "精细分类与装箱 (3)",

    // 06 Real World
    "#rw-tag": "06 · 真机双臂部署",
    "#rw-title": "真机部署：在双臂触觉人形机器人上直接演化验证",
    "#rw-desc": "每项任务均基于单条真机演示在双 Sharpa Wave 灵巧手上直接演化，零仿真迁移。",
    "#fig4-cap": "<b>图 4：</b>配备两只 Sharpa Wave 触觉灵巧手的双臂人形平台，在 100 次物理试验中取得 <b>79.0%</b> 总体成功率。",

    // 07 Citation & Footer
    "#cite-tag": "07 · 论文引用",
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
