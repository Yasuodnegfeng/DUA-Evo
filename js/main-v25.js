/* ==========================================================================
   DUA-Evo — Concentric Expanding Hero + Dynamic Vertical Bar Charts (v11)
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion = false;
  const isZh = () => !!(window.DUAEVO_I18N && window.DUAEVO_I18N.isZh());

  /* ========================================================================
     0. VERIFIED PAPER & VIDEO DATASETS (8 SIMULATOR TASKS + 4 REAL TASKS)
     ======================================================================== */
  const SIM_TASKS = [
    {
      id: "sports_ball",
      cat: "sorting",
      name: "Sports Ball Cup Sort",
      shortEn: "Sports Ball",
      nameZh: "运动球入杯分类",
      shortZh: "运动球分类",
      sr: 91.5, pyrua: 81.5, touch: 66.0,
      isFullShift: false,
      rounds: 8, calls: 16,
      video: "assets/videos/sim_sports_ball.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_sports_ball.jpg?v=20261229f",
      descEn: "Sorts four sports balls into matching colored cups across both hands.",
      descZh: "双臂将四种运动球按颜色精准分拣入杯。"
    },
    {
      id: "ball_box",
      cat: "arrange",
      name: "Ball Box Loading",
      shortEn: "Ball Box",
      nameZh: "球类装箱与双臂搬运",
      shortZh: "球类装箱",
      sr: 87.0, pyrua: 70.5, touch: 53.0,
      isFullShift: false,
      rounds: 8, calls: 14,
      video: "assets/videos/sim_ball_box.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_ball_box.jpg?v=20261229f",
      descEn: "Loads small balls, centers the wooden box bimanually, and packs the large soccer ball.",
      descZh: "装载小球、双臂居中搬运木盒并双手合抱装入足球。"
    },
    {
      id: "canned_food",
      cat: "arrange",
      name: "Canned Food Arrangement",
      shortEn: "Canned Food",
      nameZh: "罐头食品托盘摆放",
      shortZh: "罐头摆放",
      sr: 83.0, pyrua: 59.5, touch: 50.0,
      isFullShift: true,
      rounds: 9, calls: 19,
      video: "assets/videos/sim_canned_food.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_canned_food.jpg?v=20261229f",
      descEn: "Arranges four cans and cartons onto the tray under simultaneous spatial + visual shifts.",
      descZh: "在空间与视觉双重偏移下将四件罐装食品整齐码入木托盘。"
    },
    {
      id: "medicine_pack",
      cat: "sorting",
      name: "Medicine Shoebox Pack",
      shortEn: "Medicine",
      nameZh: "药品鞋盒打包",
      shortZh: "药品打包",
      sr: 82.5, pyrua: 90.5, touch: 72.0,
      isFullShift: false,
      rounds: 9, calls: 19,
      video: "assets/videos/sim_medicine_pack.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_medicine_pack.jpg?v=20261229f",
      descEn: "Centers the open shoebox and packs slim bottles and tubes cleanly inside.",
      descZh: "左手摆正鞋盒，双臂配合装入药瓶、牙膏管与小瓶。"
    },
    {
      id: "trash_disposal",
      cat: "articulated",
      name: "Trash Disposal",
      shortEn: "Trash Bin",
      nameZh: "掀盖垃圾分类清理",
      shortZh: "掀盖清理",
      sr: 79.0, pyrua: 64.0, touch: 67.0,
      isFullShift: true,
      rounds: 9, calls: 19,
      video: "assets/videos/sim_trash_disposal.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_trash_disposal.jpg?v=20261229f",
      descEn: "Flips open the articulated bin lid and clears crumpled paper, bottle, and peel inside.",
      descZh: "掀开铰接垃圾桶盖，依次清理纸团、塑料瓶与香蕉皮入桶。"
    },
    {
      id: "baking_tray",
      cat: "arrange",
      name: "Baking Tray Prep",
      shortEn: "Baking Tray",
      nameZh: "烘焙托盘备料",
      shortZh: "烘焙备料",
      sr: 74.5, pyrua: 68.0, touch: 33.0,
      isFullShift: false,
      rounds: 8, calls: 16,
      video: "assets/videos/sim_baking_tray.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_baking_tray.jpg?v=20261229f",
      descEn: "Arranges pastry brush, flat spatula, and cartons onto the baking tray.",
      descZh: "双臂协同将烘焙刷、扁平锅铲与纸盒码放至烤盘。"
    },
    {
      id: "fridge_fruit",
      cat: "articulated",
      name: "Fridge Fruit Shelf Sorting",
      shortEn: "Fridge Fruit",
      nameZh: "冰箱双门水果分层收纳",
      shortZh: "冰箱收纳",
      sr: 59.5, pyrua: 20.5, touch: 59.5,
      isFullShift: false,
      rounds: 16, calls: 22,
      video: "assets/videos/sim_fridge_fruit.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_fridge_fruit.jpg?v=20261229f",
      descEn: "Clears door swing, opens both articulated fridge doors, and shelves three fruits.",
      descZh: "避让门扇轨迹、打开冰箱双门并将水果分层收入搁板。"
    },
    {
      id: "stationery",
      cat: "sorting",
      name: "Stationery Category Sorting",
      shortEn: "Stationery",
      nameZh: "文具分类与竖直插筒",
      shortZh: "文具插筒",
      sr: 40.5, pyrua: 49.0, touch: 38.5,
      isFullShift: false,
      rounds: 10, calls: 22,
      video: "assets/videos/sim_stationery.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_stationery.jpg?v=20261229f",
      descEn: "Reorients slender pens vertically into the holder and sorts stationery into the tray.",
      descZh: "将细长笔空中竖直旋正插入笔筒，并归类收纳胶棒与电池。"
    }
  ];

  const REAL_TASKS = [
    {
      id: "block_sorting",
      name: "Block Sorting",
      shortEn: "Block Sorting",
      nameZh: "双臂颜色方块分拣",
      shortZh: "方块分拣",
      sr: 88.0, trials: "22 / 25",
      video: "assets/videos/real_block_sorting.mp4?v=20261229b",
      poster: "assets/videos/posters/real_block_sorting.jpg?v=20261229b",
      descEn: "Sorts scattered colored blocks onto matching zones across pose, visual, and clutter shifts.",
      descZh: "双臂将散落色块按颜色精准分拣至对应区域。"
    },
    {
      id: "pour_water",
      name: "Pour Water",
      shortEn: "Pour Water",
      nameZh: "双臂移杯与精准倒水",
      shortZh: "双臂倒水",
      sr: 68.0, trials: "17 / 25",
      video: "assets/videos/real_pour_water.mp4?v=20261229b",
      poster: "assets/videos/posters/real_pour_water.jpg?v=20261229b",
      descEn: "Centers the cup with one hand while the other grasps and smoothly pours the water bottle.",
      descZh: "一手对齐水杯，另一手稳握水瓶并平稳倾倒注水。"
    },
    {
      id: "place_in_bag",
      name: "Place in Bag",
      shortEn: "Place in Bag",
      nameZh: "双臂撑袋与软体装袋",
      shortZh: "软体装袋",
      sr: 84.0, trials: "21 / 25",
      video: "assets/videos/real_place_in_bag.mp4?v=20261229b",
      poster: "assets/videos/posters/real_place_in_bag.jpg?v=20261229b",
      descEn: "Holds open the deformable cloth bag while placing the plush duck cleanly inside.",
      descZh: "左手撑稳柔性布袋袋口，右手将毛绒小鸭平稳投入。"
    },
    {
      id: "grasp_pepper",
      name: "Grasp Pepper",
      shortEn: "Grasp Pepper",
      nameZh: "不规则红彩椒触觉抓取",
      shortZh: "抓取彩椒",
      sr: 76.0, trials: "19 / 25",
      video: "assets/videos/real_grasp_pepper.mp4?v=20261229b",
      poster: "assets/videos/posters/real_grasp_pepper.jpg?v=20261229b",
      descEn: "Grasps and lifts a smooth, irregular red bell pepper with tactile force protection.",
      descZh: "通过触觉力控保护稳定抓起并举升光滑不规则的红彩椒。"
    }
  ];

  // Exact Verbatim Paper Tables 1–5
  const TABLE1_COLS = ["Method", "Baking", "Canned", "Medicine", "Ball Box", "Sports", "Stationery", "Trash", "Fridge", "Avg."];
  const TABLE1_ROWS = [
    { group: "Learning-Based Policies" },
    { vals: ["ACT", "6.0", "9.5", "7.5", "9.0", "2.0", "2.0", "18.5", "0.5", "6.88"] },
    { vals: ["GR00T N1.7 w/ Tactile", "20.0", "12.0", "20.5", "29.0", "11.5", "8.5", "38.0", "2.0", "17.69"] },
    { vals: ["π0.5", "28.5", "12.0", "21.5", "14.5", "21.5", "0.0", "42.0", "6.0", "18.25"] },
    { vals: ["GigaWorld-Policy-0.6", "21.0", "40.0", "47.5", "66.0", "30.0", "46.0", "58.5", "23.0", "41.50"] },
    { vals: ["ME-Dex 1.5", "39.5", "55.5", "62.5", "48.5", "37.5", "30.5", "52.5", "44.5", "46.38"] },
    { vals: ["DexMan", "22.5", "47.5", "78.5", "<b>97.5</b>", "48.5", "18.5", "51.0", "34.0", "49.75"] },
    { vals: ["UniTacWAM", "16.5", "48.0", "69.5", "66.0", "72.0", "48.5", "63.0", "49.0", "54.06"] },
    { vals: ["TouchWAM-preview", "33.0", "50.0", "72.0", "53.0", "66.0", "38.5", "67.0", "<b>59.5</b>", "54.88"] },
    { group: "Agentic Methods with Stage-Level GT During Development" },
    { vals: ["PyRUA-Dex†", "68.0", "59.5", "<b>90.5</b>", "70.5", "81.5", "<b>49.0</b>", "64.0", "20.5", "62.94"] },
    { group: "Agentic Methods without Stage-Level GT During Development" },
    { ours: true, vals: ["DUA-Evo (Ours)", "<b>74.5</b>", "<b>83.0</b>", "82.5", "87.0", "<b>91.5</b>", "40.5", "<b>79.0</b>", "<b>59.5</b>", "<b>74.69</b>"] }
  ];

  const TABLE2_COLS = ["Method", "None", "Equi.", "Inv.", "Full"];
  const TABLE2_ROWS = [
    { vals: ["ACT", "16.0", "4.0", "4.3", "3.3"] },
    { vals: ["GR00T N1.7 w/ Tactile", "31.8", "6.3", "17.0", "15.8"] },
    { vals: ["π0.5", "27.3", "12.3", "16.0", "17.5"] },
    { vals: ["GigaWorld-Policy-0.6", "47.5", "36.8", "40.0", "41.8"] },
    { vals: ["ME-Dex 1.5", "56.8", "40.3", "45.3", "43.3"] },
    { vals: ["DexMan", "48.8", "49.8", "52.0", "48.5"] },
    { vals: ["UniTacWAM", "58.5", "49.0", "54.8", "54.0"] },
    { vals: ["TouchWAM-preview", "58.3", "45.8", "56.5", "59.0"] },
    { vals: ["PyRUA-Dex†", "67.3", "64.0", "58.8", "61.8"] },
    { ours: true, vals: ["DUA-Evo (Ours)", "<b>75.5</b>", "<b>74.5</b>", "<b>76.3</b>", "<b>72.5</b>"] }
  ];

  const TABLE3_COLS = ["Method", "Calls", "Tokens (k)", "Plan (s)", "Pre-Lift (s)", "Fast (%)", "SR (%)"];
  const TABLE3_ROWS = [
    { vals: ["Single-Agent VLM", "<b>14.9</b>", "300.2", "27.9", "1.04", "<b>87.7</b>", "66.0"] },
    { vals: ["Planner + Hand Agent", "24.9", "247.1", "<b>12.1</b>", "<b>0.91</b>", "83.1", "61.0"] },
    { vals: ["w/o Pre-Lift Check", "39.5", "318.3", "23.1", "—", "—", "52.0"] },
    { vals: ["Always-On Verify", "66.7", "495.4", "17.8", "15.88", "0.0", "36.0"] },
    { ours: true, vals: ["DUA-Evo (Ours)", "21.8", "<b>220.6</b>", "12.5", "1.74", "85.4", "<b>83.0</b>"] }
  ];

  const TABLE4A_COLS = ["Variant", "Canned", "Baking", "Avg. SR (%)"];
  const TABLE4A_ROWS = [
    { vals: ["Single-Agent VLM", "66.0", "19.0", "42.5"] },
    { vals: ["Planner + Hand Agent", "61.0", "38.0", "49.5"] },
    { ours: true, vals: ["DUA-Evo (Full)", "<b>83.0</b>", "<b>74.5</b>", "<b>78.8</b>"] }
  ];

  const TABLE4B_COLS = ["Variant (from v0)", "Rollouts", "SR (%)", "LSCR (%)"];
  const TABLE4B_ROWS = [
    { vals: ["v0 (Video-init)", "0", "0.0", "50.0"] },
    { vals: ["Single-Agent Serial", "40", "0.0", "43.8"] },
    { vals: ["Single-Agent + Pop-Evo (@48)", "48", "0.0", "75.0"] },
    { ours: true, vals: ["DUA-Evo (@48 matched)", "<b>48</b>", "<b>62.5</b>", "<b>90.6</b>"] },
    { vals: ["Single-Agent + Pop-Evo (final)", "60", "0.0", "75.0"] },
    { ours: true, vals: ["DUA-Evo (Full final)", "64", "<b>83.0</b>", "<b>92.7</b>"] }
  ];

  const TABLE5_COLS = ["Physical Task", "Success / Trials", "SR (%)"];
  const TABLE5_ROWS = [
    { vals: ["Block Sorting", "22 / 25", "88.0"] },
    { vals: ["Pour Water", "17 / 25", "68.0"] },
    { vals: ["Place in Bag", "21 / 25", "84.0"] },
    { vals: ["Grasp Pepper", "19 / 25", "76.0"] },
    { ours: true, vals: ["Total (Overall)", "<b>79 / 100</b>", "<b>79.0</b>"] }
  ];

  /* ========================================================================
     1. FLOATING TOOLTIPS (.tip)
     ======================================================================== */
  const tip = document.createElement("div");
  tip.className = "tip";
  tip.setAttribute("role", "tooltip");
  tip.innerHTML = '<div class="tv"></div><div class="tl"><i></i><span></span></div><div class="tn"></div>';
  document.body.appendChild(tip);
  const tipV = tip.querySelector(".tv");
  const tipI = tip.querySelector(".tl i");
  const tipL = tip.querySelector(".tl span");
  const tipN = tip.querySelector(".tn");

  function placeTip(x, y) {
    const w = tip.offsetWidth || 210;
    const h = tip.offsetHeight || 64;
    tip.style.left = Math.max(10, Math.min(x + 14, window.innerWidth - w - 10)) + "px";
    tip.style.top = Math.max(10, y + 18 + h > window.innerHeight - 10 ? y - h - 12 : y + 18) + "px";
  }
  function showTip(el, x, y) {
    tipV.textContent = el.getAttribute("data-tv") || "";
    tipL.textContent = el.getAttribute("data-tl") || "";
    tipI.style.background = el.getAttribute("data-tc") || "#7C3AED";
    const note = el.getAttribute("data-tn") || "";
    tipN.textContent = note;
    tipN.hidden = !note;
    tip.classList.add("on");
    placeTip(x, y);
  }
  function hideTip() { tip.classList.remove("on"); }
  function bindTooltips(root) {
    (root || document).querySelectorAll("[data-tv]").forEach((el) => {
      if (el._tipBound) return;
      el._tipBound = true;
      el.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") showTip(el, e.clientX, e.clientY); });
      el.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") placeTip(e.clientX, e.clientY); });
      el.addEventListener("pointerleave", hideTip);
      el.addEventListener("click", (e) => { if (e.pointerType === "touch") showTip(el, e.clientX, e.clientY); });
    });
  }
  window.addEventListener("scroll", hideTip, { passive: true });

  /* ========================================================================
     2. TRANSPARENT-TO-FROSTED TOPBAR & SCROLL SPY
     ======================================================================== */
  function setupTopNav() {
    const nav = document.getElementById("topnav");
    const navProg = document.getElementById("nav-prog");
    const topStage = document.getElementById("top");
    const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const secs = links.map((a) => document.getElementById(a.getAttribute("href").slice(1)));
    let ticking = false;

    function update() {
      ticking = false;
      const lightStart = topStage ? (topStage.offsetHeight - 84) : 900;
      if (nav) nav.classList.toggle("solid", window.scrollY > lightStart);
      if (navProg) {
        const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        navProg.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / maxS)).toFixed(4)})`;
      }
      const focalY = window.innerHeight * 0.34;
      let activeIdx = -1;
      secs.forEach((sec, idx) => {
        if (sec && sec.getBoundingClientRect().top <= focalY) activeIdx = idx;
      });
      links.forEach((a, idx) => {
        if (idx === activeIdx) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ========================================================================
     3. KPI STRIP SCROLL-TRIGGERED COUNT-UP (Hero 1->4->4x4 runs inline)
     ======================================================================== */
  function setupExpandingHero() {
    // Hero 1 -> 4 -> 4x4 expansion runs immediately via inline #hero-inline script.
    // KPI Strip Scroll-Triggered Count-Up (replays cleanly when scrolled back in)
    const strip = document.getElementById("kpi-strip");
    if (strip && !reduceMotion) {
      const nums = Array.from(strip.querySelectorAll("[data-count]"));
      let kpiActive = false;
      let kpiRaf = 0;

      const resetKPI = () => {
        if (kpiRaf) { cancelAnimationFrame(kpiRaf); kpiRaf = 0; }
        nums.forEach((el) => {
          const dec = parseInt(el.getAttribute("data-dec") || "1", 10);
          const tpl = el.getAttribute("data-tpl") || "{}";
          el.textContent = tpl.replace("{}", (0).toFixed(dec));
        });
      };

      const runKPI = () => {
        if (kpiRaf) { cancelAnimationFrame(kpiRaf); kpiRaf = 0; }
        const t0 = performance.now();
        const step = (now) => {
          const k = Math.min(1, (now - t0) / 900);
          const e = 1 - Math.pow(1 - k, 3);
          nums.forEach((el) => {
            const target = parseFloat(el.getAttribute("data-count"));
            const dec = parseInt(el.getAttribute("data-dec") || "1", 10);
            const tpl = el.getAttribute("data-tpl") || "{}";
            el.textContent = tpl.replace("{}", (target * e).toFixed(dec));
          });
          if (k < 1) kpiRaf = requestAnimationFrame(step);
          else kpiRaf = 0;
        };
        kpiRaf = requestAnimationFrame(step);
      };

      if ("IntersectionObserver" in window) {
        resetKPI();
        new IntersectionObserver((es) => {
          const en = es[0];
          if (en.isIntersecting && en.intersectionRatio >= 0.2) {
            if (!kpiActive) {
              kpiActive = true;
              runKPI();
            }
          } else if (!en.isIntersecting) {
            kpiActive = false;
            resetKPI();
          }
        }, { threshold: [0, 0.2] }).observe(strip);
      } else {
        runKPI();
      }
    }
  }

  /* ========================================================================
     4. INTERACTIVE 8-TASK BENCH2DEX SIMULATOR WORKBENCH
     ======================================================================== */
  const WORKBENCH_TRACES = {
    canned_food: {
      promptEn: "Arrange all four canned items upright on the tray.",
      promptZh: "将四件罐装食品整齐码放到木托盘上。",
      stages: [
        {
          en: "First, the master chef can.",
          zh: "首先抓取大型罐头。",
          sumEn: "Planner assigns right hand; Thumb & 4-Finger negotiate side wrap and pass pre-lift check.",
          sumZh: "规划器指派右手；拇指与四指协商侧包络抓取并通过抬前触觉快检。",
          armEn: "Right arm", armZh: "右臂", primEn: "Grip and lift", primZh: "抓取并提拉",
          hl: 2,
          code: [
            'arm, target = "right", "master_chef_can"',
            'grasp_depth_cm, rim_deg = 2.8, 10.0',
            'gate = prelift_verify_1plus4(f_T=2.2, f_F=4.9)',
            'assert gate.ok  # Fast Path (0 extra LLM)',
            'act("place_upright", zone="tray_back_right")'
          ]
        },
        {
          en: "Next, the milk carton.",
          zh: "接下来摆放牛奶盒。",
          sumEn: "Left hand approaches milk carton with parallel opposition; deterministic gate clears lift.",
          sumZh: "左手对称贴合牛奶盒侧面，确定性触觉门控确认受力均衡后直接提拉。",
          armEn: "Left arm", armZh: "左臂", primEn: "Pre-lift verify", primZh: "抬前核验提拉",
          hl: 3,
          code: [
            'arm, target = "left", "milk_box"',
            'thumb_opp_deg, spread_deg = 32.0, 6.5',
            'closure_mode = "uniform"',
            'gate = prelift_verify_1plus4(f_T=1.9, f_F=4.4)',
            'act("place_upright", zone="tray_front_left")'
          ]
        },
        {
          en: "Now, the MSG bottle.",
          zh: "接着抓取味精瓶。",
          sumEn: "Right hand clears neighboring can and wraps narrow cylinder with tactile-verified clamp force.",
          sumZh: "右手避让相邻罐头，按触觉验证夹持力稳固包裹细长瓶身。",
          armEn: "Right arm", armZh: "右臂", primEn: "Grip and lift", primZh: "稳固提拉",
          hl: 1,
          code: [
            'arm, target = "right", "msg_bottle"',
            'grasp_depth_cm, clamp_n = 2.4, 2.3',
            'finger_roles = ["oppose", "hold", "stab", "hold"]',
            'gate = prelift_verify_1plus4(f_T=2.0, f_F=4.2)',
            'act("place_upright", zone="tray_front_right")'
          ]
        },
        {
          en: "Finish with the potted meat can.",
          zh: "最后放入午餐肉罐头。",
          sumEn: "Low-profile rim grasp verified by 1 + 4 touch sensors; all four items placed upright.",
          sumZh: "低矮罐头边缘抓取经 1 + 4 触觉校验通过，四件食品全部稳固直立入盘。",
          armEn: "Left arm", armZh: "左臂", primEn: "Place upright ✓", primZh: "直立放置 ✓",
          hl: 4,
          code: [
            'arm, target = "left", "potted_meat_can"',
            'grasp_depth_cm, pitch_deg = 1.6, -18.0',
            'gate = prelift_verify_1plus4(f_T=2.1, f_F=4.6)',
            'act("place_upright", zone="tray_center")',
            '# Episode status: 4/4 upright -> SUCCESS'
          ]
        }
      ]
    },
    sports_ball: {
      promptEn: "Sort all four sports balls into the matching cups.",
      promptZh: "将四个运动球按颜色分类放入对应杯中。",
      stages: [
        {
          en: "Pick the tennis ball first.",
          zh: "先抓取网球入杯。",
          sumEn: "Right hand forms 3-finger tripod with thumb opposition and drops ball cleanly into target cup.",
          sumZh: "右手拇指与三指形成稳固对掌包络，精准将网球投入目标杯。",
          armEn: "Right arm", armZh: "右臂", primEn: "Tripod grasp", primZh: "三指抓取",
          hl: 2,
          code: [
            'arm, target = "right", "tennis_ball"',
            'thumb_opp_deg, spread_deg = 42.0, 9.0',
            'gate = prelift_verify_1plus4(f_T=1.8, f_F=3.9)',
            'act("drop_in_cup", zone="right_cup")'
          ]
        },
        {
          en: "Next, the baseball on the left.",
          zh: "接着抓取左侧棒球。",
          sumEn: "Left hand matches curved sphere contact belief; zero extra LLM calls on pre-lift check.",
          sumZh: "左手球面触觉预期匹配，抬前快检零大模型调用直接放行。",
          armEn: "Left arm", armZh: "左臂", primEn: "Grip and lift", primZh: "抓取并提拉",
          hl: 2,
          code: [
            'arm, target = "left", "baseball"',
            'grasp_depth_cm, clamp_n = 2.5, 2.4',
            'gate = prelift_verify_1plus4(f_T=2.1, f_F=4.5)',
            'act("drop_in_cup", zone="left_cup")'
          ]
        },
        {
          en: "Now, the golf ball (precision pinch).",
          zh: "精细捏取高尔夫球。",
          sumEn: "Switches Four-Finger roles to precision pinch while retracting ring & little fingers.",
          sumZh: "四指切换精细捏取角色，无名指与小指主动回缩避障。",
          armEn: "Right arm", armZh: "右臂", primEn: "Precision pinch", primZh: "精细捏取",
          hl: 1,
          code: [
            'arm, target = "right", "golf_ball"',
            'finger_roles = ["oppose", "stab", "retract", "retract"]',
            'gate = prelift_verify_1plus4(f_T=1.1, f_F=1.6)',
            'act("drop_in_cup", zone="right_cup")'
          ]
        },
        {
          en: "Place the final racquetball.",
          zh: "放入最后一个壁球。",
          sumEn: "Balanced sphere enclosure clears cup rim; all four sports balls sorted cleanly.",
          sumZh: "球体稳固包络越过杯沿，四个运动球全部精准入杯。",
          armEn: "Left arm", armZh: "左臂", primEn: "Drop in cup ✓", primZh: "入杯完成 ✓",
          hl: 3,
          code: [
            'arm, target = "left", "racquetball"',
            'closure_mode, clamp_n = "distal_first", 2.0',
            'gate = prelift_verify_1plus4(f_T=1.7, f_F=3.6)',
            'act("drop_in_cup", zone="left_cup")  # 4/4 ✓'
          ]
        }
      ]
    },
    ball_box: {
      promptEn: "Load all spheres and center the wooden box.",
      promptZh: "装载大小球体并将木盒居中整理。",
      stages: [
        {
          en: "Load the small spheres first.",
          zh: "先将小球装入木盒。",
          sumEn: "Right hand grasps low-friction sphere with deep distal-first wrap before lifting into box.",
          sumZh: "右手采用远端优先包络克服光滑球面打滑，平稳装入木盒。",
          armEn: "Right arm", armZh: "右臂", primEn: "Distal wrap", primZh: "远端包络",
          hl: 1,
          code: [
            'arm, target = "right", "small_sphere_1"',
            'closure_mode, preload_deg = "distal_first", 22.0',
            'gate = prelift_verify_1plus4(f_T=1.6, f_F=3.8)',
            'act("place_in_box", zone="wood_box")'
          ]
        },
        {
          en: "Center the wooden box bimanually.",
          zh: "双臂配合将木盒推至中央。",
          sumEn: "Planner coordinates dual hands on opposite box edges to align workspace center.",
          sumZh: "规划器协调双臂托推木盒两侧，将其对准工作区中央。",
          armEn: "Dual arms", armZh: "双臂协同", primEn: "Push container", primZh: "双臂居中",
          hl: 2,
          code: [
            'arm, target = "bimanual", "wooden_box"',
            'shift_xy_cm = (0.0, -4.5)',
            'act("push_container", align="workspace_center")',
            '# Box centered within 1.2 cm tolerance'
          ]
        },
        {
          en: "Load the remaining medium balls.",
          zh: "装入其余中等球体。",
          sumEn: "Left hand verifies opposing thumb contact and clears wooden rim cleanly.",
          sumZh: "左手核验拇指对掌受力后越过盒沿稳固释放。",
          armEn: "Left arm", armZh: "左臂", primEn: "Grip and lift", primZh: "抓取入盒",
          hl: 2,
          code: [
            'arm, target = "left", "medium_ball"',
            'thumb_opp_deg, clamp_n = 38.0, 2.5',
            'gate = prelift_verify_1plus4(f_T=2.0, f_F=4.4)',
            'act("place_in_box", zone="wood_box")'
          ]
        },
        {
          en: "Bimanually pack the large soccer ball.",
          zh: "双手合抱装入大号足球。",
          sumEn: "Dual hands form wide opposition cradle and lower the soccer ball smoothly into the box.",
          sumZh: "双手协同宽幅合抱大足球，平稳落入木盒完成任务。",
          armEn: "Dual arms", armZh: "双臂合抱", primEn: "Bimanual pack ✓", primZh: "双臂装箱 ✓",
          hl: 3,
          code: [
            'arm, target = "bimanual", "soccer_ball"',
            'spread_deg, clamp_n = 14.0, 3.2',
            'gate = prelift_verify_1plus4(f_T=2.9, f_F=6.1)',
            'act("place_in_box", zone="wood_box")  # 4/4 ✓'
          ]
        }
      ]
    },
    medicine_pack: {
      promptEn: "Center the shoebox and pack all three medicine items.",
      promptZh: "摆正鞋盒并将三件药品稳妥装入盒内。",
      stages: [
        {
          en: "Align the open shoebox first.",
          zh: "先将敞口鞋盒摆正。",
          sumEn: "Left hand nudges shoebox rim to open clear drop corridor for both arms.",
          sumZh: "左手轻推鞋盒边缘对齐摆放区，为双臂留出清晰落物空间。",
          armEn: "Left arm", armZh: "左臂", primEn: "Align container", primZh: "容器对齐",
          hl: 2,
          code: [
            'arm, target = "left", "shoebox"',
            'push_vec_cm = (2.5, -1.8)',
            'act("push_container", zone="center_mat")',
            '# Drop zone cleared'
          ]
        },
        {
          en: "Pack the medicine bottle.",
          zh: "装入药瓶。",
          sumEn: "Right hand aligns wrist roll to bottle axis; pre-lift touch gate passes immediately.",
          sumZh: "右手调整腕部滚转贴合药瓶轴线，抬前触觉门控即时放行。",
          armEn: "Right arm", armZh: "右臂", primEn: "Grip and lift", primZh: "抓取入盒",
          hl: 2,
          code: [
            'arm, target = "right", "medicine_bottle"',
            'grasp_depth_cm, rim_deg = 2.2, 8.0',
            'gate = prelift_verify_1plus4(f_T=1.9, f_F=4.0)',
            'act("place_in_box", zone="shoebox_right")'
          ]
        },
        {
          en: "Next, the slim ointment tube.",
          zh: "接着装入细长药膏管。",
          sumEn: "Four-Finger narrows spread for flat tube grip; thumb verifies firm central opposition.",
          sumZh: "四指收拢指距夹持扁平药膏管，拇指确认中心对掌受力。",
          armEn: "Left arm", armZh: "左臂", primEn: "Flat-tube grasp", primZh: "扁管夹持",
          hl: 1,
          code: [
            'arm, target = "left", "ointment_tube"',
            'finger_spread_deg, depth_cm = -6.0, 1.5',
            'gate = prelift_verify_1plus4(f_T=1.5, f_F=3.1)',
            'act("place_in_box", zone="shoebox_center")'
          ]
        },
        {
          en: "Place the final pill vial inside.",
          zh: "放入最后一个小药瓶。",
          sumEn: "Clean vertical drop inside box walls; all items packed without tipping.",
          sumZh: "垂直平稳落入盒内，全部药品整洁装箱无倾倒。",
          armEn: "Right arm", armZh: "右臂", primEn: "Pack complete ✓", primZh: "装箱完成 ✓",
          hl: 3,
          code: [
            'arm, target = "right", "pill_vial"',
            'closure_mode, clamp_n = "uniform", 1.9',
            'gate = prelift_verify_1plus4(f_T=1.6, f_F=3.4)',
            'act("place_in_box", zone="shoebox_left")  # ✓'
          ]
        }
      ]
    },
    trash_disposal: {
      promptEn: "Open the flip-top bin, dispose all trash, and close lid.",
      promptZh: "掀开垃圾桶盖，清理三件垃圾后合盖。",
      stages: [
        {
          en: "Flip open the articulated bin lid.",
          zh: "先掀开铰接垃圾桶盖。",
          sumEn: "Left hand hooks front lip of articulated lid and sweeps upward past hinge detent.",
          sumZh: "左手勾住桶盖前缘向上翻转，越过铰链限位稳固敞开。",
          armEn: "Left arm", armZh: "左臂", primEn: "Open articulated", primZh: "掀开铰接盖",
          hl: 2,
          code: [
            'arm, target = "left", "trash_bin_lid"',
            'approach_elev_deg, rim_deg = 35.0, -15.0',
            'act("open_articulated", angle_deg=95.0)',
            '# Bin aperture open'
          ]
        },
        {
          en: "Clear the crumpled paper ball.",
          zh: "清理揉皱纸团入桶。",
          sumEn: "Right hand soft-closes on deformable paper with low clamp force to avoid crushing slip.",
          sumZh: "右手以柔和夹持力闭合抓取可变形纸团，防止捏滑。",
          armEn: "Right arm", armZh: "右臂", primEn: "Soft grasp", primZh: "柔顺抓取",
          hl: 1,
          code: [
            'arm, target = "right", "crumpled_paper"',
            'clamp_force_n, closure = 1.4, "distal_first"',
            'gate = prelift_verify_1plus4(f_T=1.2, f_F=2.8)',
            'act("dispose", zone="bin_opening")'
          ]
        },
        {
          en: "Dispose the plastic bottle and peel.",
          zh: "依次投入塑料瓶与果皮。",
          sumEn: "Bimanual alternating pickup clears remaining tabletop items cleanly into the open bin.",
          sumZh: "双臂交替抓取其余桌面垃圾并精准投入桶内。",
          armEn: "Right arm", armZh: "右臂", primEn: "Grip and lift", primZh: "抓取投入",
          hl: 2,
          code: [
            'arm, target = "right", "plastic_bottle"',
            'grasp_depth_cm, thumb_opp_deg = 2.6, 36.0',
            'gate = prelift_verify_1plus4(f_T=2.0, f_F=4.3)',
            'act("dispose", zone="bin_opening")'
          ]
        },
        {
          en: "Close the bin lid cleanly.",
          zh: "合上垃圾桶盖完成清理。",
          sumEn: "Left hand sweeps lid back onto bin rim; all 3 items disposed and lid latched.",
          sumZh: "左手将桶盖平稳推回闭合，三件垃圾清理完毕。",
          armEn: "Left arm", armZh: "左臂", primEn: "Close lid ✓", primZh: "合盖完成 ✓",
          hl: 2,
          code: [
            'arm, target = "left", "trash_bin_lid"',
            'wrist_pitch_deg = -20.0',
            'act("close_articulated", target_deg=0.0)',
            '# Episode status: 3/3 disposed + lid closed ✓'
          ]
        }
      ]
    },
    baking_tray: {
      promptEn: "Arrange brush, flat spatula, and cartons on the tray.",
      promptZh: "将烘焙刷、扁平锅铲与纸盒码放至烤盘。",
      stages: [
        {
          en: "Grasp the flat spatula edge.",
          zh: "先抓取贴桌扁平锅铲。",
          sumEn: "Thumb lowers approach elevation to scoop thin handle; 4-finger stabilizes blade balance.",
          sumZh: "拇指压低入角托起薄柄锅铲，四指协同稳住重心平衡。",
          armEn: "Right arm", armZh: "右臂", primEn: "Low-angle scoop", primZh: "低角托抓",
          hl: 1,
          code: [
            'arm, target = "right", "flat_spatula"',
            'grasp_depth_cm, pitch_deg = 1.2, -28.0',
            'gate = prelift_verify_1plus4(f_T=1.6, f_F=3.3)',
            'act("place_on_tray", zone="baking_tray_right")'
          ]
        },
        {
          en: "Next, the pastry brush.",
          zh: "接着摆放烘焙刷。",
          sumEn: "Left hand grips wooden brush handle cleanly avoiding bristle deformation.",
          sumZh: "左手精准夹持木质刷柄，避开柔软刷毛区。",
          armEn: "Left arm", armZh: "左臂", primEn: "Handle grasp", primZh: "刷柄夹持",
          hl: 2,
          code: [
            'arm, target = "left", "pastry_brush"',
            'finger_spread_deg, clamp_n = -4.0, 2.0',
            'gate = prelift_verify_1plus4(f_T=1.8, f_F=3.7)',
            'act("place_on_tray", zone="baking_tray_left")'
          ]
        },
        {
          en: "Place the gelatin box.",
          zh: "摆放明胶纸盒。",
          sumEn: "Balanced parallel enclosure on rectangular box; deterministic gate clears lift.",
          sumZh: "平行包络稳固夹持方盒，确定性门控零大模型放行。",
          armEn: "Right arm", armZh: "右臂", primEn: "Pre-lift verify", primZh: "抬前核验",
          hl: 2,
          code: [
            'arm, target = "right", "gelatin_box"',
            'thumb_opp_deg, clamp_n = 30.0, 2.1',
            'gate = prelift_verify_1plus4(f_T=1.9, f_F=4.1)',
            'act("place_on_tray", zone="baking_tray_back")'
          ]
        },
        {
          en: "Finish with the pudding box.",
          zh: "最后放好布丁纸盒。",
          sumEn: "Left hand aligns final box neatly inside tray lip; all 4 baking items arranged.",
          sumZh: "左手将布丁盒整齐码入烤盘边缘，四件备料全部就位。",
          armEn: "Left arm", armZh: "左臂", primEn: "Place on tray ✓", primZh: "码盘完成 ✓",
          hl: 3,
          code: [
            'arm, target = "left", "pudding_box"',
            'grasp_depth_cm, rim_deg = 2.0, 0.0',
            'gate = prelift_verify_1plus4(f_T=1.8, f_F=3.9)',
            'act("place_on_tray", zone="baking_tray_front") # ✓'
          ]
        }
      ]
    },
    fridge_fruit: {
      promptEn: "Open both fridge doors, shelve fruits, and close doors.",
      promptZh: "打开冰箱双门，分层收纳水果后关门。",
      stages: [
        {
          en: "Open the dual fridge doors.",
          zh: "先依次拉开冰箱双门。",
          sumEn: "Planner clears door-swing radius before pulling left and right handles wide open.",
          sumZh: "规划器提前避让门扇摆动半径，双臂依次拉开左右门把手。",
          armEn: "Dual arms", armZh: "双臂开门", primEn: "Open articulated", primZh: "双门开启",
          hl: 2,
          code: [
            'arm, target = "bimanual", "fridge_doors"',
            'clearance_cm = 8.5  # avoid door-swing collision',
            'act("open_articulated", left_deg=105, right_deg=105)',
            '# Interior shelves accessible'
          ]
        },
        {
          en: "Shelve the apple on the upper rack.",
          zh: "将苹果收入上层搁板。",
          sumEn: "Right hand grasps apple with spherical wrap and inserts cleanly past shelf lip.",
          sumZh: "右手球面包裹苹果，稳固越过搁板前缘收入上层。",
          armEn: "Right arm", armZh: "右臂", primEn: "Shelve fruit", primZh: "上层收纳",
          hl: 2,
          code: [
            'arm, target = "right", "apple"',
            'thumb_opp_deg, clamp_n = 40.0, 2.2',
            'gate = prelift_verify_1plus4(f_T=2.0, f_F=4.4)',
            'act("place_on_shelf", shelf="upper_rack")'
          ]
        },
        {
          en: "Next, place the banana inside.",
          zh: "接着将香蕉收入下层。",
          sumEn: "Left hand adapts wrist roll to curved banana stem; tactile gate confirms balanced grip.",
          sumZh: "左手旋转腕角贴合弯曲香蕉身，触觉门控确认受力均衡。",
          armEn: "Left arm", armZh: "左臂", primEn: "Curved grasp", primZh: "曲面抓取",
          hl: 1,
          code: [
            'arm, target = "left", "banana"',
            'wrist_roll_deg, clamp_n = 18.0, 1.8',
            'gate = prelift_verify_1plus4(f_T=1.5, f_F=3.5)',
            'act("place_on_shelf", shelf="lower_rack")'
          ]
        },
        {
          en: "Close both fridge doors.",
          zh: "关闭冰箱双门完成收纳。",
          sumEn: "Both arms sweep left and right doors shut flush against the cabinet frame.",
          sumZh: "双臂平稳推合左右门扇，冰箱收纳任务圆满完成。",
          armEn: "Dual arms", armZh: "双臂关门", primEn: "Close doors ✓", primZh: "双门闭合 ✓",
          hl: 2,
          code: [
            'arm, target = "bimanual", "fridge_doors"',
            'approach_elev_deg = 12.0',
            'act("close_articulated", left_deg=0, right_deg=0)',
            '# Episode status: shelved + doors closed ✓'
          ]
        }
      ]
    },
    stationery: {
      promptEn: "Insert slender pens upright and sort glue & battery.",
      promptZh: "将细笔竖直插入笔筒，并归类胶棒与电池。",
      stages: [
        {
          en: "Pinch & reorient the first pen upright.",
          zh: "捏取细笔并在空中竖直旋正。",
          sumEn: "Thumb + index precision pinch lifts slender pen, then rotates wrist to vertical alignment.",
          sumZh: "拇指与食指精细捏起细长笔杆，腕部旋正至竖直插筒姿态。",
          armEn: "Right arm", armZh: "右臂", primEn: "Reorient held", primZh: "空中旋正",
          hl: 2,
          code: [
            'arm, target = "right", "pen_1"',
            'finger_roles = ["oppose", "stab", "retract", "retract"]',
            'act("reorient_held", target_tilt_deg=0.0)',
            'act("insert_vertical", zone="pen_cup")'
          ]
        },
        {
          en: "Insert the second pen into the cup.",
          zh: "将第二支笔竖直插入笔筒。",
          sumEn: "Tactile check verifies zero slip during vertical insertion into narrow pen cup.",
          sumZh: "触觉核验确认竖直插筒过程无滑脱，精准落入狭口笔筒。",
          armEn: "Left arm", armZh: "左臂", primEn: "Vertical insert", primZh: "竖直插筒",
          hl: 2,
          code: [
            'arm, target = "left", "pen_2"',
            'grasp_depth_cm, clamp_n = 1.3, 1.7',
            'gate = prelift_verify_1plus4(f_T=1.2, f_F=1.9)',
            'act("insert_vertical", zone="pen_cup")'
          ]
        },
        {
          en: "Sort the glue stick into the plastic box.",
          zh: "将胶棒归类放入收纳盒。",
          sumEn: "Right hand grasps cylindrical glue stick and places it neatly into the organizer box.",
          sumZh: "右手稳固抓起圆柱胶棒并平整归类入塑料收纳盒。",
          armEn: "Right arm", armZh: "右臂", primEn: "Grip and lift", primZh: "抓取归类",
          hl: 2,
          code: [
            'arm, target = "right", "glue_stick"',
            'thumb_opp_deg, clamp_n = 34.0, 2.0',
            'gate = prelift_verify_1plus4(f_T=1.7, f_F=3.4)',
            'act("place_in_box", zone="plastic_box")'
          ]
        },
        {
          en: "Finish with the AA battery.",
          zh: "最后放入干电池完成分类。",
          sumEn: "Precision pinch transfers small battery into plastic box; all 4 stationery items sorted.",
          sumZh: "精细捏取小号干电池放入收纳盒，全部文具分类完毕。",
          armEn: "Left arm", armZh: "左臂", primEn: "Sort complete ✓", primZh: "分类完成 ✓",
          hl: 3,
          code: [
            'arm, target = "left", "battery"',
            'finger_roles = ["oppose", "stab", "retract", "retract"]',
            'gate = prelift_verify_1plus4(f_T=1.1, f_F=1.7)',
            'act("place_in_box", zone="plastic_box")  # 4/4 ✓'
          ]
        }
      ]
    }
  };

  function setupSimulatorWall() {
    const tabsEl = document.getElementById("sim-task-tabs");
    const speedBtns = Array.from(document.querySelectorAll("#sim-speed button"));
    const video = document.getElementById("sw-video");
    const stageEl = document.getElementById("sw-stage");
    const playBtn = document.getElementById("sw-playbtn");
    const fsBtn = document.getElementById("sw-fsbtn");
    const scrubEl = document.getElementById("sw-scrub");
    const scrubFill = document.getElementById("sw-scrub-fill");
    const timeEl = document.getElementById("sw-time");
    const frameEl = document.getElementById("sw-frame-counter");
    const segBtns = Array.from(document.querySelectorAll("#sw-seg-rail .sw-seg"));
    if (!tabsEl || !video) return;

    // Order tasks with Canned Food (hero paper task) first
    const orderedTasks = [
      SIM_TASKS.find((t) => t.id === "canned_food"),
      ...SIM_TASKS.filter((t) => t.id !== "canned_food")
    ].filter(Boolean);

    let curTaskIdx = 0;
    let curStageIdx = 0;
    let curSpeed = 1.0;

    function fmtTime(sec) {
      if (!isFinite(sec) || sec < 0) return "0:00";
      const s = Math.floor(sec);
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${m}:${r < 10 ? "0" : ""}${r}`;
    }

    function renderTabs() {
      const zh = isZh();
      tabsEl.innerHTML = orderedTasks.map((t, i) => `
        <button type="button" class="sw-tab" role="tab" aria-selected="${i === curTaskIdx}" data-tidx="${i}">
          <span>${zh ? t.shortZh : t.shortEn}</span>
          <span class="sw-tab-sr">${t.sr.toFixed(1)}%</span>
        </button>`).join("");
      tabsEl.querySelectorAll(".sw-tab").forEach((b) => {
        b.addEventListener("click", () => selectTask(parseInt(b.getAttribute("data-tidx"), 10) || 0));
      });
    }

    function renderStage(stageIdx) {
      curStageIdx = stageIdx;
      const zh = isZh();
      const t = orderedTasks[curTaskIdx];
      const trace = WORKBENCH_TRACES[t.id] || WORKBENCH_TRACES.canned_food;
      const st = trace.stages[stageIdx] || trace.stages[0];

      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt("sw-prompt", zh ? trace.promptZh : trace.promptEn);
      setTxt("sw-demo-tag", zh ? "实时交互演示" : "Interface demo");
      setTxt("sw-cam-label", zh ? "Bench2Dex 仿真 / 第三人称视角" : "Bench2Dex simulation / Third-person camera");
      setTxt("sw-headline", zh ? st.zh : st.en);
      setTxt("sw-sum-k", zh ? "动作摘要" : "Action summary");
      setTxt("sw-summary", zh ? st.sumZh : st.sumEn);
      setTxt("sw-code-title", zh ? ">_ 角色执行指令" : ">_ Role command");
      setTxt("sw-arm-label", zh ? st.armZh : st.armEn);
      setTxt("sw-prim-label", zh ? st.primZh : st.primEn);

      const codeBody = document.getElementById("sw-code-body");
      if (codeBody) {
        codeBody.innerHTML = st.code.map((line, i) =>
          `<div class="sw-code-line${i === st.hl ? " hl" : ""}">${line.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</div>`
        ).join("");
      }
    }

    function updateProgress() {
      const dur = video.duration || 0;
      const cur = video.currentTime || 0;
      const frac = dur > 0 ? Math.min(1, Math.max(0, cur / dur)) : 0;
      if (scrubFill) scrubFill.style.width = `${(frac * 100).toFixed(2)}%`;
      if (timeEl) timeEl.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
      if (frameEl) {
        const totalF = Math.max(1, Math.round(dur * 30));
        const curF = Math.min(totalF, Math.round(cur * 30));
        frameEl.textContent = `Frame ${curF} / ${totalF}`;
      }
      if (playBtn) playBtn.textContent = video.paused ? "▶" : "❚❚";
      if (stageEl) stageEl.classList.toggle("is-paused", video.paused);

      segBtns.forEach((btn, i) => {
        const fill = btn.querySelector("i");
        if (!fill) return;
        const segStart = i * 0.25;
        const segFrac = Math.min(1, Math.max(0, (frac - segStart) / 0.25));
        fill.style.width = `${(segFrac * 100).toFixed(1)}%`;
      });

      const nextStage = Math.min(3, Math.floor(frac * 4));
      if (nextStage !== curStageIdx) renderStage(nextStage);
    }

    function selectTask(idx) {
      curTaskIdx = idx;
      curStageIdx = 0;
      const zh = isZh();
      const t = orderedTasks[curTaskIdx];

      tabsEl.querySelectorAll(".sw-tab").forEach((b, i) => b.setAttribute("aria-selected", String(i === curTaskIdx)));

      const badgeShift = document.getElementById("sw-badge-shift");
      const badgeSr = document.getElementById("sw-badge-sr");
      if (badgeShift) badgeShift.textContent = t.isFullShift ? (zh ? "FULL 双重偏移" : "FULL SHIFT") : (zh ? `${t.rounds} 轮对话` : `${t.rounds} ROUNDS`);
      if (badgeSr) badgeSr.textContent = `${t.sr.toFixed(1)}% SR ✓`;

      const kpiSr = document.getElementById("sw-kpi-sr");
      const kpiVs = document.getElementById("sw-kpi-vs");
      const kpiRc = document.getElementById("sw-kpi-rc");
      if (kpiSr) kpiSr.textContent = `${t.sr.toFixed(1)}% SR`;
      if (kpiVs) kpiVs.textContent = `vs. ${t.pyrua.toFixed(1)}% PyRUA-Dex†`;
      if (kpiRc) kpiRc.textContent = zh ? `${t.rounds} 轮 · ${t.calls} 次调用` : `${t.rounds} rounds · ${t.calls} calls`;

      video.src = t.video;
      video.poster = t.poster;
      video.playbackRate = curSpeed;
      video.currentTime = 0;
      video.play().catch(() => {});
      renderStage(0);
      updateProgress();
    }

    function applySpeed(spd) {
      curSpeed = spd;
      speedBtns.forEach((b) => b.setAttribute("aria-pressed", String(parseFloat(b.getAttribute("data-spd")) === curSpeed)));
      video.playbackRate = curSpeed;
    }

    function togglePlay() {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
      if (playBtn) playBtn.textContent = video.paused ? "▶" : "❚❚";
    }

    if (stageEl) {
      stageEl.addEventListener("click", (e) => {
        if (e.target.closest(".sw-seg")) return;
        togglePlay();
      });
    }
    if (playBtn) playBtn.addEventListener("click", togglePlay);
    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        const target = document.getElementById("sw-shell") || stageEl || video;
        if (document.fullscreenElement) {
          if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        } else if (target && target.requestFullscreen) {
          target.requestFullscreen().catch(() => {});
        }
      });
    }
    if (scrubEl) {
      scrubEl.addEventListener("click", (e) => {
        const dur = video.duration || 0;
        if (!dur) return;
        const rect = scrubEl.getBoundingClientRect();
        const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        video.currentTime = frac * dur;
        updateProgress();
      });
    }
    segBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const seg = parseInt(btn.getAttribute("data-seg"), 10) || 0;
        const dur = video.duration || 0;
        if (dur > 0) video.currentTime = seg * 0.25 * dur + 0.05;
        renderStage(seg);
        updateProgress();
      });
    });

    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("loadedmetadata", updateProgress);
    video.addEventListener("play", updateProgress);
    video.addEventListener("pause", updateProgress);

    // Pause when scrolled far offscreen, auto-play when scrolled into view
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { video.playbackRate = curSpeed; video.play().catch(() => {}); }
          else { video.pause(); }
        });
      }, { threshold: 0.2 });
      io.observe(stageEl || video);
    }

    speedBtns.forEach((btn) => btn.addEventListener("click", () => applySpeed(parseFloat(btn.getAttribute("data-spd")) || 1.0)));

    renderTabs();
    selectTask(0);
    if (window.DUAEVO_I18N) {
      window.DUAEVO_I18N.onChange(() => {
        renderTabs();
        renderStage(curStageIdx);
        const zh = isZh();
        const t = orderedTasks[curTaskIdx];
        const kpiRc = document.getElementById("sw-kpi-rc");
        if (kpiRc && t) kpiRc.textContent = zh ? `${t.rounds} 轮 · ${t.calls} 次调用` : `${t.rounds} rounds · ${t.calls} calls`;
      });
    }
  }

  /* ========================================================================
     5. DYNAMIC SCROLL-TRIGGERED VERTICAL BAR CHARTS (#vchart-wrap) + TABLES
     ======================================================================== */
  const GRADS = {
    teal:  "linear-gradient(180deg, #8B5CF6 0%, #7C3AED 100%)",
    teal2: "linear-gradient(180deg, #A78BFA 0%, #8B5CF6 100%)",
    cyan:  "linear-gradient(180deg, #818CF8 0%, #4F46E5 100%)",
    amber: "linear-gradient(180deg, #FB923C 0%, #EA580C 100%)",
    red:   "linear-gradient(180deg, #F87171 0%, #DC2626 100%)",
    slate: "linear-gradient(180deg, #CBD5E1 0%, #94A3B8 100%)"
  };

  function setupBenchmarkHub() {
    const btns = Array.from(document.querySelectorAll("[data-bview]"));
    const noteEl = document.getElementById("bench-note");
    const legendEl = document.getElementById("bench-legend");
    const wrapEl = document.getElementById("vchart-wrap");
    if (!btns.length || !wrapEl) return;

    let curView = "tasks";
    let chartInView = false;
    let animRaf = 0;

    function buildViewData(view) {
      const zh = isZh();
      if (view === "tasks") {
        return {
          kind: "grouped",
          mode: "tasks",
          colsCss: "repeat(8, minmax(0, 1fr)) minmax(0, 1.18fr)",
          suffix: "",
          note: zh
            ? "每任务 200 次试验（4 种偏移各 50 次）· 8 项任务平均：74.69%（纵轴为成功率 %）"
            : "200 trials/task (50 per shift) · Unweighted 8-task mean: 74.69% (Y-axis: SR %)",
          legend: [
            { col: "#7C3AED", label: "DUA-Evo (Ours)" },
            { col: "#4F46E5", label: "PyRUA-Dex†" },
            { col: "#94A3B8", label: "TouchWAM" }
          ],
          groups: [
            ...SIM_TASKS.map((t) => {
              const diff = t.sr - t.pyrua;
              return {
                title: zh ? t.nameZh : t.name,
                shortLabel: zh ? t.shortZh : t.shortEn,
                deltaLabel: `${diff >= 0 ? "+" : ""}${diff.toFixed(1)} pp`,
                neg: diff < 0,
                bars: [
                  { label: "DUA-Evo", val: t.sr, dec: 1, col: "#7C3AED", grad: GRADS.teal, ours: true, note: `${diff >= 0 ? "+" : ""}${diff.toFixed(1)} pp vs. PyRUA-Dex†` },
                  { label: "PyRUA-Dex†", val: t.pyrua, dec: 1, col: "#4F46E5", grad: GRADS.cyan, note: zh ? "开发阶段使用仿真阶段真值" : "Uses simulator stage-level GT" },
                  { label: "TouchWAM", val: t.touch, dec: 1, col: "#94A3B8", grad: GRADS.slate, note: zh ? "最强纯学习策略基线" : "Best learning-based policy" }
                ]
              };
            }),
            {
              title: zh ? "8 项任务平均成功率 (Mean SR)" : "8-Task Unweighted Mean SR",
              shortLabel: zh ? "8 项均值" : "8-Task Mean",
              deltaLabel: "+11.75 pp",
              isMean: true,
              bars: [
                { label: "DUA-Evo", val: 74.69, dec: 2, col: "#7C3AED", grad: GRADS.teal, ours: true, note: "+11.75 pp vs. PyRUA-Dex† · +19.81 pp vs. TouchWAM" },
                { label: "PyRUA-Dex†", val: 62.94, dec: 2, col: "#4F46E5", grad: GRADS.cyan, note: "1,600 official Bench2Dex trials" },
                { label: "TouchWAM", val: 54.88, dec: 2, col: "#94A3B8", grad: GRADS.slate, note: "Best learned policy across 8 tasks" }
              ]
            }
          ]
        };
      }

      if (view === "shifts") {
        const shifts = [
          { title: zh ? "None · 标准设定" : "None · Standard", shortLabel: zh ? "None · 标准" : "None (Standard)", ours: 75.5, pyrua: 67.3, touch: 58.3, medex: 56.8 },
          { title: zh ? "Equi. · 空间分布偏移" : "Equi. · Spatial Shift", shortLabel: zh ? "Equi. · 空间偏移" : "Equi. (Spatial)", ours: 74.5, pyrua: 64.0, touch: 45.8, medex: 40.3 },
          { title: zh ? "Inv. · 视觉外观偏移" : "Inv. · Visual Shift", shortLabel: zh ? "Inv. · 视觉偏移" : "Inv. (Visual)", ours: 76.3, pyrua: 58.8, touch: 56.5, medex: 45.3 },
          { title: zh ? "Full · 空间 + 视觉双重偏移" : "Full · Spatial + Visual", shortLabel: zh ? "Full · 双重偏移" : "Full (Both)", ours: 72.5, pyrua: 61.8, touch: 59.0, medex: 43.3, isMean: true }
        ];
        return {
          kind: "grouped",
          mode: "shifts",
          colsCss: "repeat(4, minmax(0, 1fr))",
          suffix: "%",
          note: zh
            ? "横跨全部 8 项任务的均值 · 从 None (75.5%) 到 Full (72.5%) 仅下降 3.0 pp"
            : "8-task mean across distribution shifts · Only −3.0 pp drop from None (75.5%) to Full (72.5%)",
          legend: [
            { col: "#7C3AED", label: "DUA-Evo (Ours)" },
            { col: "#4F46E5", label: "PyRUA-Dex†" },
            { col: "#EA580C", label: "TouchWAM-preview" },
            { col: "#94A3B8", label: "ME-Dex 1.5" }
          ],
          groups: shifts.map((s) => ({
            title: s.title,
            shortLabel: s.shortLabel,
            deltaLabel: `+${(s.ours - s.pyrua).toFixed(1)} pp`,
            isMean: !!s.isMean,
            bars: [
              { label: "DUA-Evo", val: s.ours, dec: 1, col: "#7C3AED", grad: GRADS.teal, ours: true, note: `+${(s.ours - s.pyrua).toFixed(1)} pp vs. PyRUA-Dex†` },
              { label: "PyRUA-Dex†", val: s.pyrua, dec: 1, col: "#4F46E5", grad: GRADS.cyan },
              { label: "TouchWAM", val: s.touch, dec: 1, col: "#EA580C", grad: GRADS.amber },
              { label: "ME-Dex 1.5", val: s.medex, dec: 1, col: "#94A3B8", grad: GRADS.slate }
            ]
          }))
        };
      }

      if (view === "ablation") {
        return {
          kind: "subcharts",
          note: zh
            ? "固定演化技能与 gpt-6-astra 的受控 Q2/Q3 消融对照（Canned Food & Baking Tray）"
            : "Controlled Q2 & Q3 ablations under frozen skills and uniform gpt-6-astra inference",
          legend: [
            { col: "#7C3AED", label: zh ? "DUA-Evo 完整版" : "DUA-Evo (Full)" },
            { col: "#4F46E5", label: zh ? "结构消融变体" : "Role / Evolution Ablations" },
            { col: "#EA580C", label: zh ? "校验机制消融" : "Pre-Lift Verification Ablations" }
          ],
          cards: [
            {
              title: zh ? "Q2 · 角色拆解消融（两任务均值）" : "Q2 · Role Decomposition (2-Task Mean)",
              deltaLabel: "+29.3 pp",
              bars: [
                { label: "DUA-Evo\n(Full)", flatLabel: "DUA-Evo (Full)", val: 78.8, col: "#7C3AED", grad: GRADS.teal, ours: true, note: "83.0% Canned · 74.5% Baking" },
                { label: "Planner\n+ Hand", flatLabel: "Planner + Hand", val: 49.5, col: "#4F46E5", grad: GRADS.cyan, note: "61.0% Canned · 38.0% Baking" },
                { label: "Single-\nAgent", flatLabel: "Single-Agent", val: 42.5, col: "#94A3B8", grad: GRADS.slate, note: "66.0% Canned · 19.0% Baking" }
              ]
            },
            {
              title: zh ? "Q2 · 提拉前校验机制（Canned Food）" : "Q2 · Pre-Lift Verification (Canned Food)",
              deltaLabel: "+31.0 pp",
              bars: [
                { label: "DUA-Evo\n(Gate)", flatLabel: "DUA-Evo (Gate)", val: 83.0, col: "#7C3AED", grad: GRADS.teal, ours: true, note: "220.6k tok · 1.74 s check · 85.4% fast path" },
                { label: "w/o\nPre-Lift", flatLabel: "w/o Pre-Lift", val: 52.0, col: "#EA580C", grad: GRADS.amber, note: "318.3k tok · 39.5 calls · 48% timeout" },
                { label: "Always-On\nVLM", flatLabel: "Always-On VLM", val: 36.0, col: "#DC2626", grad: GRADS.red, note: "495.4k tok · 15.88 s check · 0% fast path" }
              ]
            },
            {
              title: zh ? "Q3 · 技能演化全任务成功率 SR (%)" : "Q3 · Skill Evolution Full-Task SR (%)",
              deltaLabel: "0% → 83.0%",
              bars: [
                { label: "DUA-Evo\n@64", flatLabel: "DUA-Evo @64", val: 83.0, col: "#7C3AED", grad: GRADS.teal, ours: true, note: "92.7% LSCR · verified mastery freezing" },
                { label: "DUA-Evo\n@48", flatLabel: "DUA-Evo @48", val: 62.5, col: "#8B5CF6", grad: GRADS.teal2, ours: true, note: "90.6% LSCR · matched 48-rollout budget" },
                { label: "Pop-Evo\n@60", flatLabel: "Pop-Evo @60", val: 0.0, col: "#94A3B8", grad: GRADS.slate, note: "Single-Agent + Pop-Evo: 0.0% SR / 75.0% LSCR" }
              ]
            },
            {
              title: zh ? "Q3 · 技能演化阶段完成率 LSCR (%)" : "Q3 · Skill Evolution Stage Completion (LSCR %)",
              deltaLabel: "+17.7 pp",
              bars: [
                { label: "DUA-Evo\n@64", flatLabel: "DUA-Evo @64", val: 92.7, col: "#7C3AED", grad: GRADS.teal, ours: true, note: "83.0% full-task SR from single demo v0" },
                { label: "DUA-Evo\n@48", flatLabel: "DUA-Evo @48", val: 90.6, col: "#8B5CF6", grad: GRADS.teal2, ours: true, note: "62.5% full-task SR at matched 48 rollouts" },
                { label: "Pop-Evo\n@60", flatLabel: "Pop-Evo @60", val: 75.0, col: "#4F46E5", grad: GRADS.cyan, note: "Stalls at 0.0% full-task SR" },
                { label: "v0\nVideo-init", flatLabel: "v0 Video-init", val: 50.0, col: "#94A3B8", grad: GRADS.slate, note: "Initial cold-start before evolution" }
              ]
            }
          ]
        };
      }

      return {
        kind: "grouped",
        mode: "real",
        colsCss: "repeat(4, minmax(0, 1fr)) minmax(0, 1.12fr)",
        suffix: "%",
        note: zh
          ? "双 Sharpa Wave W01-SE 触觉灵巧手 · 共 100 次物理试验（每项 25 次，零仿真迁移）"
          : "100 physical trials across 4 tasks on dual Sharpa Wave W01-SE tactile hands (0 sim transfer)",
        legend: [
          { col: "#EA580C", label: zh ? "单任务实测" : "Per-Task" },
          { col: "#7C3AED", label: zh ? "四项总计 (79 / 100)" : "Overall (79 / 100)" }
        ],
        groups: [
          ...REAL_TASKS.map((t) => ({
            title: zh ? t.nameZh : t.name,
            shortLabel: zh ? t.shortZh : t.shortEn,
            deltaLabel: t.trials,
            deltaCls: "amber",
            bars: [
              { label: "DUA-Evo", val: t.sr, dec: 1, col: "#EA580C", grad: GRADS.amber, ours: true, note: `${t.trials} · ${zh ? "单视频真机独立演化" : "Fresh on-hardware skill evolution"}` }
            ]
          })),
          {
            title: zh ? "真机四项任务总计 (Overall)" : "Overall Physical Evaluation (4 Tasks)",
            shortLabel: zh ? "四项总计" : "Overall (4 Tasks)",
            deltaLabel: "79 / 100",
            isMean: true,
            bars: [
              { label: "DUA-Evo", val: 79.0, dec: 1, col: "#7C3AED", grad: GRADS.teal, ours: true, note: zh ? "跨位置、外观、杂物与新物体偏移" : "Across spatial, visual, clutter & novel-object shifts" }
            ]
          }
        ]
      };
    }

    function renderGroupedChart(data) {
      const ticks = [100, 75, 50, 25, 0];
      const yAxisHtml = ticks.map((t) => `<span style="bottom:${t}%">${t}%</span>`).join("");
      const gridHtml = ticks.map((t) => `<i${t === 0 ? ' class="base"' : ""} style="bottom:${t}%"></i>`).join("");

      const groupsHtml = data.groups.map((g, gi) => {
        const barsHtml = g.bars.map((b, bi) => {
          const dec = b.dec != null ? b.dec : 1;
          const pct = Math.max(0, Math.min(100, b.val));
          const delayMs = gi * 55 + bi * 32;
          return `
            <div class="vc-bar-slot${b.ours ? " ours" : ""}"
                 data-tv="${b.val.toFixed(dec)}%"
                 data-tl="${g.title} · ${b.label}"
                 data-tc="${b.col}"
                 data-tn="${b.note || ""}">
              <div class="vc-bar-fill" style="--h:${pct.toFixed(2)}%;--bg:${b.grad};--delay:${delayMs}ms">
                <span class="vc-val" data-target="${b.val}" data-dec="${dec}" data-suffix="${data.suffix}" data-delay="${delayMs}">${(0).toFixed(dec)}${data.suffix}</span>
              </div>
            </div>`;
        }).join("");

        const dCls = g.deltaCls ? ` ${g.deltaCls}` : (g.neg ? " neg" : "");
        return `
          <div class="vc-group${g.isMean ? " is-mean" : ""}">
            <div class="vc-bars">${barsHtml}</div>
            <div class="vc-xmeta">
              <span class="vc-xlabel">${g.shortLabel}</span>
              <span class="vc-delta${dCls}">${g.deltaLabel}</span>
            </div>
          </div>`;
      }).join("");

      return `
        <div class="vc-scroll">
          <div class="vc-stage vc-mode-${data.mode}">
            <div class="vc-yaxis" aria-hidden="true">${yAxisHtml}</div>
            <div class="vc-plot">
              <div class="vc-gridlines" aria-hidden="true">${gridHtml}</div>
              <div class="vc-groups" style="grid-template-columns:${data.colsCss}">${groupsHtml}</div>
            </div>
          </div>
        </div>`;
    }

    function renderSubCharts(data) {
      const ticks = [100, 50, 0];
      const yAxisHtml = ticks.map((t) => `<span style="bottom:${t}%">${t}%</span>`).join("");
      const gridHtml = ticks.map((t) => `<i${t === 0 ? ' class="base"' : ""} style="bottom:${t}%"></i>`).join("");

      return `<div class="vc-subgrid">${data.cards.map((card, ci) => {
        const groupsHtml = card.bars.map((b, bi) => {
          const pct = Math.max(0, Math.min(100, b.val));
          const delayMs = ci * 70 + bi * 55;
          const lblHtml = b.label.replace(/\n/g, "<br>");
          return `
            <div class="vc-group">
              <div class="vc-bars">
                <div class="vc-bar-slot${b.ours ? " ours" : ""}"
                     data-tv="${b.val.toFixed(1)}%"
                     data-tl="${card.title} · ${b.flatLabel}"
                     data-tc="${b.col}"
                     data-tn="${b.note || ""}">
                  <div class="vc-bar-fill" style="--h:${pct.toFixed(2)}%;--bg:${b.grad};--delay:${delayMs}ms">
                    <span class="vc-val" data-target="${b.val}" data-dec="1" data-suffix="%" data-delay="${delayMs}">0.0%</span>
                  </div>
                </div>
              </div>
              <div class="vc-xmeta">
                <span class="vc-xlabel">${lblHtml}</span>
              </div>
            </div>`;
        }).join("");

        return `
          <div class="vc-subcard">
            <div class="vc-subhead">
              <b>${card.title}</b>
              <span class="vc-delta">${card.deltaLabel}</span>
            </div>
            <div class="vc-stage vc-mode-sub">
              <div class="vc-yaxis" aria-hidden="true">${yAxisHtml}</div>
              <div class="vc-plot">
                <div class="vc-gridlines" aria-hidden="true">${gridHtml}</div>
                <div class="vc-groups" style="grid-template-columns:repeat(${card.bars.length}, minmax(0, 1fr))">${groupsHtml}</div>
              </div>
            </div>
          </div>`;
      }).join("")}</div>`;
    }

    function resetChart() {
      if (animRaf) { cancelAnimationFrame(animRaf); animRaf = 0; }
      wrapEl.classList.remove("in");
      wrapEl.querySelectorAll(".vc-val").forEach((el) => {
        const dec = parseInt(el.getAttribute("data-dec") || "1", 10);
        const suf = el.getAttribute("data-suffix") || "";
        el.textContent = (0).toFixed(dec) + suf;
      });
    }

    function playChart() {
      if (animRaf) { cancelAnimationFrame(animRaf); animRaf = 0; }
      const vals = Array.from(wrapEl.querySelectorAll(".vc-val")).map((el) => ({
        el,
        target: parseFloat(el.getAttribute("data-target") || "0"),
        dec: parseInt(el.getAttribute("data-dec") || "1", 10),
        suf: el.getAttribute("data-suffix") || "",
        delay: parseFloat(el.getAttribute("data-delay") || "0")
      }));

      if (reduceMotion) {
        wrapEl.classList.add("in");
        vals.forEach((v) => { v.el.textContent = v.target.toFixed(v.dec) + v.suf; });
        return;
      }

      wrapEl.classList.remove("in");
      vals.forEach((v) => { v.el.textContent = (0).toFixed(v.dec) + v.suf; });
      void wrapEl.offsetHeight;

      animRaf = requestAnimationFrame(() => {
        animRaf = requestAnimationFrame(() => {
          wrapEl.classList.add("in");
          const dur = 1020;
          const t0 = performance.now();
          const maxEnd = vals.reduce((m, v) => Math.max(m, v.delay + dur), dur);

          const tick = (now) => {
            const dt = now - t0;
            for (let i = 0; i < vals.length; i++) {
              const v = vals[i];
              const local = Math.max(0, Math.min(1, (dt - v.delay) / dur));
              const eased = 1 - Math.pow(1 - local, 3);
              v.el.textContent = (v.target * eased).toFixed(v.dec) + v.suf;
            }
            if (dt < maxEnd) {
              animRaf = requestAnimationFrame(tick);
            } else {
              vals.forEach((v) => { v.el.textContent = v.target.toFixed(v.dec) + v.suf; });
              animRaf = 0;
            }
          };
          animRaf = requestAnimationFrame(tick);
        });
      });
    }

    function renderView(view, forcePlay) {
      curView = view;
      const data = buildViewData(view);
      btns.forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-bview") === view)));
      if (noteEl) noteEl.textContent = data.note;
      if (legendEl) {
        legendEl.innerHTML = data.legend.map((item) => `
          <span class="bl-item"><i class="bl-sw" style="background:${item.col}"></i>${item.label}</span>`).join("");
      }

      if (animRaf) { cancelAnimationFrame(animRaf); animRaf = 0; }
      wrapEl.classList.remove("in");
      wrapEl.innerHTML = data.kind === "subcharts" ? renderSubCharts(data) : renderGroupedChart(data);
      bindTooltips(wrapEl);

      if (reduceMotion) {
        playChart();
        return;
      }
      if (forcePlay || chartInView) {
        playChart();
      }
    }

    btns.forEach((b) => b.addEventListener("click", () => renderView(b.getAttribute("data-bview"), true)));

    if (!reduceMotion && "IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        const en = es[0];
        if (en.isIntersecting && en.intersectionRatio >= 0.08) {
          if (!chartInView) {
            chartInView = true;
            playChart();
          }
        } else if (!en.isIntersecting) {
          chartInView = false;
          resetChart();
        }
      }, { threshold: [0, 0.08] }).observe(wrapEl);
    } else {
      chartInView = true;
    }

    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(() => renderView(curView, chartInView));
    renderView("tasks", false);
  }

  function renderTable(id, cols, rows) {
    const tbl = document.getElementById(id);
    if (!tbl) return;
    tbl.innerHTML =
      `<thead><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead>` +
      `<tbody>${rows.map((r) => {
        if (r.group) return `<tr class="grp"><td colspan="${cols.length}">${r.group}</td></tr>`;
        return `<tr${r.ours ? ' class="ours"' : ""}>${r.vals.map((v) => `<td>${v}</td>`).join("")}</tr>`;
      }).join("")}</tbody>`;
  }

  /* ========================================================================
     6. CLEAN 2x2 LIGHT-MODE REAL-WORLD VIDEO WALL (STRICT 16:9 fit-cover)
     ======================================================================== */
  function setupRealWorldWall() {
    const gallery = document.getElementById("rw-gallery");
    const speedBtns = Array.from(document.querySelectorAll("#rw-speed button"));
    if (!gallery) return;

    let curSpeed = 1.0;

    function applySpeed(spd) {
      curSpeed = spd;
      speedBtns.forEach((b) => b.setAttribute("aria-pressed", String(parseFloat(b.getAttribute("data-spd")) === curSpeed)));
      gallery.querySelectorAll("video").forEach((v) => { v.playbackRate = curSpeed; });
    }

    function renderGallery() {
      const zh = isZh();
      gallery.innerHTML = REAL_TASKS.map((t, idx) => `
        <div class="rw-card" data-id="${t.id}">
          <div class="vid-tile fit-cover">
            <video class="auto-vid" src="${t.video}" poster="${t.poster}" muted loop playsinline preload="metadata"></video>
            <div class="vt-top">
              <span class="vt-tag">0${idx + 1} · ${t.trials}</span>
              <span class="vt-tag ok">${t.sr.toFixed(1)}% SR</span>
            </div>
            <span class="vt-paused" hidden>${zh ? "已暂停 · 点击继续" : "PAUSED · CLICK TO PLAY"}</span>
          </div>
          <div class="scard-head">
            <b>${zh ? t.nameZh : t.name}</b>
            <span class="scard-meta">${t.trials} · ${t.sr.toFixed(1)}%</span>
          </div>
          <p class="scard-cap">${zh ? t.descZh : t.descEn}</p>
        </div>`).join("");

      gallery.querySelectorAll(".vid-tile").forEach((tile) => {
        const v = tile.querySelector("video");
        const badge = tile.querySelector(".vt-paused");
        v.playbackRate = curSpeed;
        tile.addEventListener("click", () => {
          if (v.paused) { v.play().catch(() => {}); if (badge) badge.hidden = true; }
          else { v.pause(); if (badge) badge.hidden = false; }
        });
      });
      observeAutoVideos(gallery);
    }

    speedBtns.forEach((btn) => btn.addEventListener("click", () => applySpeed(parseFloat(btn.getAttribute("data-spd")) || 1.0)));
    renderGallery();
    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(renderGallery);
  }

  /* ========================================================================
     7. SMART VIEWPORT AUTO-PLAY OBSERVER & BIBTEX COPY
     ======================================================================== */
  let vidIO = null;
  function observeAutoVideos(root) {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    if (!vidIO) {
      vidIO = new IntersectionObserver((es) => {
        es.forEach((en) => {
          const v = en.target;
          if (en.isIntersecting && !v.closest("[hidden]")) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      }, { threshold: 0.2 });
    }
    (root || document).querySelectorAll("video.auto-vid").forEach((v) => vidIO.observe(v));
  }

  function setupCopyBib() {
    const btn = document.getElementById("copy-bib");
    const pre = document.getElementById("bib-code");
    if (!btn || !pre) return;
    btn.addEventListener("click", async () => {
      const txt = pre.textContent.trim();
      try { await navigator.clipboard.writeText(txt); }
      catch (_) {
        const ta = document.createElement("textarea");
        ta.value = txt; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); document.body.removeChild(ta);
      }
      const prev = btn.textContent;
      btn.textContent = isZh() ? "已复制 ✓" : "Copied ✓";
      setTimeout(() => { btn.textContent = prev; }, 1800);
    });
  }

  /* ========================================================================
     8. FLOATING RIGHT-EDGE CHAPTER TOC SIDEBAR
     ======================================================================== */
  function setupSideToc() {
    const toc = document.getElementById("side-toc");
    const pctEl = document.getElementById("toc-pct");
    const railFill = document.getElementById("toc-rail-fill");
    const titleEl = document.getElementById("toc-title");
    if (!toc) return;

    const links = Array.from(toc.querySelectorAll(".toc-link[href^='#']"));
    const secs = links.map((a) => ({
      id: a.getAttribute("href").slice(1),
      a,
      el: document.getElementById(a.getAttribute("href").slice(1))
    })).filter((s) => s.el);
    const DARK_IDS = new Set(["top"]);

    function syncLabels() {
      const zh = isZh();
      if (titleEl) titleEl.textContent = zh ? "目录" : "Contents";
      toc.querySelectorAll(".toc-txt[data-en]").forEach((sp) => {
        sp.textContent = zh ? sp.getAttribute("data-zh") : sp.getAttribute("data-en");
      });
    }

    let rafId = 0;
    function update() {
      rafId = 0;
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const frac = Math.min(1, Math.max(0, window.scrollY / maxS));
      if (railFill) railFill.style.transform = `scaleY(${frac.toFixed(4)})`;
      if (pctEl) pctEl.textContent = `${Math.round(frac * 100)}%`;

      let activeIdx = 0;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 28) {
        activeIdx = secs.length - 1;
      } else {
        const focalY = window.innerHeight * 0.36;
        for (let i = 0; i < secs.length; i++) {
          if (secs[i].el.getBoundingClientRect().top <= focalY) activeIdx = i;
        }
      }
      secs.forEach((s, i) => {
        if (i === activeIdx) s.a.setAttribute("aria-current", "true");
        else s.a.removeAttribute("aria-current");
      });

      const midY = window.innerHeight * 0.5;
      const onDark = secs.some((s) => {
        if (!DARK_IDS.has(s.id)) return false;
        const r = s.el.getBoundingClientRect();
        return r.top <= midY && r.bottom >= midY;
      });
      toc.classList.toggle("on-dark", onDark);
    }

    const sched = () => { if (!rafId) rafId = requestAnimationFrame(update); };
    window.addEventListener("scroll", sched, { passive: true });
    window.addEventListener("resize", sched, { passive: true });
    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(syncLabels);
    syncLabels();
    update();
  }

  /* ========================================================================
     9. INTERACTIVE FLOWING-LINE SELF-EVOLUTION CURVE (#evo-curve-card)
     ======================================================================== */
  function monotonePath(pts) {
    const n = pts.length;
    if (n < 2) return "";
    const dx = [], dy = [], m = [];
    for (let i = 0; i < n - 1; i++) {
      dx.push(pts[i + 1][0] - pts[i][0]);
      dy.push(pts[i + 1][1] - pts[i][1]);
      m.push(dy[i] / (dx[i] || 1));
    }
    const c1 = [m[0]];
    for (let i = 1; i < n - 1; i++) {
      if (m[i - 1] * m[i] <= 0) c1.push(0);
      else c1.push((m[i - 1] + m[i]) / 2);
    }
    c1.push(m[n - 2]);
    for (let i = 0; i < n - 1; i++) {
      if (Math.abs(m[i]) < 1e-6) {
        c1[i] = 0; c1[i + 1] = 0;
      } else {
        const a = c1[i] / m[i], b = c1[i + 1] / m[i];
        const s = a * a + b * b;
        if (s > 9) {
          const tau = 3 / Math.sqrt(s);
          c1[i] = tau * a * m[i];
          c1[i + 1] = tau * b * m[i];
        }
      }
    }
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {
      const h = dx[i] / 3;
      const x1 = pts[i][0] + h, y1 = pts[i][1] + c1[i] * h;
      const x2 = pts[i + 1][0] - h, y2 = pts[i + 1][1] - c1[i + 1] * h;
      d += ` C ${x1.toFixed(1)} ${y1.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}, ${pts[i + 1][0].toFixed(1)} ${pts[i + 1][1].toFixed(1)}`;
    }
    return d;
  }

  function setupEvolutionCurve() {
    const card = document.getElementById("evo-curve-card");
    const svg = document.getElementById("evo-svg");
    const legendEl = document.getElementById("evo-legend");
    const tabBtns = Array.from(document.querySelectorAll("[data-evmode]"));
    const replayBtn = document.getElementById("evo-replay");
    if (!card || !svg) return;

    const DUA_PTS = [
      { r: 0,  sr: 0.0,  lscr: 50.0, tagEn: "v0 · Single-demo cold start", tagZh: "v0 · 单视频冷启动" },
      { r: 16, sr: 0.0,  lscr: 46.9, tagEn: "Stage 1–2 tactile alignment", tagZh: "早期阶段触觉校准" },
      { r: 32, sr: 0.0,  lscr: 71.9, tagEn: "Stage 3 mastery unlocked (+25 pp LSCR)", tagZh: "前三物体稳定突破 (+25 pp LSCR)" },
      { r: 40, sr: 25.0, lscr: 65.6, tagEn: "First complete 4-object success (25.0% SR)", tagZh: "首次实现四物体全任务成功 (25.0% SR)" },
      { r: 48, sr: 62.5, lscr: 90.6, tagEn: "Matched-budget leap (62.5% SR / 90.6% LSCR)", tagZh: "等预算跃升 (62.5% SR / 90.6% LSCR)" },
      { r: 56, sr: 62.5, lscr: 87.5, tagEn: "Mastery freezing prevents regression", tagZh: "熟练度冻结防止退化" },
      { r: 64, sr: 87.5, lscr: 96.9, tagEn: "Final dev ckpt (87.5% SR) → 83.0% held-out (n=200)", tagZh: "最终演化版本 (87.5% SR) → 独立泛化 83.0% (n=200)" }
    ];
    const POP_PTS = [
      { r: 0,  sr: 0.0, lscr: 50.0 },
      { r: 12, sr: 0.0, lscr: 37.5 },
      { r: 24, sr: 0.0, lscr: 37.5 },
      { r: 36, sr: 0.0, lscr: 43.75 },
      { r: 48, sr: 0.0, lscr: 75.0 },
      { r: 60, sr: 0.0, lscr: 75.0 }
    ];
    const SER_PTS = [
      { r: 0,  sr: 0.0, lscr: 50.0 },
      { r: 4,  sr: 0.0, lscr: 43.75 },
      { r: 8,  sr: 0.0, lscr: 56.25 },
      { r: 12, sr: 0.0, lscr: 50.0 },
      { r: 16, sr: 0.0, lscr: 37.5 },
      { r: 20, sr: 0.0, lscr: 68.75 },
      { r: 24, sr: 0.0, lscr: 68.75 },
      { r: 28, sr: 0.0, lscr: 56.25 },
      { r: 32, sr: 0.0, lscr: 62.5 },
      { r: 36, sr: 0.0, lscr: 56.25 },
      { r: 40, sr: 0.0, lscr: 43.75 }
    ];

    let curMode = "sr";
    let inView = false;
    let rafId = 0;

    function triggerFlow() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (reduceMotion) { card.classList.add("in"); return; }
      card.classList.remove("in");
      void card.offsetWidth;
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(() => {
          card.classList.add("in");
          rafId = 0;
        });
      });
    }

    function render(mode, forcePlay) {
      curMode = mode;
      const zh = isZh();
      tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-evmode") === mode)));

      if (legendEl) {
        if (mode === "sr") {
          legendEl.innerHTML = `
            <span><i class="evo-leg-ln" style="background:#7C3AED"></i>DUA-Evo SR</span>
            <span><i class="evo-leg-ln" style="background:#4F46E5"></i>DUA-Evo LSCR</span>
            <span><i class="evo-leg-ln" style="background:#EA580C"></i>Pop-Evo SR</span>
            <span><i class="evo-leg-ln dotted" style="--lc:#7C3AED"></i>${zh ? "独立测试 (83.0%)" : "Held-Out (83.0%)"}</span>`;
        } else {
          legendEl.innerHTML = `
            <span><i class="evo-leg-ln" style="background:#7C3AED"></i>DUA-Evo LSCR</span>
            <span><i class="evo-leg-ln" style="background:#EA580C"></i>Pop-Evo LSCR</span>
            <span><i class="evo-leg-ln" style="background:#94A3B8"></i>Serial LSCR</span>
            <span><i class="evo-leg-ln dotted" style="--lc:#7C3AED"></i>${zh ? "独立测试 (92.7%)" : "Held-Out (92.7%)"}</span>`;
        }
      }

      const x0 = 56, x1 = 842, y0 = 26, y1 = 232;
      const px = (r) => x0 + 18 + (r / 64) * (x1 - x0 - 44);
      const py = (v) => y1 - (v / 100) * (y1 - y0);

      let html = `
        <defs>
          <linearGradient id="ev-teal-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#7C3AED" stop-opacity="0.01"/>
          </linearGradient>
        </defs>`;

      // Y gridlines & ticks
      [0, 25, 50, 75, 100].forEach((yv) => {
        const y = py(yv);
        html += `<line x1="${x0}" y1="${y.toFixed(1)}" x2="${x1}" y2="${y.toFixed(1)}" stroke="${yv === 0 ? "#94A3B8" : "#E2E8F0"}" stroke-width="${yv === 0 ? "1.3" : "1"}" ${yv > 0 ? 'stroke-dasharray="4 4"' : ""}/>`;
        html += `<text x="${x0 - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11.5" fill="#64748B" font-family="JetBrains Mono, monospace">${yv}%</text>`;
      });

      // X ticks & axis caption
      [0, 16, 32, 48, 64].forEach((rv) => {
        const x = px(rv);
        html += `<text x="${x.toFixed(1)}" y="${y1 + 21}" text-anchor="middle" font-size="11.5" font-weight="${rv === 64 ? "700" : "500"}" fill="${rv === 64 ? "#5B21B6" : "#64748B"}" font-family="JetBrains Mono, monospace">${rv === 0 ? "v0 (0)" : `@${rv}`}</text>`;
      });
      html += `<text x="${((x0 + x1) / 2).toFixed(1)}" y="${y1 + 42}" text-anchor="middle" font-size="12" fill="#64748B" font-family="Inter, sans-serif">${zh ? "累计开发轨迹数（Cumulative Development Rollouts）" : "Cumulative Development Rollouts"}</text>`;

      // Held-out test reference line
      const refVal = mode === "sr" ? 83.0 : 92.7;
      const refY = py(refVal);
      html += `<line x1="${x0}" y1="${refY.toFixed(1)}" x2="${x1}" y2="${refY.toFixed(1)}" stroke="#7C3AED" stroke-opacity="0.52" stroke-width="1.35" stroke-dasharray="3 4"/>`;
      html += `<text class="ev-lbl" x="${x0 + 10}" y="${(refY - 6).toFixed(1)}" font-size="11" font-weight="600" fill="#5B21B6" font-family="JetBrains Mono, monospace">${zh ? `独立测试 (n=200): ${refVal.toFixed(1)}%` : `Held-out test (n=200): ${refVal.toFixed(1)}%`}</text>`;

      // Vertical hover crosshair
      html += `<line id="ev-xh" x1="${px(0)}" y1="${y0}" x2="${px(0)}" y2="${y1}" stroke="#0F172A" stroke-width="1" stroke-dasharray="3 3" opacity="0"/>`;

      if (mode === "sr") {
        const duaSrCoords = DUA_PTS.map((d) => [px(d.r), py(d.sr)]);
        const duaLscrCoords = DUA_PTS.map((d) => [px(d.r), py(d.lscr)]);
        const popCoords = POP_PTS.map((d) => [px(d.r), py(d.sr)]);

        const dSr = monotonePath(duaSrCoords);
        const dLscr = monotonePath(duaLscrCoords);
        const dPop = monotonePath(popCoords);
        const dArea = `${dSr} L ${px(64).toFixed(1)} ${y1.toFixed(1)} L ${px(0).toFixed(1)} ${y1.toFixed(1)} Z`;

        html += `<path class="ev-area" d="${dArea}" fill="url(#ev-teal-grad)"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:120ms" d="${dPop}" fill="none" stroke="#EA580C" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:80ms" d="${dLscr}" fill="none" stroke="#4F46E5" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:0ms" d="${dSr}" fill="none" stroke="#7C3AED" stroke-width="3.5" stroke-linecap="round"/>`;
        html += `<path class="ev-flow" pathLength="1000" d="${dSr}" fill="none" stroke="#EDE9FE" stroke-width="2.2" stroke-linecap="round"/>`;

        // Pop-Evo end label
        html += `<circle class="ev-dot" style="--dot-d:820ms" cx="${px(60).toFixed(1)}" cy="${py(0).toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="#EA580C" stroke-width="2"/>`;
        html += `<text class="ev-lbl" x="${px(60).toFixed(1)}" y="${(py(0) - 11).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#C2410C" font-family="JetBrains Mono, monospace">0.0% (Pop-Evo)</text>`;

        // DUA-Evo checkpoints
        DUA_PTS.forEach((d, idx) => {
          const cx = px(d.r), ysr = py(d.sr), ylscr = py(d.lscr);
          const dotDelay = 200 + idx * 140;
          html += `<circle class="ev-dot" style="--dot-d:${dotDelay + 80}ms" cx="${cx.toFixed(1)}" cy="${ylscr.toFixed(1)}" r="4" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2"/>`;
          if (d.r === 64) {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${ysr.toFixed(1)}" r="11" fill="#EDE9FE" fill-opacity="0.7" stroke="#7C3AED" stroke-width="1.4"/>`;
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${ysr.toFixed(1)}" r="5.5" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.8"/>`;
            html += `<text class="ev-lbl" x="${(cx - 2).toFixed(1)}" y="${(ysr + 22).toFixed(1)}" text-anchor="end" font-size="12.5" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">87.5% SR</text>`;
            html += `<text class="ev-lbl" x="${(cx - 2).toFixed(1)}" y="${(ylscr - 11).toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="700" fill="#3730A3" font-family="JetBrains Mono, monospace">96.9% LSCR</text>`;
          } else {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${ysr.toFixed(1)}" r="4.8" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.6"/>`;
            if (d.r === 40 || d.r === 48) {
              html += `<text class="ev-lbl" x="${(cx - 8).toFixed(1)}" y="${(ysr - 10).toFixed(1)}" text-anchor="end" font-size="11" font-weight="600" fill="#5B21B6" font-family="JetBrains Mono, monospace">${d.sr.toFixed(1)}%</text>`;
            }
          }
          const note = zh ? d.tagZh : d.tagEn;
          html += `<rect class="ev-hit" data-r="${d.r}" data-x="${cx.toFixed(1)}" data-tv="SR ${d.sr.toFixed(1)}% · LSCR ${d.lscr.toFixed(1)}%" data-tl="DUA-Evo · ${d.r === 0 ? "v0 (0 rollouts)" : `@${d.r} rollouts`}" data-tc="#7C3AED" data-tn="${note}" x="${(cx - 38).toFixed(1)}" y="${y0}" width="76" height="${y1 - y0}" fill="transparent" style="cursor:crosshair"/>`;
        });
      } else {
        const duaCoords = DUA_PTS.map((d) => [px(d.r), py(d.lscr)]);
        const popCoords = POP_PTS.map((d) => [px(d.r), py(d.lscr)]);
        const serCoords = SER_PTS.map((d) => [px(d.r), py(d.lscr)]);

        const dDua = monotonePath(duaCoords);
        const dPop = monotonePath(popCoords);
        const dSer = monotonePath(serCoords);
        const dArea = `${dDua} L ${px(64).toFixed(1)} ${y1.toFixed(1)} L ${px(0).toFixed(1)} ${y1.toFixed(1)} Z`;

        html += `<path class="ev-area" d="${dArea}" fill="url(#ev-teal-grad)"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:160ms" d="${dSer}" fill="none" stroke="#94A3B8" stroke-width="2.0" stroke-linecap="round"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:90ms" d="${dPop}" fill="none" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:0ms" d="${dDua}" fill="none" stroke="#7C3AED" stroke-width="3.5" stroke-linecap="round"/>`;
        html += `<path class="ev-flow" pathLength="1000" d="${dDua}" fill="none" stroke="#EDE9FE" stroke-width="2.2" stroke-linecap="round"/>`;

        POP_PTS.forEach((d, idx) => {
          const cx = px(d.r), cy = py(d.lscr);
          html += `<circle class="ev-dot" style="--dot-d:${260 + idx * 110}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.2" fill="#FFFFFF" stroke="#EA580C" stroke-width="2"/>`;
        });
        html += `<text class="ev-lbl" x="${px(60).toFixed(1)}" y="${(py(75.0) + 18).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#C2410C" font-family="JetBrains Mono, monospace">75.0% (0% SR)</text>`;
        html += `<text class="ev-lbl" x="${px(40).toFixed(1)}" y="${(py(43.75) + 18).toFixed(1)}" text-anchor="middle" font-size="11" fill="#64748B" font-family="JetBrains Mono, monospace">43.8% Serial</text>`;

        DUA_PTS.forEach((d, idx) => {
          const cx = px(d.r), cy = py(d.lscr);
          const dotDelay = 200 + idx * 140;
          if (d.r === 64) {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="11" fill="#EDE9FE" fill-opacity="0.7" stroke="#7C3AED" stroke-width="1.4"/>`;
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.5" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.8"/>`;
            html += `<text class="ev-lbl" x="${(cx - 2).toFixed(1)}" y="${(cy - 14).toFixed(1)}" text-anchor="end" font-size="12.5" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">96.9% LSCR</text>`;
          } else {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.8" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.6"/>`;
          }
          const note = zh ? d.tagZh : d.tagEn;
          html += `<rect class="ev-hit" data-r="${d.r}" data-x="${cx.toFixed(1)}" data-tv="LSCR ${d.lscr.toFixed(1)}% · SR ${d.sr.toFixed(1)}%" data-tl="DUA-Evo · ${d.r === 0 ? "v0 (0 rollouts)" : `@${d.r} rollouts`}" data-tc="#7C3AED" data-tn="${note}" x="${(cx - 38).toFixed(1)}" y="${y0}" width="76" height="${y1 - y0}" fill="transparent" style="cursor:crosshair"/>`;
        });
      }

      svg.innerHTML = html;
      const xh = svg.querySelector("#ev-xh");
      svg.querySelectorAll(".ev-hit").forEach((el) => {
        el.addEventListener("pointerenter", (e) => {
          if (xh) {
            const x = el.getAttribute("data-x");
            xh.setAttribute("x1", x);
            xh.setAttribute("x2", x);
            xh.setAttribute("opacity", "0.42");
          }
          if (e.pointerType !== "touch") showTip(el, e.clientX, e.clientY);
        });
        el.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") placeTip(e.clientX, e.clientY); });
        el.addEventListener("pointerleave", () => {
          if (xh) xh.setAttribute("opacity", "0");
          hideTip();
        });
        el.addEventListener("click", (e) => { if (e.pointerType === "touch") showTip(el, e.clientX, e.clientY); });
      });

      if (reduceMotion || forcePlay || inView) triggerFlow();
    }

    tabBtns.forEach((b) => b.addEventListener("click", () => render(b.getAttribute("data-evmode"), true)));
    if (replayBtn) replayBtn.addEventListener("click", () => triggerFlow());

    if (!reduceMotion && "IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        const en = es[0];
        if (en.isIntersecting && en.intersectionRatio >= 0.14) {
          if (!inView) {
            inView = true;
            triggerFlow();
          }
        } else if (!en.isIntersecting) {
          inView = false;
          card.classList.remove("in");
        }
      }, { threshold: [0, 0.14] }).observe(card);
    } else {
      inView = true;
    }

    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(() => render(curMode, inView));
    render("sr", false);
  }

  /* ========================================================================
     10. INTERACTIVE 4-PHASE DUAL-LANE SCHEMATIC (#dua-schematic)
     ======================================================================== */
  function setupSkillFlow() {
    const root = document.getElementById("dua-schematic");
    if (!root) return;

    const pBtns = Array.from(root.querySelectorAll("[data-dsp]"));
    const pauseBtn = document.getElementById("ds-pause");
    const statusEl = document.getElementById("ds-status");
    const laneOn = document.getElementById("ds-lane-on");
    const laneOff = document.getElementById("ds-lane-off");
    const onPill = document.getElementById("ds-on-pill");
    const offPill = document.getElementById("ds-off-pill");
    const onScene = document.getElementById("ds-on-scene");
    const onCap = document.getElementById("ds-on-cap");
    const onQuote = document.getElementById("ds-on-quote");
    const onTools = document.getElementById("ds-on-tools");
    const onTerm = document.getElementById("ds-on-term");
    const onRec = document.getElementById("ds-on-rec");
    const offScene = document.getElementById("ds-off-scene");
    const offCap = document.getElementById("ds-off-cap");
    const offQuote = document.getElementById("ds-off-quote");
    const offTools = document.getElementById("ds-off-tools");
    const offTerm = document.getElementById("ds-off-term");
    const offRec = document.getElementById("ds-off-rec");
    const handoffEl = document.getElementById("ds-handoff-txt");
    const mkP = document.getElementById("ds-mk-p");
    const mkT = document.getElementById("ds-mk-t");
    const mkF = document.getElementById("ds-mk-f");
    const mkPV = document.getElementById("ds-mk-p-v");
    const mkTV = document.getElementById("ds-mk-t-v");
    const mkFV = document.getElementById("ds-mk-f-v");

    const SCENE_SLIP = `
      <div class="ds-photo">
        <video src="assets/videos/sim_canned_food.mp4?v=20261229f" poster="assets/videos/posters/sim_canned_food.jpg?v=20261229f" autoplay loop muted playsinline preload="auto"></video>
        <span class="ds-scan warn"></span>
        <span class="ds-ph-hud warn"><i class="ds-ph-dot"></i>T: 0.1N ✗ · 4F: 3.4N</span>
      </div>`;

    const SCENE_LIFT = `
      <div class="ds-photo lifted">
        <video src="assets/videos/sim_canned_food.mp4?v=20261229f" poster="assets/videos/posters/sim_canned_food.jpg?v=20261229f" autoplay loop muted playsinline preload="auto"></video>
        <span class="ds-scan ok"></span>
        <span class="ds-ph-hud ok"><i class="ds-ph-dot"></i>1+4 LOCKED ✓ · LIFT ↑</span>
      </div>`;

    const SCENE_CRITIC = `
      <svg viewBox="0 0 200 94" aria-hidden="true">
        <rect x="10" y="12" width="76" height="70" rx="8" fill="#0F172A" stroke="#1E293B" stroke-width="1"/>
        <text x="18" y="25" font-size="7.5" font-weight="600" fill="#94A3B8" font-family="JetBrains Mono, monospace">RGB + TOUCH</text>
        <path d="M 18 44 Q 30 34, 42 40 T 66 36 L 78 38" fill="none" stroke="#A78BFA" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M 18 62 L 46 62 L 54 66 L 78 66" fill="none" stroke="#FB923C" stroke-width="1.6" stroke-dasharray="2.5 2" stroke-linecap="round"/>
        <line x1="20" y1="30" x2="20" y2="69" stroke="#C4B5FD" stroke-width="1.2" stroke-opacity=".85">
          <animate attributeName="x1" values="20;76;20" dur="2.6s" repeatCount="indefinite"/>
          <animate attributeName="x2" values="20;76;20" dur="2.6s" repeatCount="indefinite"/>
        </line>
        <text x="18" y="75" font-size="7" fill="#FDBA74" font-family="JetBrains Mono, monospace">T drop @ t=4.2s</text>
        <path d="M 86 47 L 106 47" stroke="#6366F1" stroke-width="1.5" stroke-dasharray="3 3" class="pf-dash"/>
        <circle r="2.8" fill="#6366F1">
          <animateMotion dur="1.1s" repeatCount="indefinite" path="M 86 47 L 107 47"/>
        </circle>
        <rect x="108" y="18" width="82" height="58" rx="9" fill="#FFFFFF" stroke="#C7D2FE" stroke-width="1.2"/>
        <rect x="116" y="26" width="66" height="14" rx="7" fill="#EEF2FF"/>
        <text x="149" y="35.6" text-anchor="middle" font-size="7.8" font-weight="700" fill="#4F46E5" font-family="JetBrains Mono, monospace">CTDE CRITIC</text>
        <text x="149" y="54" text-anchor="middle" font-size="8.2" font-weight="600" fill="#0F172A" font-family="Inter, sans-serif">Isolate Role:</text>
        <text x="149" y="66" text-anchor="middle" font-size="8.2" font-weight="700" fill="#EA580C" font-family="JetBrains Mono, monospace">Thumb (T) ✗</text>
      </svg>`;

    const SCENE_INJECT = `
      <svg viewBox="0 0 200 94" aria-hidden="true">
        <rect x="10" y="31" width="52" height="32" rx="8" fill="#0F172A"/>
        <text x="36" y="45" text-anchor="middle" font-size="7.5" font-weight="700" fill="#C4B5FD" font-family="JetBrains Mono, monospace">CRITIC</text>
        <text x="36" y="56" text-anchor="middle" font-size="7" fill="#94A3B8" font-family="JetBrains Mono, monospace">0ΔW</text>
        <path d="M 62 42 C 84 42, 86 20, 108 20" fill="none" stroke="#CBD5E1" stroke-width="1.2"/>
        <path d="M 62 47 L 108 47" fill="none" stroke="#DDD6FE" stroke-width="3"/>
        <path d="M 62 47 L 108 47" fill="none" stroke="#7C3AED" stroke-width="2" class="pf-dash"/>
        <circle r="3.2" fill="#7C3AED">
          <animateMotion dur="1.15s" repeatCount="indefinite" path="M 62 47 L 108 47"/>
        </circle>
        <circle r="2.2" fill="#C4B5FD">
          <animateMotion dur="1.15s" begin="0.58s" repeatCount="indefinite" path="M 62 47 L 108 47"/>
        </circle>
        <path d="M 62 52 C 84 52, 86 74, 108 74" fill="none" stroke="#CBD5E1" stroke-width="1.2"/>
        <rect x="108" y="10" width="80" height="20" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
        <text x="148" y="22.8" text-anchor="middle" font-size="8" fill="#64748B" font-family="JetBrains Mono, monospace">K_P · Frozen</text>
        <rect x="108" y="36" width="80" height="22" rx="6" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.5"/>
        <text x="148" y="49.8" text-anchor="middle" font-size="8.2" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">K_T · Inject ✓</text>
        <rect x="108" y="64" width="80" height="20" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
        <text x="148" y="76.8" text-anchor="middle" font-size="8" fill="#64748B" font-family="JetBrains Mono, monospace">K_F · Frozen</text>
      </svg>`;

    function barsHtml(tVal, fVal, tCol, fCol, badgeTxt, badgeCls) {
      return `
        <div class="ds-rbar"><span>Thumb</span><span class="trk"><i style="width:${Math.min(100, tVal * 48)}%;background:${tCol}"></i></span><span>${tVal.toFixed(1)}N</span></div>
        <div class="ds-rbar"><span>4-Finger</span><span class="trk"><i style="width:${Math.min(100, fVal * 20)}%;background:${fCol}"></i></span><span>${fVal.toFixed(1)}N</span></div>
        <span class="ds-rbadge${badgeCls ? " " + badgeCls : ""}">${badgeTxt}</span>`;
    }

    let phase = 0;
    let paused = false;
    let timer = null;
    let inView = false;

    function renderPhase(idx) {
      phase = idx;
      const zh = isZh();
      pBtns.forEach((b, i) => b.setAttribute("aria-selected", String(i === idx)));
      root.classList.toggle("is-paused", paused);
      if (pauseBtn) {
        pauseBtn.textContent = paused
          ? (zh ? "继续播放" : "Resume animation")
          : (zh ? "暂停动画" : "Pause animation");
      }

      const isOnline = idx === 0 || idx === 3;
      laneOn.className = "ds-lane" + (isOnline ? " active" : "");
      laneOff.className = "ds-lane" + (!isOnline ? (" active" + (idx === 1 ? " cyan-mode" : "")) : "");

      // Highlight matching column header
      const colIds = ["dsc-1", "dsc-2", "dsc-3", "dsc-4"];
      colIds.forEach((cid, ci) => {
        const el = document.getElementById(cid);
        if (el) el.classList.toggle("c-hl", ci === idx);
      });

      // Phase status pill & handoff strip
      if (idx === 0) {
        statusEl.className = "ds-status";
        statusEl.textContent = zh ? "当前：在线提拉前触觉核验（拦截滑脱）" : "Active: Online Pre-Lift Check (Slip Caught)";
        onPill.textContent = zh ? "核验拦截" : "CHECKING";
        offPill.textContent = zh ? "待命" : "STANDBY";
        handoffEl.className = "";
        handoffEl.textContent = zh ? "↓ 提拉前捕获拇指欠压 — RGB + 触觉轨迹送入离线评论家" : "↓ Thumb slip caught pre-lift — RGB + touch trace sent to Offline Critic";
      } else if (idx === 1) {
        statusEl.className = "ds-status cyan";
        statusEl.textContent = zh ? "当前：离线多模态评论家精准归因" : "Active: Offline Critic Attribution";
        onPill.textContent = zh ? "暂停" : "PAUSED";
        offPill.textContent = zh ? "归因中" : "ATTRIBUTING";
        handoffEl.className = "";
        handoffEl.textContent = zh ? "↓ 离线归因：仅拇指 (T) 锚点偏移 · 规划器与四指保持冻结" : "↓ Attribution isolated to Thumb (T) · Planner & 4-Finger frozen";
      } else if (idx === 2) {
        statusEl.className = "ds-status";
        statusEl.textContent = zh ? "当前：冻结熟练阶段并向拇指注入新技能" : "Active: Mastery Freeze & K_T Skill Injection";
        onPill.textContent = zh ? "暂停" : "PAUSED";
        offPill.textContent = zh ? "技能注入" : "INJECTING";
        handoffEl.className = "te";
        handoffEl.textContent = zh ? "↑ 演化技能 K_T* 定向注入在线角色库（零权重更新）" : "↑ Refined skill K_T* injected into online Thumb agent (0ΔW)";
      } else {
        statusEl.className = "ds-status";
        statusEl.textContent = zh ? "当前：在线 1+4 触觉锁定 · 快速通道直提 ✓" : "Active: Online Fast-Path Lift Verified ✓";
        onPill.textContent = zh ? "快速通道" : "FAST PATH ✓";
        offPill.textContent = zh ? "已冻结" : "FROZEN";
        handoffEl.className = "te";
        handoffEl.textContent = zh ? "↑ 注入生效：85.4% 稳固抓取零额外大模型调用直接提拉" : "↑ Injection active: 85.4% of grasps lift with 0 extra LLM calls";
      }

      // Online Lane Content
      if (idx === 3) {
        onScene.classList.add("photo-mode"); onScene.innerHTML = SCENE_LIFT;
        onCap.textContent = zh ? "拇指与四指稳定对掌，直接提拉放盘" : "Thumb & 4-finger locked; smooth lift";
        onQuote.innerHTML = (zh
          ? "“提拉前触觉达标（T = 1.6N，4F = 4.2N）。直接走快速通道提拉，零额外大模型调用。”"
          : "“Pre-lift touch matched (T = 1.6 N, 4F = 4.2 N). Fast-path lifts immediately with 0 extra LLM calls.”") + '<span class="ds-cursor"></span>';
        onTools.innerHTML = `<span class="ds-tchip on">fast_path()</span><span class="ds-tchip">0 extra LLM</span><span class="ds-tchip">1.74 s</span>`;
        onTerm.innerHTML = `<span class="c-dim">// pre-lift tactile gate</span><span class="c-te">T: 1.6N OK | 4F: 4.2N OK</span><span>→ lift_and_place() ✓</span>`;
        onRec.innerHTML = barsHtml(1.6, 4.2, "#7C3AED", "#7C3AED", zh ? "快速通道 · 83.0% SR ✓" : "Fast Path · 83.0% SR ✓", "");
      } else {
        onScene.classList.add("photo-mode"); onScene.innerHTML = SCENE_SLIP;
        onCap.textContent = zh ? "光滑罐体提拉前检测到拇指欠压，防止掉落" : "Thumb under-pressure caught pre-lift";
        onQuote.innerHTML = (idx === 0
          ? (zh
              ? "“光滑罐身处拇指接触力仅 0.1N，未达对掌阈值。阻止盲目提拉并记录轨迹供离线演化。”"
              : "“Thumb missed smooth can barrel (0.1 N < 0.8 N). Blocking blind lift and logging trace.”") + '<span class="ds-cursor"></span>'
          : (zh ? "“在线控制暂停，等待离线多模态评论家完成归因与技能更新。”" : "“Online control paused while Offline Critic updates Thumb skill.”"));
        onTools.innerHTML = `<span class="ds-tchip${idx === 0 ? " on" : ""}">verify_touch()</span><span class="ds-tchip">Planner P</span><span class="ds-tchip">Thumb T</span>`;
        onTerm.innerHTML = `<span class="c-dim">// pre-lift tactile gate</span><span class="c-am">T: 0.1N FAIL | 4F: 3.4N OK</span><span class="c-dim">→ halt lift &amp; log trace</span>`;
        onRec.innerHTML = barsHtml(0.1, 3.4, "#EA580C", "#7C3AED", zh ? "拦截滑脱 · 待演化" : "Slip Blocked · Logged", "am");
      }

      // Offline Lane Content
      if (idx === 2) {
        offScene.innerHTML = SCENE_INJECT;
        offCap.textContent = zh ? "原样冻结 K_P 与 K_F，定向注入更新后的 K_T" : "K_P & K_F frozen; refined K_T injected";
        offQuote.innerHTML = (zh
          ? "“仅向拇指技能库 K_T 注入‘中段对掌锚点’规则，已熟练物体章节原样冻结，配对验证无退化。”"
          : "“Injecting mid-barrel opposition rule into K_T only; mastered object sections stay frozen verbatim.”") + '<span class="ds-cursor"></span>';
        offTools.innerHTML = `<span class="ds-tchip">K_P Frozen</span><span class="ds-tchip on">inject(K_T)</span><span class="ds-tchip">K_F Frozen</span>`;
        offTerm.innerHTML = `<span class="c-dim">// CTDE skill injection</span><span class="c-te">K_T ← K_T_frozen ⊕ Δ_thumb</span><span class="c-cy">paired SR: 62.5% → 83.0% ✓</span>`;
        offRec.innerHTML = `
          <div class="ds-rbar"><span>v0 (base)</span><span class="trk"><i style="width:4%;background:#94A3B8"></i></span><span>0%</span></div>
          <div class="ds-rbar"><span>v* (evo)</span><span class="trk"><i style="width:83%;background:#7C3AED"></i></span><span>83%</span></div>
          <span class="ds-rbadge">${zh ? "精英择优通过 ✓" : "Elitist Gate Passed ✓"}</span>`;
      } else {
        offScene.innerHTML = SCENE_CRITIC;
        offCap.textContent = zh ? "结合 RGB 与 1+4 触觉日志精准定位失败角色" : "Contrasts RGB + 1+4 touch traces";
        offQuote.innerHTML = (idx === 1
          ? (zh
              ? "“牛奶盒与托盘摆放均已熟练。唯一失误隔离在拇指智能体 (T) 的光滑罐体锚点位置。”"
              : "“Milk carton & tray stages already mastered. Failure isolated strictly to Thumb (T) pad anchor.”") + '<span class="ds-cursor"></span>'
          : (zh ? "“离线技能库待命：仅凭单条演示视频即可启动免训练协同演化。”" : "“Offline CTDE standby: evolves role skills from 1 video without weight updates.”"));
        offTools.innerHTML = `<span class="ds-tchip${idx === 1 ? " on-cy" : ""}">critic_attr()</span><span class="ds-tchip">freeze_mastery()</span>`;
        offTerm.innerHTML = `<span class="c-dim">// multimodal critic</span><span class="c-cy">culprit: Thumb (T) only</span><span class="c-dim">freeze: [Planner P, 4F]</span>`;
        offRec.innerHTML = `
          <div class="ds-rbar"><span>P &amp; 4F</span><span class="trk"><i style="width:100%;background:#7C3AED"></i></span><span>OK</span></div>
          <div class="ds-rbar"><span>Thumb</span><span class="trk"><i style="width:22%;background:#EA580C"></i></span><span>Fix</span></div>
          <span class="ds-rbadge cy">${zh ? "精准定位 → 拇指 (T)" : "Blame → Thumb (T)"}</span>`;
      }

      const onVid = onScene.querySelector("video");
      if (onVid) {
        onVid.muted = true;
        onVid.playbackRate = idx === 3 ? 1.25 : 0.65;
        const pp = onVid.play();
        if (pp && typeof pp.catch === "function") pp.catch(() => {});
      }

      // Role Skill Bank Highlights
      mkP.className = "ds-mslot";
      mkF.className = "ds-mslot";
      mkPV.textContent = zh ? "双臂子目标与托盘顺序 · 已冻结 ✓" : "Tray order & reach · Frozen ✓";
      mkFV.textContent = zh ? "四指包络与负载均衡 · 已冻结 ✓" : "Enclosure & force cap · Frozen ✓";

      if (idx === 0 || idx === 1) {
        mkT.className = "ds-mslot hot-am";
        mkTV.textContent = idx === 0
          ? (zh ? "v0：光滑罐身欠压滑脱" : "v0: smooth can edge slip")
          : (zh ? "归因锁定：需修正罐身中段锚点" : "Flagged: refine mid-barrel anchor");
      } else {
        mkT.className = "ds-mslot hot-te";
        mkTV.textContent = idx === 2
          ? (zh ? "正在注入 K_T*：中段对掌锚点 ✓" : "Injecting K_T*: mid-barrel anchor ✓")
          : (zh ? "v* 已生效：1.6N 稳固对掌 ✓" : "v* active: 1.6 N locked opposition ✓");
      }
    }

    function startTimer() {
      if (timer) clearInterval(timer);
      if (paused || !inView) return;
      timer = setInterval(() => {
        if (!paused && inView && !document.hidden) renderPhase((phase + 1) % 4);
      }, 4200);
    }

    pBtns.forEach((b) => {
      b.addEventListener("click", () => {
        renderPhase(parseInt(b.getAttribute("data-dsp") || "0", 10));
        startTimer();
      });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        paused = !paused;
        renderPhase(phase);
        if (paused && timer) { clearInterval(timer); timer = null; }
        else startTimer();
      });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        inView = es[0].isIntersecting;
        if (inView) startTimer();
        else if (timer) { clearInterval(timer); timer = null; }
      }, { threshold: 0.12 }).observe(root);
    } else {
      inView = true;
      startTimer();
    }

    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(() => renderPhase(phase));
    renderPhase(0);
  }

  /* ========================================================================
     11. INTERACTIVE CROSS-HARDWARE 1 + 4 TACTILE PARTITION (#hw-card)
     ======================================================================== */
  function setupHardwarePartition() {
    const rowsEl = document.getElementById("hw-rows");
    const tabs = Array.from(document.querySelectorAll("[data-hw]"));
    if (!rowsEl || !tabs.length) return;

    let cur = "shadow";
    function render(hw) {
      cur = hw;
      const zh = isZh();
      tabs.forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-hw") === hw)));
      if (hw === "shadow") {
        rowsEl.innerHTML = `
          <div class="hw-row">
            <div class="hw-rhead"><b>${zh ? "拇指智能体 · Thumb (T)" : "Thumb Agent (T)"}</b><span>${zh ? "3 个指节触觉通道" : "3 phalangeal channels"}</span></div>
            <div class="hw-dots">
              <span class="hw-dot am">TH-Distal</span>
              <span class="hw-dot am">TH-Middle</span>
              <span class="hw-dot am">TH-Proximal</span>
            </div>
          </div>
          <div class="hw-row">
            <div class="hw-rhead"><b>${zh ? "四指智能体 · Four-Finger (F)" : "Four-Finger Agent (F)"}</b><span>${zh ? "12 个指节触觉通道" : "12 phalangeal channels"}</span></div>
            <div class="hw-dots">
              <span class="hw-dot">Index ×3</span>
              <span class="hw-dot">Middle ×3</span>
              <span class="hw-dot">Ring ×3</span>
              <span class="hw-dot">Little ×3</span>
            </div>
          </div>
          <div class="hw-row">
            <div class="hw-rhead"><b>${zh ? "全局规划器 · Planner (P)" : "Global Planner (P)"}</b><span>24-DoF Shadow Hand · Bench2Dex</span></div>
            <div class="hw-dots">
              <span class="hw-dot">${zh ? "双臂子目标编排" : "Bimanual Subgoals"}</span>
              <span class="hw-dot">${zh ? "74.69% 均值 SR" : "74.69% Mean SR"}</span>
            </div>
          </div>`;
      } else {
        rowsEl.innerHTML = `
          <div class="hw-row">
            <div class="hw-rhead"><b>${zh ? "拇指智能体 · Thumb (T)" : "Thumb Agent (T)"}</b><span>${zh ? "1 个指尖触觉通道" : "1 finger-level channel"}</span></div>
            <div class="hw-dots">
              <span class="hw-dot am">Thumb Tactile Pad (1)</span>
            </div>
          </div>
          <div class="hw-row">
            <div class="hw-rhead"><b>${zh ? "四指智能体 · Four-Finger (F)" : "Four-Finger Agent (F)"}</b><span>${zh ? "4 个指级触觉通道" : "4 finger-level channels"}</span></div>
            <div class="hw-dots">
              <span class="hw-dot">Index (1)</span>
              <span class="hw-dot">Middle (1)</span>
              <span class="hw-dot">Ring (1)</span>
              <span class="hw-dot">Little (1)</span>
            </div>
          </div>
          <div class="hw-row">
            <div class="hw-rhead"><b>${zh ? "全局规划器 · Planner (P)" : "Global Planner (P)"}</b><span>Sharpa Wave W01-SE · 0 Sim Transfer</span></div>
            <div class="hw-dots">
              <span class="hw-dot">${zh ? "头部 RGB-D 感知" : "Head RGB-D"}</span>
              <span class="hw-dot">${zh ? "79.0% 真机 SR (79/100)" : "79.0% Physical SR (79/100)"}</span>
            </div>
          </div>`;
      }
    }

    tabs.forEach((b) => b.addEventListener("click", () => render(b.getAttribute("data-hw"))));
    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(() => render(cur));
    render("shadow");
  }

  /* ========================================================================
     BOOT (Resilient per-module isolation + readyState guard)
     ======================================================================== */
  /* ------------------------------------------------------------------------
     ANIMATED INTERACTIVE PRE-LIFT TACTILE PROTOCOL (AIRY & CONTINUOUS MOTION)
     ------------------------------------------------------------------------ */
  function setupProtocolFlow() {
    const svg = document.getElementById("proto-svg");
    const tabs = Array.from(document.querySelectorAll("[data-pmode]"));
    const autoBtn = document.getElementById("proto-auto");
    if (!svg || !tabs.length) return;

    let mode = "fast";
    let playing = true;
    let timer = null;

    function render() {
      const zh = isZh();
      const isFast = mode === "fast";

      tabs.forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-pmode") === mode)));
      if (autoBtn) autoBtn.textContent = playing ? (zh ? "暂停轮播" : "Pause") : (zh ? "自动演示" : "Play");

      const thColor  = isFast ? "#C4B5FD" : "#FB923C";
      const thStroke = isFast ? "#A78BFA" : "#FB923C";
      const fColor   = "#818CF8";

      const handSvg = `
        <!-- Animated 1+4 Robotic Hand Grasping Cylinder Demo (60fps CSS keyframes) -->
        <g id="pf-hand-grasp-demo">
          <!-- Tabletop surface baseline -->
          <line x1="260" y1="170" x2="356" y2="170" stroke="#334155" stroke-width="1.5" stroke-dasharray="3 3"/>
          <!-- Shadow on table (shrinks as can lifts!) -->
          <ellipse class="${isFast ? "pf-grasp-shadow" : ""}" cx="308" cy="170" rx="18" ry="3.2" fill="#020617" opacity="0.65"/>

          <!-- Target Object (Cylindrical Can) -->
          <g class="${isFast ? "pf-grasp-lift" : "pf-can-slip"}">
            <rect x="293" y="124" width="30" height="45" rx="4.5" fill="url(#pf-can-grad)" stroke="#94A3B8" stroke-width="1.1"/>
            <rect x="294" y="137" width="28" height="16" fill="${isFast ? "rgba(139,92,246,.34)" : "rgba(251,146,60,.34)"}"/>
            <ellipse cx="308" cy="126" rx="15" ry="3.8" fill="#CBD5E1" stroke="#94A3B8" stroke-width="0.9"/>
            <ellipse cx="308" cy="126" rx="9" ry="1.8" fill="#94A3B8" opacity="0.5"/>
          </g>

          <!-- Articulated 1+4 Dexterous Hand (lifts cleanly with can on Fast Path; halts & repositions on Repair) -->
          <g class="${isFast ? "pf-grasp-lift" : "pf-hand-repair"}">
            <!-- Wrist & Robotic Palm Bridge -->
            <rect x="299" y="84" width="18" height="10" rx="3.5" fill="#1E293B" stroke="#475569" stroke-width="1.1"/>
            <rect x="281" y="92" width="54" height="16" rx="7.5" fill="#1E293B" stroke="#64748B" stroke-width="1.2"/>
            <text x="308" y="103" text-anchor="middle" font-size="7.5" font-weight="700" fill="${isFast ? "#C4B5FD" : "#FDBA74"}" font-family="JetBrains Mono, monospace">1 + 4</text>

            <!-- LEFT: Articulated Opposing Thumb (1) -->
            <g class="${isFast ? "pf-thumb-fast" : "pf-thumb-slip"}">
              <path d="M 284 102 L 274 128 L 288 146" fill="none" stroke="${thStroke}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M 284 102 L 274 128 L 288 146" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="274" cy="128" r="3.2" fill="#334155" stroke="${thStroke}" stroke-width="1"/>
              <circle class="${isFast ? "pf-pulse-ring" : "pf-pulse-warn"}" cx="290" cy="146" r="5.5" fill="none" stroke="${thColor}" stroke-width="${isFast ? 1.5 : 1.9}"/>
              <circle cx="290" cy="146" r="4.3" fill="${thColor}" filter="url(#${isFast ? "pf-glow-v" : "pf-glow-a"})"/>
            </g>

            <!-- RIGHT: Articulated 4-Finger Enclosure (4 stacked fingertips wrapping right can wall) -->
            <g class="${isFast ? "pf-fingers-fast" : "pf-fingers-rep"}">
              <path d="M 332 102 L 342 128 L 328 153" fill="none" stroke="#6366F1" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M 332 102 L 342 128 L 328 153" fill="none" stroke="#1E293B" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="342" cy="128" r="3.4" fill="#334155" stroke="#818CF8" stroke-width="1"/>
              <circle class="pf-pulse-ring" cx="326" cy="143" r="6" fill="none" stroke="${fColor}" stroke-width="1.3"/>
              <circle cx="326" cy="131" r="2.9" fill="${fColor}"/>
              <circle cx="326" cy="139" r="2.9" fill="${fColor}"/>
              <circle cx="326" cy="147" r="2.9" fill="${fColor}"/>
              <circle cx="326" cy="155" r="2.7" fill="${fColor}"/>
            </g>
          </g>

          <!-- Motion Cue: Upward Lift Arrow (Fast Path) OR Slip Alert Badge (Repair) -->
          ${isFast ? `
            <g class="pf-lift-cue">
              <path d="M 267 154 L 267 135 M 263 140 L 267 135 L 271 140" fill="none" stroke="#A78BFA" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          ` : `
            <g class="pf-alert-blink">
              <circle cx="268" cy="148" r="7" fill="#EA580C"/>
              <text x="268" y="151.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFFFF" font-family="Inter, sans-serif">!</text>
            </g>
          `}

          <!-- Live 1+4 Force Readouts (Right column inside gate) -->
          <g>
            <rect x="364" y="96" width="74" height="36" rx="8" fill="${isFast ? "rgba(139,92,246,.16)" : "rgba(234,88,12,.22)"}" stroke="${thStroke}" stroke-width="1"/>
            <text x="373" y="109.5" font-size="8" font-weight="700" fill="${isFast ? "#C4B5FD" : "#FDBA74"}" font-family="JetBrains Mono, monospace">${zh ? "拇指 (1)" : "THUMB (1)"}</text>
            <text x="373" y="124.5" font-size="11" font-weight="700" fill="${isFast ? "#F5F3FF" : "#FFEDD5"}" font-family="JetBrains Mono, monospace">${isFast ? "2.1 N ✓" : "0.1 N !"}</text>

            <rect x="364" y="138" width="74" height="36" rx="8" fill="rgba(129,140,248,.14)" stroke="#6366F1" stroke-width="1"/>
            <text x="373" y="151.5" font-size="8" font-weight="700" fill="#A5B4FC" font-family="JetBrains Mono, monospace">${zh ? "四指 (4)" : "4-FING (4)"}</text>
            <text x="373" y="166.5" font-size="11" font-weight="700" fill="#EEF2FF" font-family="JetBrains Mono, monospace">4.8 N ✓</text>
          </g>
        </g>
      `;

      const t = zh
        ? {
            s1ey: "01 · 抓前协商",
            tRole: "拇指 · 对掌施力",
            fRole: "四指 · 包络支撑",
            s1ft: "100 Hz 柔顺闭合",
            s2ey: "02 · 抬前触觉门控",
            s2tt: "7 类确定性触觉核验",
            thresh: "目标接触线",
            s2st: isFast ? "触觉全部达标 · 零 LLM 放行 ✓" : "拇指欠压告警 · 拦截提拉 !",
            fpPct: "85.4%",
            fpTitle: "快速通道 · 直接提拉",
            fpSub: "0 次额外大模型调用 · −55.5% token · 提速 2.4×",
            rpPct: "14.6%",
            rpTitle: "按需定向纠偏",
            rpSub: "私有触觉诊断 · 一票否决 · 安全位移重定位",
            loopTxt: "至多 1 次重定位 → 零大模型复核",
          }
        : {
            s1ey: "01 · PRE-GRASP",
            tRole: "Thumb · Opposition",
            fRole: "4-Finger · Enclosure",
            s1ft: "100 Hz Soft Grasp",
            s2ey: "02 · PRE-LIFT GATE",
            s2tt: "7-Class Tactile Check",
            thresh: "Target",
            s2st: isFast ? "All 7 Checks Passed · 0 LLM ✓" : "Thumb Slip Detected · Lift Halted !",
            fpPct: "85.4%",
            fpTitle: "Fast Path · Instant Lift",
            fpSub: "0 extra LLM calls · −55.5% tokens · 2.4× faster",
            rpPct: "14.6%",
            rpTitle: "On-Demand Repair",
            rpSub: "Private touch diagnosis · Veto gate · Safe reposition",
            loopTxt: "Max 1 Bounded Retry → Deterministic Re-Check",
          };

      svg.innerHTML = `
        <defs>
          <linearGradient id="pf-grad-v" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7C3AED"/>
            <stop offset="100%" stop-color="#4F46E5"/>
          </linearGradient>
          <linearGradient id="pf-grad-a" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#EA580C"/>
          </linearGradient>
          <linearGradient id="pf-can-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#475569"/>
            <stop offset="35%" stop-color="#94A3B8"/>
            <stop offset="70%" stop-color="#64748B"/>
            <stop offset="100%" stop-color="#334155"/>
          </linearGradient>
          <filter id="pf-glow-v" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="pf-glow-a" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <!-- STAGE 1: Pre-Grasp (Clean & Airy) -->
        <g>
          <rect x="16" y="46" width="176" height="162" rx="16" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.3"/>
          <text x="32" y="71" font-size="10" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">${t.s1ey}</text>

          <rect x="30" y="84" width="148" height="36" rx="10" fill="#FFF7ED" stroke="#FED7AA" stroke-width="1"/>
          <circle cx="45" cy="102" r="5" fill="#EA580C"/>
          <text x="58" y="106" font-size="11.5" font-weight="600" fill="#0F172A" font-family="Inter, sans-serif">${t.tRole}</text>

          <rect x="30" y="130" width="148" height="36" rx="10" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1"/>
          <circle cx="45" cy="148" r="5" fill="#7C3AED"/>
          <text x="58" y="152" font-size="11.5" font-weight="600" fill="#0F172A" font-family="Inter, sans-serif">${t.fRole}</text>

          <text x="104" y="191" text-anchor="middle" font-size="10" font-weight="600" fill="#64748B" font-family="JetBrains Mono, monospace">${t.s1ft}</text>
        </g>

        <!-- Animated Input Stream: Stage 1 -> Stage 2 -->
        <path d="M 192 127 L 246 127" fill="none" stroke="#EDE9FE" stroke-width="5" stroke-linecap="round"/>
        <path d="M 192 127 L 246 127" fill="none" stroke="url(#pf-grad-v)" stroke-width="2.4" stroke-linecap="round" class="pf-dash"/>
        <circle r="4.8" fill="#7C3AED" filter="url(#pf-glow-v)">
          <animateMotion dur="1.25s" repeatCount="indefinite" path="M 192 127 L 246 127"/>
        </circle>
        <circle r="3" fill="#C4B5FD">
          <animateMotion dur="1.25s" begin="0.62s" repeatCount="indefinite" path="M 192 127 L 246 127"/>
        </circle>

        <!-- STAGE 2: Live 5-Channel Deterministic Tactile Gate -->
        <g>
          <rect x="246" y="28" width="204" height="196" rx="18" fill="#0F172A" stroke="${isFast ? "#8B5CF6" : "#F59E0B"}" stroke-width="2"/>
          <text x="264" y="49" font-size="10" font-weight="700" fill="${isFast ? "#C4B5FD" : "#FDBA74"}" font-family="JetBrains Mono, monospace">${t.s2ey}</text>
          <text x="264" y="69" font-size="14.2" font-weight="700" fill="#FFFFFF" font-family="Space Grotesk, sans-serif">${t.s2tt}</text>

          <!-- Live 5-finger dexterous hand tactile sensor demo -->
          ${handSvg}

          <!-- Clean verdict bar -->
          <rect x="262" y="186" width="172" height="24" rx="7" fill="${isFast ? "rgba(124,58,237,.32)" : "rgba(234,88,12,.32)"}" stroke="${isFast ? "#A78BFA" : "#FB923C"}" stroke-width="1"/>
          <text x="348" y="201.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${isFast ? "#EDE9FE" : "#FFEDD5"}" font-family="Inter, sans-serif">${t.s2st}</text>
        </g>

        <!-- BRANCHING RAIL 1: Fast Path (85.4%) -->
        <path d="M 450 108 C 492 108, 492 68, 534 68" fill="none" stroke="${isFast ? "#EDE9FE" : "#E2E8F0"}" stroke-width="${isFast ? 6 : 2}" stroke-linecap="round"/>
        ${isFast ? `
          <path d="M 450 108 C 492 108, 492 68, 534 68" fill="none" stroke="url(#pf-grad-v)" stroke-width="2.8" stroke-linecap="round" class="pf-dash"/>
          <circle r="5.5" fill="#7C3AED" filter="url(#pf-glow-v)">
            <animateMotion dur="1.2s" repeatCount="indefinite" path="M 450 108 C 492 108, 492 68, 534 68"/>
          </circle>
          <circle r="3.6" fill="#C4B5FD">
            <animateMotion dur="1.2s" begin="0.4s" repeatCount="indefinite" path="M 450 108 C 492 108, 492 68, 534 68"/>
          </circle>
          <circle r="2.6" fill="#A78BFA">
            <animateMotion dur="1.2s" begin="0.8s" repeatCount="indefinite" path="M 450 108 C 492 108, 492 68, 534 68"/>
          </circle>
        ` : ""}

        <!-- BRANCHING RAIL 2: Targeted Repair (14.6%) -->
        <path d="M 450 144 C 492 144, 492 184, 534 184" fill="none" stroke="${!isFast ? "#FFEDD5" : "#E2E8F0"}" stroke-width="${!isFast ? 6 : 2}" stroke-linecap="round"/>
        ${!isFast ? `
          <path d="M 450 144 C 492 144, 492 184, 534 184" fill="none" stroke="url(#pf-grad-a)" stroke-width="2.8" stroke-linecap="round" class="pf-dash"/>
          <circle r="5.5" fill="#EA580C" filter="url(#pf-glow-a)">
            <animateMotion dur="1.25s" repeatCount="indefinite" path="M 450 144 C 492 144, 492 184, 534 184"/>
          </circle>
          <circle r="3.5" fill="#FDBA74">
            <animateMotion dur="1.25s" begin="0.62s" repeatCount="indefinite" path="M 450 144 C 492 144, 492 184, 534 184"/>
          </circle>
        ` : ""}

        <!-- UPPER CARD: 85.4% Fast Path (Spacious + Animated Lift Icon) -->
        <g class="pf-node" opacity="${isFast ? 1 : 0.3}">
          <rect x="534" y="18" width="370" height="98" rx="16" fill="${isFast ? "#FAF5FF" : "#FFFFFF"}" stroke="${isFast ? "#7C3AED" : "#E2E8F0"}" stroke-width="${isFast ? 2 : 1.2}"/>
          <text x="556" y="54" font-size="25" font-weight="700" fill="#5B21B6" font-family="Space Grotesk, sans-serif">${t.fpPct}</text>
          <text x="640" y="52" font-size="15.5" font-weight="700" fill="#0F172A" font-family="Space Grotesk, sans-serif">${t.fpTitle}</text>
          <text x="556" y="86" font-size="12" font-weight="500" fill="#475569" font-family="Inter, sans-serif">${t.fpSub}</text>

          <!-- Animated Lift Motion Glyph -->
          <g transform="translate(838, 34)">
            <rect x="0" y="0" width="48" height="64" rx="12" fill="#EDE9FE"/>
            <line x1="12" y1="52" x2="36" y2="52" stroke="#A78BFA" stroke-width="2" stroke-linecap="round"/>
            <g class="${isFast ? "pf-lift-anim" : ""}">
              <rect x="15" y="24" width="18" height="18" rx="5" fill="#7C3AED"/>
              <path d="M 24 19 L 24 9 M 19 14 L 24 9 L 29 14" fill="none" stroke="#5B21B6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          </g>
        </g>

        <!-- LOWER CARD: 14.6% Targeted Repair (Spacious + Animated Recovery Ring) -->
        <g class="pf-node" opacity="${!isFast ? 1 : 0.3}">
          <rect x="534" y="132" width="370" height="98" rx="16" fill="${!isFast ? "#FFFBF5" : "#FFFFFF"}" stroke="${!isFast ? "#EA580C" : "#E2E8F0"}" stroke-width="${!isFast ? 2 : 1.2}"/>
          <text x="556" y="168" font-size="25" font-weight="700" fill="#C2410C" font-family="Space Grotesk, sans-serif">${t.rpPct}</text>
          <text x="640" y="166" font-size="15.5" font-weight="700" fill="#0F172A" font-family="Space Grotesk, sans-serif">${t.rpTitle}</text>
          <text x="556" y="200" font-size="12" font-weight="500" fill="#475569" font-family="Inter, sans-serif">${t.rpSub}</text>

          <!-- Animated Reposition & Retry Glyph -->
          <g transform="translate(838, 148)">
            <rect x="0" y="0" width="48" height="64" rx="12" fill="#FFEDD5"/>
            <circle cx="24" cy="32" r="15" fill="none" stroke="#FDBA74" stroke-width="2" class="${!isFast ? "pf-halo-anim" : ""}"/>
            <g class="${!isFast ? "pf-spin-anim" : ""}">
              <path d="M 24 19 A 13 13 0 1 0 36.5 35.5" fill="none" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round"/>
              <polygon points="24,14 19,20 27,21" fill="#EA580C"/>
            </g>
            <circle cx="24" cy="32" r="4" fill="#EA580C"/>
          </g>
        </g>

        <!-- Animated Return Loop: Repair -> Deterministic Re-Check -->
        <g opacity="${!isFast ? 1 : 0.25}">
          <path d="M 718 230 C 718 260, 348 260, 348 228" fill="none" stroke="${!isFast ? "#F59E0B" : "#CBD5E1"}" stroke-width="${!isFast ? 2.4 : 1.3}" class="${!isFast ? "pf-dash-slow" : ""}"/>
          <polygon points="348,225 343,234 353,234" fill="${!isFast ? "#EA580C" : "#CBD5E1"}"/>
          ${!isFast ? `
            <circle r="4.8" fill="#EA580C" filter="url(#pf-glow-a)">
              <animateMotion dur="1.75s" repeatCount="indefinite" path="M 718 230 C 718 260, 348 260, 348 228"/>
            </circle>
            <circle r="3" fill="#FDBA74">
              <animateMotion dur="1.75s" begin="0.88s" repeatCount="indefinite" path="M 718 230 C 718 260, 348 260, 348 228"/>
            </circle>
          ` : ""}
          <rect x="404" y="244" width="276" height="20" rx="10" fill="${!isFast ? "#FFF7ED" : "#F8FAFC"}" stroke="${!isFast ? "#FDBA74" : "#E2E8F0"}" stroke-width="1"/>
          <text x="542" y="257.5" text-anchor="middle" font-size="10" font-weight="600" fill="${!isFast ? "#C2410C" : "#64748B"}" font-family="Inter, sans-serif">${t.loopTxt}</text>
        </g>
      `;
    }

    function schedule() {
      if (timer) clearInterval(timer);
      if (!playing) return;
      timer = setInterval(() => {
        mode = mode === "fast" ? "repair" : "fast";
        render();
      }, 4800);
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-pmode") || "fast";
        render();
        if (playing) schedule();
      });
    });

    if (autoBtn) {
      autoBtn.addEventListener("click", () => {
        playing = !playing;
        render();
        schedule();
      });
    }

    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(render);
    window.addEventListener("duaevo:lang", render);
    render();
    schedule();
  }

  function boot() {
    const tasks = [
      setupTopNav,
      setupSideToc,
      setupExpandingHero,
      setupSkillFlow,
      setupProtocolFlow,
      setupHardwarePartition,
      setupEvolutionCurve,
      setupSimulatorWall,
      setupBenchmarkHub,
      () => renderTable("table-bench2dex", TABLE1_COLS, TABLE1_ROWS),
      () => renderTable("table-generalization", TABLE2_COLS, TABLE2_ROWS),
      () => renderTable("table-efficiency", TABLE3_COLS, TABLE3_ROWS),
      () => renderTable("table-ablation-roles", TABLE4A_COLS, TABLE4A_ROWS),
      () => renderTable("table-ablation-evo", TABLE4B_COLS, TABLE4B_ROWS),
      () => renderTable("table-realworld", TABLE5_COLS, TABLE5_ROWS),
      setupRealWorldWall,
      () => observeAutoVideos(document),
      setupCopyBib
    ];
    tasks.forEach((fn) => {
      try { fn(); } catch (err) { console.error("[DUA-Evo]", err); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
