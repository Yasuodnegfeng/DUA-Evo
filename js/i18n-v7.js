/* ==========================================================================
   DUA-Evo Bilingual Layer (English & 简体中文) — v6 Concentric Mosaic Edition
   ========================================================================== */
(function () {
  "use strict";

  const ZH_MAP = {
    // Topbar Navigation
    ".nav-links a[href='#simulator']": "8 项仿真案例",
    ".nav-links a[href='#overview']": "核心洞见",
    ".nav-links a[href='#method']": "方法与演化",
    ".nav-links a[href='#benchmarks']": "评测指标",
    ".nav-links a[href='#realworld']": "真机实拍",
    ".nav-links a[href='#bibtex']": "引用",

    // Concentric Expanding Hero Cover
    "#cover-badge span:last-child": "Bench2Dex 8 任务均分 74.69% · 真机双臂 79.0% · 零权重更新",
    "#hero-sub": "当手部结构塑造多智能体组织与离线技能演化",
    "#hero-btn-paper span": "论文 PDF",
    "#hero-btn-sim span": "8 项仿真案例",
    "#hero-btn-code span": "代码仓库",
    "#hero-btn-cite span": "引用",
    "#hero-authors": "周乐言<sup>1</sup>，王森<sup>1,†</sup>，朱立伟<sup>1</sup>，邓舒元<sup>2</sup>，王鹏凯<sup>1</sup>，王杰<sup>2</sup>，周三平<sup>1,‡</sup>",
    "#hero-affil": "<span><sup>1</sup>西安交通大学 人工智能与机器人研究所</span><span><sup>2</sup>中国科学技术大学</span><span><sup>†</sup>项目负责人（Project leader）</span><span><sup>‡</sup>通讯作者</span>",
    "#hero-tabs .reel-btn[data-idx='0'] .reel-k": "01 · 方块分拣",
    "#hero-tabs .reel-btn[data-idx='1'] .reel-k": "02 · 倒水入杯",
    "#hero-tabs .reel-btn[data-idx='2'] .reel-k": "03 · 装鸭入袋",
    "#hero-tabs .reel-btn[data-idx='3'] .reel-k": "04 · 抓取彩椒",
    "#expand-auto-btn": "▶ 自动扩散演示",

    // Floating KPI Strip
    "#k1-k": "Bench2Dex · 8 项任务",
    "#k1-d": "1,600 次试验 · 领先 PyRUA-Dex† 与 TouchWAM",
    "#k2-k": "真机双臂人形 · 4 项任务",
    "#k2-d": "Sharpa Wave W01-SE · 零仿真迁移",
    "#k3-k": "零大模型快速通道",
    "#k3-d": "1.74 秒提拉前校验 · 节省 55.5% token",
    "#k4-k": "Full 双重偏移鲁棒性",
    "#k4-d": "空间与视觉双重偏移 · 零权重更新",

    // Section 01: Immediate 8-Task Bench2Dex Simulator Showcase
    "#sim-tag": "01 · Bench2Dex 仿真全集 · 全部 8 项任务",
    "#sim-title": "全部 8 项长程双臂仿真任务的官方评测成功回放。",
    "#sim-desc": "全部运行于同一套 24 自由度 Shadow Hand 构型（无阶段真值、零权重更新），同步展示主视角、双腕相机、实时触觉力读数与智能体动作追踪；点击任意视频可暂停或继续播放。",
    "#sim-cat-filter [data-fcat='all']": "全部 8 任务",
    "#sim-cat-filter [data-fcat='arrange']": "桌面整理与装载 (3)",
    "#sim-cat-filter [data-fcat='articulated']": "铰接容器与清理 (2)",
    "#sim-cat-filter [data-fcat='sorting']": "精细分类与装箱 (3)",

    // Section 02: Core Insight & Fig 1
    "#ov-tag": "02 · 核心洞见",
    "#ov-title": "为何手部解剖结构正是灵巧多智能体的天然蓝图？",
    "#ov-desc": "用单个庞大 VLM 直接控制 24 自由度灵巧手容易上下文过载且失败归因模糊，而按单指拆分成五个独立智能体又会割裂协同。DUA-Evo 以紧凑的 <b>1 + 4 功能划分</b>对齐人类虚拟手指协同机制。",
    "#ov-thesis": "正如人类灵巧操作以<b>拇指对掌</b>配合<b>四指包络</b>完成稳固抓握，DUA-Evo 将冻结大模型组织为全局规划器（<code>P</code>）、拇指智能体（<code>T</code>）与四指智能体（<code>F</code>）——提拉前通过确定性触觉核验把关，并仅凭单条演示视频即可离线演化自然语言技能。",
    "#inst-note": "西安交大 IAIR · 中科大 · 零大模型权重更新",
    "#pil1-h": "硬件无关的 1 + 4 触觉划分",
    "#pil1-p": "无缝适配不同触觉传感粒度：从仿真 Shadow Hand 的 <code>3 + 12</code> 指节通道直接映射至真机 Sharpa Wave W01-SE 的 <code>1 + 4</code> 指级通道。",
    "#pil2-h": "确定性提拉前校验闸门",
    "#pil2-p": "85.4% 的稳固抓取零额外大模型调用即可直接提拉（1.74 秒 vs. 全程校验 15.88 秒），仅在真实触觉违例时触发多智能体定向纠偏。",
    "#pil3-h": "免训练 CTDE 协同技能演化",
    "#pil3-p": "离线集中式多模态评论家跨规划器、拇指与四指三份技能文档精准归因——单条无标注演示冷启动即可演进至 83.0% SR。",
    "#fig1-cap": "<b>图 1（系统总览）：</b>(a) 灵巧手的功能组织同时指导在线触觉多智能体协同与离线协作技能演化；(b) DUA-Evo 在 Bench2Dex 八项长程任务中取得最高平均成功率（<b>74.69%</b>），并在真机双臂任务上独立习得技能达到 <b>79.0%</b> 成功率。",

    // Section 03: Method & Skill Evolution
    "#meth-tag": "03 · 框架与免训练技能演化",
    "#meth-title": "角色隔离触觉协同，与单视频冷启动的离线 CTDE 演化。",
    "#meth-desc": "全局规划器编排双臂子目标 \\(g_t\\)，拇指（\\(T\\)）与四指（\\(F\\)）智能体读取各自隔离的触觉通道并在提拉前核验接触 \\(b_t\\)；离线阶段由集中式多模态评论家跨角色归因，在无阶段真值与零权重更新条件下将技能从单条演示演进至 83.0% SR。",
    "#fig2-cap": "<b>图 2（框架总览）：</b>(a) 在线分布式执行将 \\((T, F)\\) 动态绑定至当前操作手；确定性提拉前校验将匹配抓取直接送入提拉（零额外调用），仅将失配案例路由至并行双角色诊断；(b) 离线 CTDE 技能演化结合单视频冷启动、阶段熟练度冻结、集中式多模态评论家归因与精英择优。",
    "#tl1-k": "单视频冷启动",
    "#tl1-h": "单条视频技能抽取",
    "#tl1-p": "从 1 条无标注人类演示视频解析初始角色文档 \\((K_P^{(0)}, K_T^{(0)}, K_F^{(0)})\\)，并将视觉遮挡接触标为待触觉核验假设。",
    "#tl2-k": "CTDE 评论家",
    "#tl2-h": "跨角色精准归因",
    "#tl2-p": "多模态评论家 \\(\\mathcal{J}\\) 仅凭 RGB 与触觉日志对比同组轨迹，精准区分拇指滑脱、四指偏载与规划不可达问题。",
    "#tl3-k": "零退化保护",
    "#tl3-h": "阶段熟练度冻结",
    "#tl3-p": "原样恢复已熟练的非目标物体章节 \\(K_i^f\\)，并维护否决假设账本 \\(E_i\\) 防止重复无效修改。",
    "#tl4-k": "精英择优",
    "#tl4-h": "字典序配对筛选",
    "#tl4-p": "在配对评测轨迹上将 \\(M\\) 个协同候选分支与当前最优 \\(K^\\star\\) 逐项对比，确保经验性无退化后再冻结。",
    "#fig3-cap": "<b>图 3（技能演化轨迹）：</b>从相同的 <code>v0</code>（0.0% SR / 50.0% LSCR）与同等熟练度冻结条件出发，DUA-Evo 在 48 条轨迹即达 <b>62.5% SR / 90.6% LSCR</b>，并于 64 条轨迹达到 <b>83.0% / 92.7%</b>；而<em>单体种群演化（Single-Agent + Pop-Evo）</em>虽升至 75.0% LSCR，但在 60 条轨迹内全任务成功率始终停留在 <b>0.0%</b>。",
    "#figeff-cap": "<b>效率—成功率帕累托前沿：</b>在总 token 开销上全面占优（<b>220.6k</b>，较全程校验节省 55.5%；单位 100k token 成功率提升 <b>5.2×</b>），凭借 85.4% 快速通道实现单次抓取决策提速 <b>2.4×</b>。",

    // Section 04: Benchmarks
    "#bm-tag": "04 · 定量评测",
    "#bm-title": "全面领跑 8 项仿真任务、4 种分布偏移与真实双臂硬件。",
    "#bm-desc": "全部 8 项 Bench2Dex 在线评测与 Q2/Q3 对照消融均统一使用冻结的 <code>gpt-6-astra</code> 与单一共享 Shadow Hand 构型，且技能开发全程不使用仿真阶段真值。",
    "[data-bview='tasks']": "8 项 Bench2Dex 任务",
    "[data-bview='shifts']": "4 种分布偏移",
    "[data-bview='ablation']": "Q2 / Q3 消融实验",
    "[data-bview='real']": "真机 4 项任务",
    "#apx-summary": "展开查看论文完整原始数据表（表 1 – 表 5）",

    // Section 05: Real World
    "#rw-tag": "05 · 真机双臂部署 · 79 / 100 次物理试验",
    "#rw-title": "双臂触觉人形真机：单视频冷启动、直接演化验证。",
    "#rw-desc": "部署于配备两只 Sharpa Wave W01-SE 触觉灵巧手（<code>1 + 4</code> 指级触觉通道）与标定头部 RGB-D 感知的双臂人形机器人。每项任务均从单条真机演示冷启动，<b>零仿真迁移</b>且大模型权重冻结。",
    "#fig4-cap": "<b>图 4（真机实验平台）：</b>配备两只 Sharpa Wave W01-SE 触觉灵巧手、头部 RGB-D 与双腕相机的双臂人形平台，在 100 次物理试验中依次取得：<em>方块分拣</em>（88.0%）、<em>倒水入杯</em>（68.0%）、<em>装鸭入袋</em>（84.0%）与<em>抓取彩椒</em>（76.0%；总体 <b>79.0%</b>）。",

    // Section 06: Citation & Footer
    "#cite-tag": "06 · 论文引用",
    "#cite-title": "论文引用（BibTeX）",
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
