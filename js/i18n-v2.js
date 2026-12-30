/* ==========================================================================
   DUA-Evo Bilingual Layer (English & 简体中文)
   Full-Bleed Real-Robot Hero + Precision Robotics Showcase Edition
   ========================================================================== */
(function () {
  "use strict";

  const ZH_MAP = {
    // Transparent-to-Frosted Top Navigation
    ".nav-links a[href='#overview']": "核心洞见",
    ".nav-links a[href='#method']": "1+4 触觉",
    ".nav-links a[href='#evolution']": "技能演化",
    ".nav-links a[href='#benchmarks']": "评测指标",
    ".nav-links a[href='#simulator']": "仿真全集 (8)",
    ".nav-links a[href='#realworld']": "真机实拍",
    ".nav-links a[href='#bibtex']": "引用",

    // Full-Bleed Real-Robot Hero Cover
    "#cover-badge span:last-child": "Bench2Dex 8 任务均分 74.69% · 真机双臂 79.0% · 零权重更新",
    "#hero-sub": "当手部结构塑造多智能体组织与离线技能演化",
    "#hero-btn-paper span": "论文 PDF",
    "#hero-btn-sim span": "8 项仿真案例",
    "#hero-btn-code span": "代码仓库",
    "#hero-btn-cite span": "引用",
    "#hero-authors": "周乐言<sup>1</sup>，王森<sup>1</sup>，朱立伟<sup>1</sup>，邓舒元<sup>2</sup>，王鹏凯<sup>1</sup>，王杰<sup>2</sup>，周三平<sup>1,†</sup>",
    "#hero-affil": "<span><sup>1</sup>西安交通大学 人工智能与机器人研究所</span><span><sup>2</sup>中国科学技术大学</span><span><sup>†</sup>通讯作者</span>",
    "#hero-tabs .reel-btn[data-idx='0'] .reel-k": "01 · 方块分拣",
    "#hero-tabs .reel-btn[data-idx='1'] .reel-k": "02 · 倒水入杯",
    "#hero-tabs .reel-btn[data-idx='2'] .reel-k": "03 · 装鸭入袋",
    "#hero-tabs .reel-btn[data-idx='3'] .reel-k": "04 · 抓取彩椒",

    // Floating Precision KPI Strip
    "#k1-k": "Bench2Dex · 8 项任务",
    "#k1-d": "1,600 次试验 · 领先 PyRUA-Dex† 与 TouchWAM",
    "#k2-k": "真机双臂人形 · 4 项任务",
    "#k2-d": "Sharpa Wave W01-SE · 零仿真迁移",
    "#k3-k": "零大模型快速通道",
    "#k3-d": "1.74 秒提拉前校验 · 节省 55.5% token",
    "#k4-k": "Full 双重偏移鲁棒性",
    "#k4-d": "空间与视觉双重偏移 · 零权重更新",

    // Section 01: Core Insight
    "#ov-tag": "01 · 核心洞见",
    "#ov-title": "为何手部解剖结构正是灵巧多智能体的天然蓝图？",
    "#ov-desc": "用单个庞大 VLM 直接控制 24 自由度灵巧手容易导致上下文过载与失败归因模糊，而按单指拆分成五个独立智能体又会割裂协同。DUA-Evo 以紧凑的 <b>1 + 4 功能划分</b>精准对齐人类虚拟手指协同机制。",
    "#ov-thesis": "正如人类灵巧操作以<b>拇指对掌</b>配合<b>四指包络</b>完成稳固抓握，DUA-Evo 将冻结大模型组织为全局规划器（<code>P</code>）、拇指智能体（<code>T</code>）与四指智能体（<code>F</code>）——提拉前通过确定性触觉核验把关，并仅凭单条演示视频即可离线演化自然语言技能。",
    "#inst-note": "西安交大 IAIR · 中科大 · 零大模型权重更新",
    "#pil1-h": "硬件无关的 1 + 4 触觉划分",
    "#pil1-p": "无缝适配不同触觉传感粒度：从仿真 Shadow Hand 的 <code>3 + 12</code> 指节通道直接映射至真机 Sharpa Wave W01-SE 的 <code>1 + 4</code> 指级通道。",
    "#pil2-h": "确定性提拉前校验闸门",
    "#pil2-p": "85.4% 的稳固抓取零额外大模型调用即可直接提拉（1.74 秒 vs. 全程校验 15.88 秒），仅在真实触觉违例时触发多智能体定向纠偏。",
    "#pil3-h": "免训练 CTDE 协同技能演化",
    "#pil3-p": "离线集中式多模态评论家跨规划器、拇指与四指三份技能文档精准归因——单条无标注演示冷启动即可演进至 83.0% SR。",
    "#fig1-tag": "图 1 · 系统总览与核心指标",
    "#fig1-cap": "<b>图 1（系统总览）：</b>(a) 灵巧手的功能组织同时指导在线触觉多智能体协同与离线协作技能演化；(b) DUA-Evo 在 Bench2Dex 八项长程任务中取得最高平均成功率（<b>74.69%</b>），并在真机双臂任务上独立习得技能达到 <b>79.0%</b> 成功率。",

    // Section 02: Tactile Coordination
    "#meth-tag": "02 · 触觉协同",
    "#meth-title": "角色隔离触觉、提拉前核验与有界信赖域纠偏。",
    "#meth-desc": "全局规划器编排双臂子目标 \\(g_t\\)，拇指（\\(T\\)）与四指（\\(F\\)）智能体仅读取各自角色隔离的触觉通道，在抓前并行协商预期接触 \\(b_t\\)，并在提拉前及时拦截潜在滑脱或过压风险。",
    "#fig2-tag": "图 2 · 在线分布式执行与离线技能演化架构",
    "#fig2-cap": "<b>图 2（框架总览）：</b>(a) 在线分布式执行将 \\((T, F)\\) 动态绑定至当前操作手；确定性提拉前校验将匹配抓取直接送入提拉（零额外调用），仅将失配案例路由至并行双角色诊断；(b) 离线 CTDE 技能演化结合单视频冷启动、阶段熟练度冻结、集中式多模态评论家归因与精英择优。",
    ".wb-tab[data-sc='0']": "1. 抓前并行协商",
    ".wb-tab[data-sc='1']": "2. 快速通道放行 (85.4%)",
    ".wb-tab[data-sc='2']": "3. 拇指滑脱 0.34 N (否决)",
    ".wb-tab[data-sc='3']": "4. 非对称沿口纠偏 45°→35°",
    "#rc-f-title": "四指智能体（\\(F\\)）",
    "#rc-t-title": "拇指智能体（\\(T\\)）",

    // Section 03: Skill Evolution
    "#evo-tag": "03 · 协作技能演化",
    "#evo-title": "从单条演示视频冷启动演进至 83.0% SR——全程零权重更新。",
    "#evo-desc": "在 CTDE 范式下扩展免训练 GRPO：离线多模态评论家在不使用仿真阶段真值的条件下对比组内轨迹，分别输出角色级更新指令 \\((\\delta_P, \\delta_T, \\delta_F)\\)，同时原样保护已熟练掌握的阶段。",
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
    "#fig3-tag": "图 3 · Canned Food 技能演化轨迹",
    "#fig3-cap": "从完全相同的 <code>v0</code>（0.0% SR / 50.0% LSCR）与同等熟练度冻结条件出发，DUA-Evo 在 48 条轨迹即达 <b>62.5% SR / 90.6% LSCR</b>，并于 64 条轨迹达到 <b>83.0% / 92.7%</b>；而<em>单体种群演化（Single-Agent + Pop-Evo）</em>虽升至 75.0% LSCR，但在 60 条轨迹内全任务成功率始终停留在 <b>0.0%</b>。",
    "#figeff-tag": "效率—成功率帕累托前沿",
    "#figeff-cap": "在总 token 开销上全面占优（<b>220.6k</b>，较全程校验节省 55.5%；单位 100k token 成功率提升 <b>5.2×</b>），凭借 85.4% 快速通道实现单次抓取决策提速 <b>2.4×</b>。",

    // Section 04: Benchmarks
    "#bm-tag": "04 · 定量评测",
    "#bm-title": "全面领跑 8 项仿真任务、4 种分布偏移与真实双臂硬件。",
    "#bm-desc": "全部 8 项 Bench2Dex 在线评测与 Q2/Q3 对照消融均统一使用冻结的 <code>gpt-6-astra</code> 与单一共享 Shadow Hand 构型，且技能开发全程不使用仿真阶段真值。",
    "[data-bview='tasks']": "8 项 Bench2Dex 任务",
    "[data-bview='shifts']": "4 种分布偏移",
    "[data-bview='ablation']": "Q2 / Q3 消融实验",
    "[data-bview='real']": "真机 4 项任务",
    "#apx-summary": "展开查看论文完整原始数据表（表 1 – 表 5）",

    // Section 05: Simulator Deck
    "#sim-tag": "05 · Bench2Dex 仿真全集 · 全部 8 项任务",
    "#sim-title": "涵盖全部 8 项仿真任务的官方成功回放。",
    "#sim-desc": "以下均为共享 24 自由度 Shadow Hand 上的未剪辑官方评测成功回放，同步展示俯视主视角、左右腕部视角、实时触觉力读数与智能体动作追踪。",
    "#sim-st1-k": "交互轮次",
    "#sim-st2-k": "模型调用",
    "#sim-st3-k": "校验拒判",
    "#sim-grid-h": "全部 8 项 Bench2Dex 仿真任务 — 完整成功案例矩阵",
    "#sim-grid-p": "点击任意视频画面即可暂停或继续播放；点击 <b>影院详看 ↗</b> 可将该任务加载至上方大屏影院精看。",
    "#sim-cat-filter [data-fcat='all']": "全部 8 任务",
    "#sim-cat-filter [data-fcat='arrange']": "桌面整理与装载 (3)",
    "#sim-cat-filter [data-fcat='articulated']": "铰接容器与清理 (2)",
    "#sim-cat-filter [data-fcat='sorting']": "精细分类与装箱 (3)",

    // Section 06: Real World
    "#rw-tag": "06 · 真机双臂部署 · 79 / 100 次物理试验",
    "#rw-title": "在真实触觉双臂人形机器人上直接演化并验证。",
    "#rw-desc": "部署于配备两只 Sharpa Wave W01-SE 触觉灵巧手（<code>1 + 4</code> 指级触觉通道）与标定头部 RGB-D 感知的双臂人形机器人。每项任务均从单条真机演示冷启动，<b>零仿真迁移</b>且大模型权重冻结。",
    "#rw-st1-k": "物理试验",
    "#rw-st2-k": "触觉映射",
    "#rw-st3-k": "仿真迁移",
    "#fig4-tag": "图 4 · 双臂触觉人形平台与真机评测总览",
    "#fig4-cap": "<b>图 4（真机实验平台）：</b>配备两只 Sharpa Wave W01-SE 触觉灵巧手、头部 RGB-D 与双腕相机的双臂人形平台，在 100 次物理试验中依次取得：<em>方块分拣</em>（88.0%）、<em>倒水入杯</em>（68.0%）、<em>装鸭入袋</em>（84.0%）与<em>抓取彩椒</em>（76.0%；总体 <b>79.0%</b>）。",

    // Section 07: Citation & Footer
    "#cite-tag": "07 · 论文引用",
    "#cite-title": "论文引用（BibTeX）",
    "#foot-desc": "<b>DUA-Evo</b> · 当手部结构塑造多智能体组织与离线技能演化"
  };

  const EN_CACHE = {};
  const ZOOM_EN_CACHE = [];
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
    if (!ZOOM_EN_CACHE.length) {
      document.querySelectorAll(".fig-zoom").forEach((el) => {
        ZOOM_EN_CACHE.push(el.textContent);
      });
    }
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

    document.querySelectorAll(".fig-zoom").forEach((el, idx) => {
      el.textContent = currentLang === "zh" ? "点击放大查看 ⤢" : (ZOOM_EN_CACHE[idx] || "Click to expand ⤢");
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
