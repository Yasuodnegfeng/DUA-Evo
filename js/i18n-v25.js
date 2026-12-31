/* ==========================================================================
   DUA-Evo Bilingual Layer (English & 简体中文) — v25 Balanced Duo Cards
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
    "#nav-code-cta": "代码 · Coming Soon",
    "#hero-sub": "当手部结构塑造多智能体组织与离线技能演化",
    "#hero-btn-paper span": "论文 PDF",
    "#hero-btn-code span": "代码 (Coming Soon)",
    "#hero-btn-cite span": "引用",
    "#foot-code": "代码：Coming Soon",
    "#hero-authors": "周乐言<sup>1</sup>，王森<sup>1,†</sup>，朱立伟<sup>1</sup>，王鹏凯<sup>1</sup>，邓舒元<sup>2</sup>，王杰<sup>2</sup>，周三平<sup>1,*</sup>",
    "#hero-affil": "<span><sup>1</sup>西安交通大学 人工智能与机器人研究所</span><span><sup>2</sup>中国科学技术大学</span><span><sup>†</sup>项目负责人（Project leader）</span><span><sup>*</sup>通讯作者</span>",

    // Permanent Academic Paper Header (Right Below Opening Video)
    "#ph-eyebrow": "DUA-Evo · 1 + 4 触觉多智能体 · 零权重更新",
    "#ph-sub": "当手部结构塑造多智能体组织与离线技能演化",
    "#ph-authors": "<span>周乐言<sup>1</sup></span><span>王森<sup>1,†</sup></span><span>朱立伟<sup>1</sup></span><span>王鹏凯<sup>1</sup></span><span>邓舒元<sup>2</sup></span><span>王杰<sup>2</sup></span><span>周三平<sup>1,*</sup></span>",
    "#ph-affil": "<span><sup>1</sup>西安交通大学 人工智能与机器人研究所</span><span><sup>2</sup>中国科学技术大学</span>",
    "#ph-notes": "<sup>†</sup>项目负责人（Project leader）&nbsp;·&nbsp;<sup>*</sup>通讯作者",
    "#ph-btn-paper span": "论文 PDF",
    "#ph-btn-code span": "代码 (Coming Soon)",
    "#ph-btn-bib span": "引用",

    // 01 Core Insight
    "#ov-tag": "01 · 核心洞见",
    "#ov-title": "手部结构塑造协同与演化",
    "#ov-desc": "一套 1 + 4 手部划分，打通在线触觉协同与单视频技能演化。",
    "#tldr-badge": "TL;DR",
    "#ov-thesis": "冻结权重下，由 <b>规划器 + 拇指 + 四指</b> 完成提拉前触觉核验，并从 <b>单条演示</b> 持续演化角色技能。",
    "#pil1-h": "1 + 4 手部多智能体",
    "#pil1-p": "同一角色分工无缝适配仿真 Shadow Hand 与真机 Sharpa Wave。",
    "#pil2-h": "提拉前触觉快检",
    "#pil2-p": "85.4% 稳固抓取零额外大模型调用即可直接提拉。",
    "#pil3-h": "角色解耦技能演化",
    "#pil3-p": "跨角色归因 + 熟练度冻结，单演示从 0% 进化至 83.0% SR。",
    "#fig1-cap": "<b>图 1：</b>DUA-Evo 领跑 Bench2Dex（<b>74.69%</b>）与真机双臂任务（<b>79.0%</b>）。",

    // 02 Online Tactile Coordination
    "#meth-tag": "02 · 在线触觉协同",
    "#meth-title": "在线协同：1 + 4 触觉多智能体控制",
    "#meth-desc": "规划器编排子目标，拇指与四指在提拉前核验接触。",
    "#fig2-cap": "<b>图 2：</b>(a) 在线拇指/四指分工与三层双向通信协议（L1–L3）；(b) 离线角色归因技能演化。",
    "#proto-title": "三层双向通信协议",
    "#proto-sub": "动态拆解多智能体「传什么、何时通、如何解」的完整协同链路。",
    "#ps-l1-h": "信息层 · 传什么",
    "#ps-l1-s": "角色私有感知瓶颈与语义压缩",
    "#ps-l2-h": "门控层 · 何时通",
    "#ps-l2-s": "零大模型快速通道（85.4%）",
    "#ps-l3-h": "决策层 · 如何解",
    "#ps-l3-s": "安全否决与非对称纠偏（14.6%）",
    "#pfc-12": "抓取闭合",
    "#pfc-23": "异常 ⇄ 重试",
    "#pm1-k": "L1：节省 55.5% token · 原始触觉/关节严格私有",
    "#pm2-k": "L2：零大模型快检通道（0% vs. 26.7% 误干预）",
    "#pm3-k": "L3：异常经安全否决与非对称纠偏成功恢复",
    "#hw-title": "硬件无关的 1 + 4 触觉通道映射",
    "[data-hw='shadow']": "Shadow Hand (仿真)",
    "[data-hw='sharpa']": "Sharpa Wave (真机)",
    "#hw-foot": "同一套 1 + 4 角色分工跨触觉手即插即用，无需修改架构。",
    "#eff-title": "效率—成功率帕累托前沿",
    "#eff-tag": "Canned Food · 83.0% SR",
    "#ek1": "单回合 token（−55.5%）",
    "#ek2": "单次抓取耗时（提速 2.4×）",
    "#ek3": "每 100k token 成功率效率",
    "#figeff-cap": "在全部 6 项受控消融中 Token 开销严格占优，并稳居时延—成功率帕累托前沿。",

    // 03 Offline Skill Evolution
    "#evo-sec-tag": "03 · 离线技能演化",
    "#evo-sec-title": "离线演化：单视频 → 83.0% 成功率",
    "#evo-sec-desc": "多模态评论家按角色归因并冻结已掌握阶段，全程零权重更新。",
    "#es1-k": "01 · 单视频起手",
    "#es1-h": "单演示技能解析",
    "#es1-p": "从单条人类演示提取初始规划器、拇指与四指技能（v0）。",
    "#es2-k": "02 · 跨角色归因",
    "#es2-h": "多模态评论家",
    "#es2-p": "对比视觉与 1 + 4 触觉轨迹，精准定位失败角色。",
    "#es3-k": "03 · 零退化保护",
    "#es3-h": "阶段熟练度冻结",
    "#es3-p": "锁定已熟练阶段，避免迭代冲掉已掌握技能。",
    "#es4-k": "04 · 精英择优",
    "#es4-h": "定向技能注入",
    "#es4-p": "配对验证择优注入各角色技能（0% → 83.0% SR）。",
    "#evo-title": "离线技能自演化曲线",
    "[data-evmode='sr']": "全任务成功率 SR",
    "[data-evmode='lscr']": "阶段完成率 LSCR",
    "[data-evmode='cost']": "演化 API 费用 ($)",
    "#evo-replay": "↻ 重播",
    "#teaser-txt": "查看完整公式、协议与消融细节？",
    "#teaser-link": "阅读完整论文 (PDF) ↗",

    // 04 Benchmarks
    "#bm-tag": "04 · 定量评测",
    "#bm-title": "定量评测：仿真、偏移与真机表现",
    "#bm-desc": "1,600 次仿真 + 100 次真机试验，零阶段真值、零权重更新。",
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

    // 05 Simulator Workbench
    "#sim-tag": "05 · Bench2Dex 仿真工作台",
    "#sim-title": "交互式仿真工作台（8 项 Bench2Dex 任务）",
    "#sim-desc": "点击上方任意任务，实时查看真实第三人称回放与 1 + 4 智能体决策轨迹。",

    // 06 Real World
    "#rw-tag": "06 · 真机双臂部署",
    "#rw-title": "真机双臂人形（Sharpa Wave 触觉手）",
    "#rw-desc": "单条真机演示直接硬件演化，零仿真迁移。",
    "#fig4-cap": "<b>图 4：</b>双 Sharpa Wave 触觉手在 100 次物理试验中取得 <b>79.0%</b> 成功率。",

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
