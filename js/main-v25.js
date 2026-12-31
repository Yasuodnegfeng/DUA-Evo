/* ==========================================================================
   DUA-Evo — Concentric Expanding Hero + Dynamic Vertical Bar Charts (v11)
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion = false;
  const isZh = () => false;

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
    { vals: ["L1: Shared Full-Hand State", "42.8", "351.6", "15.7", "3.41", "72.0", "59.4"] },
    { vals: ["L2: w/o Pre-Lift Check", "39.5", "318.3", "23.1", "—", "—", "52.0"] },
    { vals: ["L2: Always-On Verification", "66.7", "495.4", "17.8", "15.88", "0.0", "36.0"] },
    { vals: ["L3: w/o Veto & Asym. Synth.", "46.8", "376.3", "16.6", "2.86", "69.1", "48.4"] },
    { ours: true, vals: ["DUA-Evo (Ours)", "21.8", "<b>220.6</b>", "12.5", "1.74", "85.4", "<b>83.0</b>"] }
  ];

  const TABLE4A_COLS = ["Variant", "Canned", "Baking", "Avg. SR (%)"];
  const TABLE4A_ROWS = [
    { vals: ["Single-Agent VLM", "66.0", "19.0", "42.5"] },
    { vals: ["Planner + Hand Agent", "61.0", "38.0", "49.5"] },
    { ours: true, vals: ["DUA-Evo (Full)", "<b>83.0</b>", "<b>74.5</b>", "<b>78.8</b>"] }
  ];

  const TABLE4B_COLS = ["Variant (from v0)", "Rollouts", "SR (%)", "LSCR (%)", "Cost ($)"];
  const TABLE4B_ROWS = [
    { vals: ["v0 (Video-init, n=4)", "0", "0.0", "50.0", "0.0"] },
    { vals: ["Single-Agent Serial (n=4)", "40", "0.0", "43.8", "16.5"] },
    { vals: ["Single-Agent + Pop-Evo (@48)", "48", "0.0", "75.0", "14.0"] },
    { vals: ["TI/MRL Split (@48)", "48", "0.0", "43.8", "31.2"] },
    { ours: true, vals: ["DUA-Evo (@48, dev)", "<b>48</b>", "<b>62.5</b>", "<b>90.6</b>", "<b>13.5</b>"] },
    { vals: ["Single-Agent + Pop-Evo (@60)", "60", "0.0", "75.0", "17.8"] },
    { vals: ["TI/MRL Split (@60)", "60", "0.0", "50.0", "41.3"] },
    { ours: true, vals: ["DUA-Evo (@64, dev)", "64", "<b>87.5</b>", "<b>96.9</b>", "<b>21.0</b>"] },
    { ours: true, vals: ["DUA-Evo (held-out n=200)", "—", "<b>83.0</b>", "<b>92.7</b>", "—"] }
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
              title: zh ? "Q2 · 三层通信协议消融（Canned Food）" : "Q2 · Three-Layer Comm. Ablations (Canned Food)",
              deltaLabel: "+23.6–47.0 pp",
              bars: [
                { label: "DUA-Evo\n(Full)", flatLabel: "DUA-Evo (Full)", val: 83.0, col: "#7C3AED", grad: GRADS.teal, ours: true, note: "220.6k tok · 14.24 s/grasp · 85.4% fast path" },
                { label: "L1:\nShared", flatLabel: "L1: Shared Full State", val: 59.4, col: "#0D9488", grad: "linear-gradient(180deg, #14B8A6 0%, #0F766E 100%)", note: "351.6k tok (+59.4%) · 42.8 calls · 72.0% fast path" },
                { label: "L2: w/o\nPre-Lift", flatLabel: "L2: w/o Pre-Lift Check", val: 52.0, col: "#EA580C", grad: GRADS.amber, note: "318.3k tok · 39.5 calls · 48% timeout" },
                { label: "L3: w/o\nVeto", flatLabel: "L3: w/o Veto & Asym. Synth.", val: 48.4, col: "#9333EA", grad: "linear-gradient(180deg, #A855F7 0%, #7E22CE 100%)", note: "376.3k tok (+70.6%) · 0 safety aborts · 51.6% timeout" },
                { label: "L2:\nAll-VLM", flatLabel: "L2: Always-On Verify", val: 36.0, col: "#DC2626", grad: GRADS.red, note: "495.4k tok · 33.68 s/grasp · 26.7% clean over-interv." }
              ]
            },
            {
              title: zh ? "Q3 · 技能演化全任务成功率 SR (%)" : "Q3 · Skill Evolution Full-Task SR (%)",
              deltaLabel: "0% → 83.0%",
              bars: [
                { label: "DUA-Evo\n(test)", flatLabel: "DUA-Evo (held-out n=200)", val: 83.0, col: "#7C3AED", grad: GRADS.teal, ours: true, note: "92.7% LSCR · $21.0 dev+evo cost (87.5% dev SR)" },
                { label: "DUA-Evo\n@48", flatLabel: "DUA-Evo @48 (dev)", val: 62.5, col: "#8B5CF6", grad: GRADS.teal2, ours: true, note: "90.6% LSCR · $13.5 cost at matched 48 rollouts" },
                { label: "TI/MRL\n@60", flatLabel: "TI/MRL Split @60", val: 0.0, col: "#D97706", grad: GRADS.amber, note: "Mismatched split: 0% SR · 50.0% LSCR · $41.3 (1.97× cost)" },
                { label: "Pop-Evo\n@60", flatLabel: "Single-Agent + Pop-Evo @60", val: 0.0, col: "#94A3B8", grad: GRADS.slate, note: "Monolithic Pop-Evo: 0.0% SR · 75.0% LSCR · $17.8" }
              ]
            },
            {
              title: zh ? "Q3 · 技能演化阶段完成率 LSCR (%)" : "Q3 · Skill Evolution Stage Completion (LSCR %)",
              deltaLabel: "+17.7–42.7 pp",
              bars: [
                { label: "DUA-Evo\n(test)", flatLabel: "DUA-Evo (held-out n=200)", val: 92.7, col: "#7C3AED", grad: GRADS.teal, ours: true, note: "96.9% dev LSCR @64 · 83.0% held-out SR · $21.0" },
                { label: "DUA-Evo\n@48", flatLabel: "DUA-Evo @48 (dev)", val: 90.6, col: "#8B5CF6", grad: GRADS.teal2, ours: true, note: "62.5% full-task SR · $13.5 at matched 48 rollouts" },
                { label: "Pop-Evo\n@60", flatLabel: "Single-Agent + Pop-Evo @60", val: 75.0, col: "#4F46E5", grad: GRADS.cyan, note: "Stalls at 0.0% full-task SR ($17.8)" },
                { label: "TI/MRL\n@60", flatLabel: "TI/MRL Split @60", val: 50.0, col: "#D97706", grad: GRADS.amber, note: "Mismatched split stalls at 0.0% SR ($41.3, 1.97× cost)" }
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
      { r: 0,  sr: 0.0,  lscr: 50.0, cost: 0.00,  tagEn: "v0 · Single-demo cold start ($0.0)", tagZh: "v0 · 单视频冷启动 ($0.0)" },
      { r: 16, sr: 0.0,  lscr: 46.9, cost: 3.29,  tagEn: "Stage 1–2 tactile alignment ($3.3)", tagZh: "早期阶段触觉校准 ($3.3)" },
      { r: 32, sr: 0.0,  lscr: 71.9, cost: 5.21,  tagEn: "Stage 3 mastery unlocked (+25 pp LSCR, $5.2)", tagZh: "前三物体稳定突破 (+25 pp LSCR, $5.2)" },
      { r: 40, sr: 25.0, lscr: 65.6, cost: 9.28,  tagEn: "First 4-object success (25.0% SR, $9.3)", tagZh: "首次实现四物体全任务成功 (25.0% SR, $9.3)" },
      { r: 48, sr: 62.5, lscr: 90.6, cost: 13.51, tagEn: "Matched-budget leap (62.5% SR / 90.6% LSCR, $13.5)", tagZh: "等预算跃升 (62.5% SR / 90.6% LSCR, $13.5)" },
      { r: 56, sr: 62.5, lscr: 87.5, cost: 17.58, tagEn: "Mastery freezing prevents regression ($17.6)", tagZh: "熟练度冻结防止退化 ($17.6)" },
      { r: 64, sr: 87.5, lscr: 96.9, cost: 20.95, tagEn: "Final dev (87.5% SR, $21.0) → 83.0% held-out (n=200)", tagZh: "最终演化版 (87.5% SR, $21.0) → 独立测试 83.0% (n=200)" }
    ];
    const TIMRL_PTS = [
      { r: 0,  sr: 0.0, lscr: 12.50, cost: 0.00 },
      { r: 12, sr: 0.0, lscr: 31.25, cost: 6.03 },
      { r: 24, sr: 0.0, lscr: 31.25, cost: 12.31 },
      { r: 36, sr: 0.0, lscr: 37.50, cost: 18.54 },
      { r: 48, sr: 0.0, lscr: 43.75, cost: 31.24 },
      { r: 60, sr: 0.0, lscr: 50.00, cost: 41.32 }
    ];
    const POP_PTS = [
      { r: 0,  sr: 0.0, lscr: 50.0,  cost: 0.00 },
      { r: 12, sr: 0.0, lscr: 37.5,  cost: 2.86 },
      { r: 24, sr: 0.0, lscr: 37.5,  cost: 5.80 },
      { r: 36, sr: 0.0, lscr: 43.75, cost: 8.95 },
      { r: 48, sr: 0.0, lscr: 75.0,  cost: 13.97 },
      { r: 60, sr: 0.0, lscr: 75.0,  cost: 17.84 }
    ];
    const SER_PTS = [
      { r: 0,  sr: 0.0, lscr: 50.0,  cost: 0.00 },
      { r: 4,  sr: 0.0, lscr: 43.75, cost: 1.79 },
      { r: 8,  sr: 0.0, lscr: 56.25, cost: 3.34 },
      { r: 12, sr: 0.0, lscr: 50.0,  cost: 5.00 },
      { r: 16, sr: 0.0, lscr: 37.5,  cost: 6.78 },
      { r: 20, sr: 0.0, lscr: 68.75, cost: 8.11 },
      { r: 24, sr: 0.0, lscr: 68.75, cost: 9.42 },
      { r: 28, sr: 0.0, lscr: 56.25, cost: 11.27 },
      { r: 32, sr: 0.0, lscr: 62.5,  cost: 12.91 },
      { r: 36, sr: 0.0, lscr: 56.25, cost: 14.71 },
      { r: 40, sr: 0.0, lscr: 43.75, cost: 16.51 }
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
            <span><i class="evo-leg-ln dashed" style="--lc:#C47B1E"></i>${zh ? "TI/MRL 错配划分 (0% SR)" : "TI/MRL Split (0% SR)"}</span>
            <span><i class="evo-leg-ln" style="background:#C85A4A"></i>Pop-Evo (0% SR)</span>
            <span><i class="evo-leg-ln dotted" style="--lc:#7C3AED"></i>${zh ? "独立测试 (83.0%)" : "Held-Out (83.0%)"}</span>`;
        } else if (mode === "lscr") {
          legendEl.innerHTML = `
            <span><i class="evo-leg-ln" style="background:#7C3AED"></i>DUA-Evo LSCR</span>
            <span><i class="evo-leg-ln" style="background:#C85A4A"></i>Pop-Evo LSCR</span>
            <span><i class="evo-leg-ln dashed" style="--lc:#C47B1E"></i>${zh ? "TI/MRL 错配划分" : "TI/MRL Split"}</span>
            <span><i class="evo-leg-ln" style="background:#94A3B8"></i>Serial LSCR</span>
            <span><i class="evo-leg-ln dotted" style="--lc:#7C3AED"></i>${zh ? "独立测试 (92.7%)" : "Held-Out (92.7%)"}</span>`;
        } else {
          legendEl.innerHTML = `
            <span><i class="evo-leg-ln" style="background:#7C3AED"></i>DUA-Evo ($21.0 · 83% SR)</span>
            <span><i class="evo-leg-ln dashed" style="--lc:#C47B1E"></i>${zh ? "TI/MRL 错配划分 ($41.3 · 1.97×)" : "TI/MRL Split ($41.3 · 1.97×)"}</span>
            <span><i class="evo-leg-ln" style="background:#C85A4A"></i>Pop-Evo ($17.8 · 0% SR)</span>
            <span><i class="evo-leg-ln" style="background:#94A3B8"></i>Serial ($16.5 · 0% SR)</span>`;
        }
      }

      const x0 = 56, x1 = 842, y0 = 26, y1 = 232;
      const px = (r) => x0 + 18 + (r / 64) * (x1 - x0 - 44);
      const isCost = mode === "cost";
      const yMax = isCost ? 50 : 100;
      const py = (v) => y1 - (v / yMax) * (y1 - y0);

      let html = `
        <defs>
          <linearGradient id="ev-teal-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#7C3AED" stop-opacity="0.01"/>
          </linearGradient>
        </defs>`;

      // Y gridlines & ticks
      (isCost ? [0, 10, 20, 30, 40, 50] : [0, 25, 50, 75, 100]).forEach((yv) => {
        const y = py(yv);
        html += `<line x1="${x0}" y1="${y.toFixed(1)}" x2="${x1}" y2="${y.toFixed(1)}" stroke="${yv === 0 ? "#94A3B8" : "#E2E8F0"}" stroke-width="${yv === 0 ? "1.3" : "1"}" ${yv > 0 ? 'stroke-dasharray="4 4"' : ""}/>`;
        html += `<text x="${x0 - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11.5" fill="#64748B" font-family="JetBrains Mono, monospace">${isCost ? "$" + yv : yv + "%"}</text>`;
      });

      // X ticks & axis caption
      [0, 16, 32, 48, 64].forEach((rv) => {
        const x = px(rv);
        html += `<text x="${x.toFixed(1)}" y="${y1 + 21}" text-anchor="middle" font-size="11.5" font-weight="${rv === 64 ? "700" : "500"}" fill="${rv === 64 ? "#5B21B6" : "#64748B"}" font-family="JetBrains Mono, monospace">${rv === 0 ? "v0 (0)" : `@${rv}`}</text>`;
      });
      html += `<text x="${((x0 + x1) / 2).toFixed(1)}" y="${y1 + 42}" text-anchor="middle" font-size="12" fill="#64748B" font-family="Inter, sans-serif">${zh ? "累计开发轨迹数（Cumulative Development Rollouts）" : "Cumulative Development Rollouts"}</text>`;

      if (!isCost) {
        // Held-out test reference line
        const refVal = mode === "sr" ? 83.0 : 92.7;
        const refY = py(refVal);
        html += `<line x1="${x0}" y1="${refY.toFixed(1)}" x2="${x1}" y2="${refY.toFixed(1)}" stroke="#7C3AED" stroke-opacity="0.52" stroke-width="1.35" stroke-dasharray="3 4"/>`;
        html += `<text class="ev-lbl" x="${x0 + 10}" y="${(refY - 6).toFixed(1)}" font-size="11" font-weight="600" fill="#5B21B6" font-family="JetBrains Mono, monospace">${zh ? `独立测试 (n=200): ${refVal.toFixed(1)}%` : `Held-out test (n=200): ${refVal.toFixed(1)}%`}</text>`;
      }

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
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:120ms" d="${dPop}" fill="none" stroke="#C85A4A" stroke-width="2.2" stroke-linecap="round" opacity="0.82"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:80ms" d="${dLscr}" fill="none" stroke="#4F46E5" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:0ms" d="${dSr}" fill="none" stroke="#7C3AED" stroke-width="3.5" stroke-linecap="round"/>`;
        html += `<path class="ev-flow" pathLength="1000" d="${dSr}" fill="none" stroke="#EDE9FE" stroke-width="2.2" stroke-linecap="round"/>`;

        html += `<circle class="ev-dot" style="--dot-d:820ms" cx="${px(60).toFixed(1)}" cy="${py(0).toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="#C47B1E" stroke-width="2"/>`;
        html += `<text class="ev-lbl" x="${px(58).toFixed(1)}" y="${(py(0) - 11).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#9A5E12" font-family="JetBrains Mono, monospace">${zh ? "全部基线：0.0%（含 TI/MRL）" : "All baselines: 0.0% (incl. TI/MRL)"}</text>`;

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
          html += `<rect class="ev-hit" data-r="${d.r}" data-x="${cx.toFixed(1)}" data-tv="SR ${d.sr.toFixed(1)}% · LSCR ${d.lscr.toFixed(1)}% · $${d.cost.toFixed(1)}" data-tl="DUA-Evo · ${d.r === 0 ? "v0 (0 rollouts)" : `@${d.r} rollouts`}" data-tc="#7C3AED" data-tn="${note}" x="${(cx - 38).toFixed(1)}" y="${y0}" width="76" height="${y1 - y0}" fill="transparent" style="cursor:crosshair"/>`;
        });
      } else if (mode === "lscr") {
        const duaCoords = DUA_PTS.map((d) => [px(d.r), py(d.lscr)]);
        const popCoords = POP_PTS.map((d) => [px(d.r), py(d.lscr)]);
        const tiCoords  = TIMRL_PTS.map((d) => [px(d.r), py(d.lscr)]);
        const serCoords = SER_PTS.map((d) => [px(d.r), py(d.lscr)]);

        const dDua = monotonePath(duaCoords);
        const dPop = monotonePath(popCoords);
        const dTi  = monotonePath(tiCoords);
        const dSer = monotonePath(serCoords);
        const dArea = `${dDua} L ${px(64).toFixed(1)} ${y1.toFixed(1)} L ${px(0).toFixed(1)} ${y1.toFixed(1)} Z`;

        html += `<path class="ev-area" d="${dArea}" fill="url(#ev-teal-grad)"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:180ms" d="${dSer}" fill="none" stroke="#94A3B8" stroke-width="1.9" stroke-linecap="round"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:130ms" d="${dTi}" fill="none" stroke="#C47B1E" stroke-width="2.4" stroke-dasharray="6 4" stroke-linecap="round"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:90ms" d="${dPop}" fill="none" stroke="#C85A4A" stroke-width="2.4" stroke-linecap="round"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:0ms" d="${dDua}" fill="none" stroke="#7C3AED" stroke-width="3.5" stroke-linecap="round"/>`;
        html += `<path class="ev-flow" pathLength="1000" d="${dDua}" fill="none" stroke="#EDE9FE" stroke-width="2.2" stroke-linecap="round"/>`;

        POP_PTS.forEach((d, idx) => {
          html += `<circle class="ev-dot" style="--dot-d:${240 + idx * 100}ms" cx="${px(d.r).toFixed(1)}" cy="${py(d.lscr).toFixed(1)}" r="4" fill="#FFFFFF" stroke="#C85A4A" stroke-width="2"/>`;
        });
        TIMRL_PTS.forEach((d, idx) => {
          html += `<circle class="ev-dot" style="--dot-d:${280 + idx * 100}ms" cx="${px(d.r).toFixed(1)}" cy="${py(d.lscr).toFixed(1)}" r="4.2" fill="#FFFFFF" stroke="#C47B1E" stroke-width="2"/>`;
        });
        html += `<text class="ev-lbl" x="${px(60).toFixed(1)}" y="${(py(75.0) + 18).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#A94436" font-family="JetBrains Mono, monospace">75.0% Pop-Evo</text>`;
        html += `<text class="ev-lbl" x="${px(60).toFixed(1)}" y="${(py(50.0) + 18).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#9A5E12" font-family="JetBrains Mono, monospace">50.0% TI/MRL</text>`;
        html += `<text class="ev-lbl" x="${px(40).toFixed(1)}" y="${(py(43.75) + 18).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="#64748B" font-family="JetBrains Mono, monospace">43.8% Serial</text>`;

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
      } else {
        // COST MODE: Cumulative Evolution API Cost (USD)
        const duaCoords = DUA_PTS.map((d) => [px(d.r), py(d.cost)]);
        const tiCoords  = TIMRL_PTS.map((d) => [px(d.r), py(d.cost)]);
        const popCoords = POP_PTS.map((d) => [px(d.r), py(d.cost)]);
        const serCoords = SER_PTS.map((d) => [px(d.r), py(d.cost)]);

        const dDua = monotonePath(duaCoords);
        const dTi  = monotonePath(tiCoords);
        const dPop = monotonePath(popCoords);
        const dSer = monotonePath(serCoords);
        const dArea = `${dDua} L ${px(64).toFixed(1)} ${y1.toFixed(1)} L ${px(0).toFixed(1)} ${y1.toFixed(1)} Z`;

        html += `<path class="ev-area" d="${dArea}" fill="url(#ev-teal-grad)"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:180ms" d="${dSer}" fill="none" stroke="#94A3B8" stroke-width="1.9" stroke-linecap="round"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:120ms" d="${dPop}" fill="none" stroke="#C85A4A" stroke-width="2.3" stroke-linecap="round"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:60ms" d="${dTi}" fill="none" stroke="#C47B1E" stroke-width="2.8" stroke-dasharray="6 4" stroke-linecap="round"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:0ms" d="${dDua}" fill="none" stroke="#7C3AED" stroke-width="3.5" stroke-linecap="round"/>`;
        html += `<path class="ev-flow" pathLength="1000" d="${dDua}" fill="none" stroke="#EDE9FE" stroke-width="2.2" stroke-linecap="round"/>`;

        TIMRL_PTS.forEach((d, idx) => {
          html += `<circle class="ev-dot" style="--dot-d:${220 + idx * 100}ms" cx="${px(d.r).toFixed(1)}" cy="${py(d.cost).toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="#C47B1E" stroke-width="2.1"/>`;
        });
        POP_PTS.forEach((d, idx) => {
          html += `<circle class="ev-dot" style="--dot-d:${260 + idx * 100}ms" cx="${px(d.r).toFixed(1)}" cy="${py(d.cost).toFixed(1)}" r="3.8" fill="#FFFFFF" stroke="#C85A4A" stroke-width="1.9"/>`;
        });

        html += `<text class="ev-lbl" x="${(px(60) - 8).toFixed(1)}" y="${(py(41.32) - 10).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="#9A5E12" font-family="JetBrains Mono, monospace">${zh ? "$41.3 · TI/MRL (1.97× 费用, 0% SR)" : "$41.3 · TI/MRL (1.97× cost, 0% SR)"}</text>`;
        html += `<text class="ev-lbl" x="${(px(60) + 4).toFixed(1)}" y="${(py(17.84) + 18).toFixed(1)}" text-anchor="end" font-size="10.8" font-weight="600" fill="#A94436" font-family="JetBrains Mono, monospace">$17.8 Pop-Evo (0% SR)</text>`;
        html += `<text class="ev-lbl" x="${(px(40) + 6).toFixed(1)}" y="${(py(16.51) - 8).toFixed(1)}" text-anchor="start" font-size="10.5" fill="#64748B" font-family="JetBrains Mono, monospace">$16.5 Serial</text>`;

        DUA_PTS.forEach((d, idx) => {
          const cx = px(d.r), cy = py(d.cost);
          const dotDelay = 200 + idx * 130;
          if (d.r === 64) {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="11" fill="#EDE9FE" fill-opacity="0.7" stroke="#7C3AED" stroke-width="1.4"/>`;
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.5" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.8"/>`;
            html += `<text class="ev-lbl" x="${(cx - 2).toFixed(1)}" y="${(cy - 14).toFixed(1)}" text-anchor="end" font-size="12.5" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">$21.0 (87.5% SR)</text>`;
          } else {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.6" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.6"/>`;
          }
          const note = zh ? d.tagZh : d.tagEn;
          html += `<rect class="ev-hit" data-r="${d.r}" data-x="${cx.toFixed(1)}" data-tv="Cost $${d.cost.toFixed(2)} · SR ${d.sr.toFixed(1)}%" data-tl="DUA-Evo · ${d.r === 0 ? "v0 (0 rollouts)" : `@${d.r} rollouts`}" data-tc="#7C3AED" data-tn="${note}" x="${(cx - 38).toFixed(1)}" y="${y0}" width="76" height="${y1 - y0}" fill="transparent" style="cursor:crosshair"/>`;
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
     ANIMATED INTERACTIVE THREE-LAYER BILATERAL COMMUNICATION PROTOCOL
     Full-Width Spacious 3-Scene Studio (L1 -> L2 <-> L3) · 60fps Animated
     ------------------------------------------------------------------------ */
  function setupProtocolFlow() {
    const shell = document.getElementById("protocol-card");
    const svg = document.getElementById("proto-svg");
    const tabs = Array.from(document.querySelectorAll("[data-pmode]"));
    const stats = Array.from(document.querySelectorAll("[data-pstat]"));
    const autoBtn = document.getElementById("proto-auto");
    const conn12 = document.getElementById("pconn-12");
    const conn23 = document.getElementById("pconn-23");
    if (!svg || !tabs.length) return;

    const ORDER = ["l1", "l2", "l3"];
    let mode = "l1";
    let playing = true;
    let timer = null;

    function setMode(next, resetTimer) {
      if (ORDER.indexOf(next) < 0) return;
      mode = next;
      render();
      if (resetTimer && playing) schedule();
    }

    function render() {
      const zh = isZh();
      const isL1 = mode === "l1";
      const isL2 = mode === "l2";
      const isL3 = mode === "l3";

      tabs.forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-pmode") === mode)));
      stats.forEach((s) => s.classList.toggle("is-lit", s.getAttribute("data-pstat") === mode));
      if (shell) shell.classList.toggle("is-paused", !playing);
      if (conn12) conn12.className = "proto-flow-conn" + (isL1 || isL2 ? " lit" : "");
      if (conn23) conn23.className = "proto-flow-conn" + (isL3 ? " lit-am" : "");
      if (autoBtn) autoBtn.textContent = playing ? (zh ? "暂停轮播" : "Pause") : (zh ? "自动演示" : "Play");

      const defs = `
        <defs>
          <linearGradient id="pf-grad-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#2563EB"/><stop offset="100%" stop-color="#4F46E5"/>
          </linearGradient>
          <linearGradient id="pf-grad-v" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#7C3AED"/><stop offset="100%" stop-color="#4F46E5"/>
          </linearGradient>
          <linearGradient id="pf-grad-a" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
          <linearGradient id="pf-can-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#475569"/><stop offset="35%" stop-color="#94A3B8"/>
            <stop offset="70%" stop-color="#64748B"/><stop offset="100%" stop-color="#334155"/>
          </linearGradient>
          <filter id="pf-glow-b" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="pf-glow-v" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="pf-glow-a" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
      `;

      let scene = "";

      if (isL1) {
        // ====================================================================
        // SCENE L1 (960x304): ROLE-PRIVATE SENSORY BOTTLENECK (WHAT)
        // ====================================================================
        const s = zh
          ? {
              ffSens: "四指私有感知（仅四指可见）",
              thSens: "拇指私有感知（仅拇指可见）",
              tac: "触觉", jnt: "关节状态", vis: "掩码视觉",
              ffTac: "12 通道力", ffJnt: "16 关节角", ffVis: "仅显四指",
              thTac: "3 通道力", thJnt: "5 关节角", thVis: "仅显拇指",
              iso: "⊘ 原始触觉 / 关节 / 掩码视觉严格隔离 · 绝不跨角色广播",
              priv: "私有注入",
              ffLLM: "四指 LLM", ffSub: "包络 · 展指 · 负载均衡",
              thLLM: "拇指 LLM", thSub: "对掌 · 腕部 SE(3) 位姿",
              msgH: "压缩语义消息",
              msg1: "接触信念标签", msg2: "有界增量反提议",
              impEy: "上下文与开销收益",
              impSub: "单回合 Token 消耗",
              bar1: "全程广播 / 全量校验", bar2: "L1 私有感知瓶颈",
              impBadge: "5.2× 单位 Token 成功率",
              impFoot: "0 字节原始感知跨角色泄露"
            }
          : {
              ffSens: "Four-Finger Private Sensing",
              thSens: "Thumb Private Sensing",
              tac: "Tactile", jnt: "Joints", vis: "Visual",
              ffTac: "12 sensors", ffJnt: "16 joints", ffVis: "4F masked",
              thTac: "3 sensors", thJnt: "5 joints", thVis: "Thumb only",
              iso: "⊘ Raw Sensory Streams Strictly Isolated · Never Cross Roles",
              priv: "Private",
              ffLLM: "4-Finger LLM", ffSub: "Enclosure · Spread · Load",
              thLLM: "Thumb LLM", thSub: "Opposition · Wrist SE(3)",
              msgH: "Compressed Msg",
              msg1: "Semantic Belief Tag", msg2: "Bounded Δ Proposal",
              impEy: "TOKEN &amp; CONTEXT IMPACT",
              impSub: "Episode Token Budget",
              bar1: "Always-On Context", bar2: "L1 Bottleneck",
              impBadge: "5.2× Higher SR / 100k Tok",
              impFoot: "0 Raw Cross-Role Broadcast"
            };

        scene = `
          <g class="pf-scene-root">
            <!-- LEFT TOP: Four-Finger Private Tri-Modal Sensing -->
            <rect x="18" y="16" width="356" height="112" rx="16" fill="#F6F8FF" stroke="#C7D2FE" stroke-width="1.4"/>
            <text x="34" y="38" font-size="12.5" font-weight="700" fill="#312E81" font-family="Space Grotesk, sans-serif">${s.ffSens}</text>

            <!-- Tile 1: 4F Tactile (Live Equalizer) -->
            <rect x="30" y="48" width="106" height="68" rx="11" fill="#FFFFFF" stroke="#E0E7FF" stroke-width="1.1"/>
            <g>
              <rect class="pf-bar-live pf-eq-1" x="62" y="62" width="7.5" height="22" rx="3.2" fill="#4F46E5"/>
              <rect class="pf-bar-live pf-eq-2" x="73" y="56" width="7.5" height="28" rx="3.2" fill="#3B82F6"/>
              <rect class="pf-bar-live pf-eq-3" x="84" y="60" width="7.5" height="24" rx="3.2" fill="#6366F1"/>
              <rect class="pf-bar-live pf-eq-1" x="95" y="66" width="7.5" height="18" rx="3.2" fill="#818CF8"/>
            </g>
            <text x="83" y="99" text-anchor="middle" font-size="10.8" font-weight="700" fill="#312E81" font-family="Inter, sans-serif">${s.tac}</text>
            <text x="83" y="111.5" text-anchor="middle" font-size="9.4" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.ffTac}</text>

            <!-- Tile 2: 4F Joints -->
            <rect x="143" y="48" width="106" height="68" rx="11" fill="#FFFFFF" stroke="#E0E7FF" stroke-width="1.1"/>
            <g stroke="#4F46E5" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M 173 78 L 188 62 L 204 61 L 217 72"/>
              <circle cx="173" cy="78" r="3.4" fill="#FFFFFF"/>
              <circle cx="188" cy="62" r="3.4" fill="#FFFFFF"/>
              <circle cx="204" cy="61" r="3.4" fill="#FFFFFF"/>
              <circle cx="217" cy="72" r="3.4" fill="#4F46E5"/>
            </g>
            <text x="196" y="99" text-anchor="middle" font-size="10.8" font-weight="700" fill="#312E81" font-family="Inter, sans-serif">${s.jnt}</text>
            <text x="196" y="111.5" text-anchor="middle" font-size="9.4" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.ffJnt}</text>

            <!-- Tile 3: 4F Masked Visual -->
            <rect x="256" y="48" width="106" height="68" rx="11" fill="#FFFFFF" stroke="#E0E7FF" stroke-width="1.1"/>
            <g>
              <rect x="287" y="57" width="44" height="28" rx="5" fill="#F8FAFC" stroke="#64748B" stroke-width="1.3"/>
              <rect x="288.5" y="58.5" width="14" height="25" rx="3" fill="#CBD5E1"/>
              <line x1="303" y1="59" x2="303" y2="83" stroke="#94A3B8" stroke-width="1" stroke-dasharray="2 2"/>
              <circle cx="311" cy="66" r="2.7" fill="#4F46E5"/>
              <circle cx="318" cy="64" r="2.7" fill="#4F46E5"/>
              <circle cx="324" cy="67" r="2.7" fill="#4F46E5"/>
              <circle cx="317" cy="76" r="2.7" fill="#6366F1"/>
            </g>
            <text x="309" y="99" text-anchor="middle" font-size="10.8" font-weight="700" fill="#312E81" font-family="Inter, sans-serif">${s.vis}</text>
            <text x="309" y="111.5" text-anchor="middle" font-size="9.4" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.ffVis}</text>

            <!-- CENTER FULL-SPAN ISOLATION BARRIER -->
            <g class="pf-iso-pulse">
              <line x1="18" y1="152" x2="32" y2="152" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="4 3"/>
              <line x1="360" y1="152" x2="374" y2="152" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="4 3"/>
              <rect x="34" y="139" width="324" height="26" rx="13" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.2"/>
              <text x="196" y="155.5" text-anchor="middle" font-size="10.4" font-weight="700" fill="#B91C1C" font-family="Inter, sans-serif">${s.iso}</text>
            </g>

            <!-- LEFT BOTTOM: Thumb Private Tri-Modal Sensing -->
            <rect x="18" y="176" width="356" height="112" rx="16" fill="#FFF8F3" stroke="#FED7AA" stroke-width="1.4"/>
            <text x="34" y="198" font-size="12.5" font-weight="700" fill="#9A3412" font-family="Space Grotesk, sans-serif">${s.thSens}</text>

            <!-- Tile 1: Thumb Tactile -->
            <rect x="30" y="208" width="106" height="68" rx="11" fill="#FFFFFF" stroke="#FFEDD5" stroke-width="1.1"/>
            <g>
              <rect class="pf-bar-live pf-eq-2" x="72" y="216" width="18" height="8" rx="3.5" fill="#C2410C"/>
              <rect class="pf-bar-live pf-eq-1" x="75" y="226" width="18" height="8" rx="3.5" fill="#EA580C"/>
              <rect class="pf-bar-live pf-eq-3" x="78" y="236" width="18" height="8" rx="3.5" fill="#FB923C"/>
            </g>
            <text x="83" y="259" text-anchor="middle" font-size="10.8" font-weight="700" fill="#9A3412" font-family="Inter, sans-serif">${s.tac}</text>
            <text x="83" y="271.5" text-anchor="middle" font-size="9.4" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.thTac}</text>

            <!-- Tile 2: Thumb Joints -->
            <rect x="143" y="208" width="106" height="68" rx="11" fill="#FFFFFF" stroke="#FFEDD5" stroke-width="1.1"/>
            <g stroke="#EA580C" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
              <path d="M 176 240 L 195 224 L 216 221"/>
              <circle cx="176" cy="240" r="3.4" fill="#FFFFFF"/>
              <circle cx="195" cy="224" r="3.4" fill="#FFFFFF"/>
              <circle cx="216" cy="221" r="3.4" fill="#EA580C"/>
            </g>
            <text x="196" y="259" text-anchor="middle" font-size="10.8" font-weight="700" fill="#9A3412" font-family="Inter, sans-serif">${s.jnt}</text>
            <text x="196" y="271.5" text-anchor="middle" font-size="9.4" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.thJnt}</text>

            <!-- Tile 3: Thumb Masked Visual -->
            <rect x="256" y="208" width="106" height="68" rx="11" fill="#FFFFFF" stroke="#FFEDD5" stroke-width="1.1"/>
            <g>
              <rect x="287" y="217" width="44" height="28" rx="5" fill="#F8FAFC" stroke="#64748B" stroke-width="1.3"/>
              <rect x="307" y="218.5" width="22.5" height="25" rx="3" fill="#CBD5E1"/>
              <line x1="306" y1="219" x2="306" y2="243" stroke="#94A3B8" stroke-width="1" stroke-dasharray="2 2"/>
              <circle cx="297" cy="231" r="5.5" fill="rgba(234,88,12,.18)" stroke="#FB923C" stroke-width="1"/>
              <circle cx="297" cy="231" r="3.1" fill="#EA580C"/>
            </g>
            <text x="309" y="259" text-anchor="middle" font-size="10.8" font-weight="700" fill="#9A3412" font-family="Inter, sans-serif">${s.vis}</text>
            <text x="309" y="271.5" text-anchor="middle" font-size="9.4" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.thVis}</text>

            <!-- PRIVATE INJECTION FLOW ARROWS -->
            <path d="M 374 72 L 440 72" fill="none" stroke="#E0E7FF" stroke-width="6" stroke-linecap="round"/>
            <path d="M 374 72 L 440 72" fill="none" stroke="url(#pf-grad-b)" stroke-width="2.4" stroke-linecap="round" class="pf-dash"/>
            <polygon points="444,72 435,66.5 435,77.5" fill="#4F46E5"/>
            <text x="408" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#4F46E5" font-family="Inter, sans-serif">${s.priv}</text>
            <circle r="4.5" fill="#4F46E5" filter="url(#pf-glow-b)">
              <animateMotion dur="1.15s" repeatCount="indefinite" path="M 376 72 L 438 72"/>
            </circle>

            <path d="M 374 232 L 440 232" fill="none" stroke="#FFEDD5" stroke-width="6" stroke-linecap="round"/>
            <path d="M 374 232 L 440 232" fill="none" stroke="url(#pf-grad-a)" stroke-width="2.4" stroke-linecap="round" class="pf-dash"/>
            <polygon points="444,232 435,226.5 435,237.5" fill="#EA580C"/>
            <text x="408" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="#EA580C" font-family="Inter, sans-serif">${s.priv}</text>
            <circle r="4.5" fill="#EA580C" filter="url(#pf-glow-a)">
              <animateMotion dur="1.15s" begin="0.45s" repeatCount="indefinite" path="M 376 232 L 438 232"/>
            </circle>

            <!-- CENTER-RIGHT: 4-Finger LLM & Thumb LLM + Spacious Bilateral Compressed Msg -->
            <rect x="446" y="18" width="234" height="72" rx="15" fill="#EEF2FF" stroke="#818CF8" stroke-width="1.6"/>
            <text x="563" y="48" text-anchor="middle" font-size="15.5" font-weight="700" fill="#312E81" font-family="Space Grotesk, sans-serif">${s.ffLLM}</text>
            <text x="563" y="71" text-anchor="middle" font-size="11" font-weight="500" fill="#4338CA" font-family="Inter, sans-serif">${s.ffSub}</text>

            <rect x="446" y="214" width="234" height="72" rx="15" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.6"/>
            <text x="563" y="244" text-anchor="middle" font-size="15.5" font-weight="700" fill="#9A3412" font-family="Space Grotesk, sans-serif">${s.thLLM}</text>
            <text x="563" y="267" text-anchor="middle" font-size="11" font-weight="500" fill="#C2410C" font-family="Inter, sans-serif">${s.thSub}</text>

            <!-- Unobstructed Bilateral Semantic Channel Arrows (left) + Clear Message Card (right) -->
            <path d="M 474 90 L 474 208" fill="none" stroke="#4F46E5" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="474,213 469,204 479,204" fill="#4F46E5"/>
            <circle r="4.3" fill="#4F46E5" filter="url(#pf-glow-b)">
              <animateMotion dur="1.45s" repeatCount="indefinite" path="M 474 93 L 474 206"/>
            </circle>

            <path d="M 498 214 L 498 96" fill="none" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="498,91 493,100 503,100" fill="#EA580C"/>
            <circle r="4.3" fill="#EA580C" filter="url(#pf-glow-a)">
              <animateMotion dur="1.45s" begin="0.72s" repeatCount="indefinite" path="M 498 211 L 498 98"/>
            </circle>

            <line x1="498" y1="152" x2="516" y2="152" stroke="#A78BFA" stroke-width="1.6" stroke-dasharray="3 3"/>
            <circle cx="516" cy="152" r="2.6" fill="#7C3AED"/>

            <rect x="516" y="109" width="164" height="86" rx="13" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.4"/>
            <text x="598" y="131" text-anchor="middle" font-size="11.8" font-weight="700" fill="#5B21B6" font-family="Space Grotesk, sans-serif">${s.msgH}</text>
            <rect x="528" y="141" width="140" height="20" rx="6" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="0.9"/>
            <text x="598" y="154.5" text-anchor="middle" font-size="9.8" font-weight="600" fill="#5B21B6" font-family="Inter, sans-serif">${s.msg1}</text>
            <rect x="528" y="166" width="140" height="20" rx="6" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="0.9"/>
            <text x="598" y="179.5" text-anchor="middle" font-size="9.8" font-weight="600" fill="#3730A3" font-family="Inter, sans-serif">${s.msg2}</text>

            <!-- Connector to Impact Card -->
            <path d="M 680 152 L 704 152" fill="none" stroke="#A78BFA" stroke-width="2" stroke-dasharray="4 4"/>
            <polygon points="706,152 699,147.5 699,156.5" fill="#7C3AED"/>

            <!-- FAR RIGHT: Token Savings & Efficiency Card -->
            <rect x="708" y="18" width="234" height="268" rx="16" fill="#FAF8FF" stroke="#DDD6FE" stroke-width="1.4"/>
            <text x="726" y="42" font-size="9.8" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">${s.impEy}</text>
            <text x="726" y="84" font-size="31" font-weight="700" fill="#4F46E5" font-family="Space Grotesk, sans-serif">−55.5%</text>
            <text x="726" y="106" font-size="12" font-weight="600" fill="#334155" font-family="Inter, sans-serif">${s.impSub}</text>

            <!-- Animated Bar Comparison -->
            <text x="726" y="138" font-size="10.2" font-weight="600" fill="#64748B" font-family="Inter, sans-serif">${s.bar1}</text>
            <text x="924" y="138" text-anchor="end" font-size="10.2" font-weight="600" fill="#64748B" font-family="JetBrains Mono, monospace">495.5k</text>
            <rect x="726" y="145" width="198" height="12" rx="6" fill="#E2E8F0"/>
            <rect class="pf-bar-grow" x="726" y="145" width="198" height="12" rx="6" fill="#94A3B8"/>

            <text x="726" y="181" font-size="10.5" font-weight="700" fill="#312E81" font-family="Inter, sans-serif">${s.bar2}</text>
            <text x="924" y="181" text-anchor="end" font-size="10.8" font-weight="700" fill="#4F46E5" font-family="JetBrains Mono, monospace">220.6k</text>
            <rect x="726" y="188" width="198" height="12" rx="6" fill="#E0E7FF"/>
            <rect class="pf-bar-grow" x="726" y="188" width="88" height="12" rx="6" fill="url(#pf-grad-b)"/>

            <rect x="726" y="220" width="198" height="28" rx="9" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="1"/>
            <text x="825" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3730A3" font-family="Inter, sans-serif">${s.impBadge}</text>
            <text x="825" y="269" text-anchor="middle" font-size="10" font-weight="600" fill="#64748B" font-family="Inter, sans-serif">${s.impFoot}</text>
          </g>
        `;
      } else if (isL2) {
        // ====================================================================
        // SCENE L2 (960x304): EVENT-TRIGGERED ZERO-LLM FAST PATH (WHEN)
        // ====================================================================
        const s = zh
          ? {
              camTitle: "抬前实时触觉遥测",
              thLbl: "拇指 (1)", ffLbl: "四指 (4)",
              camFoot: "7 类触觉检查全部达标 · 1.74 s ✓",
              gateH: "确定性抬前触觉门控",
              gateS: "零大模型调用 · 7 类物理规则瞬时核验",
              r1: "拇指对掌接触力处于安全区间",
              r2: "四指包络受力均衡、无单指过载",
              r3: "无非活动手指碰撞或单侧推偏",
              r4: "物体零滑移、零倾倒偏移",
              gateDec: "异常集合 V = ∅ → 零开销放行",
              fastH: "直接提拉",
              fastSub: "零大模型 · 1.74 s 瞬时放行",
              fastPill: "单次抓取提速 2.4×（14.24 s vs. 33.68 s）",
              cmpH: "稳固抓取误干预对比（避免过度干预）",
              cmp1: "DUA-Evo 快速通道", cmp1r: "0% 误干预 → 83.0% SR",
              cmp2: "全程 LLM 校验", cmp2r: "26.7% 误干预 → 36.0% SR"
            }
          : {
              camTitle: "Live Pre-Lift Telemetry",
              thLbl: "THUMB (1)", ffLbl: "4-FING (4)",
              camFoot: "All 7 Tactile Checks Passed · 1.74 s ✓",
              gateH: "Deterministic Pre-Lift Gate",
              gateS: "Zero LLM Calls · 7 Physical Rules",
              r1: "Thumb opposition force in safe band",
              r2: "Four-finger load balanced &amp; safe",
              r3: "No idle-finger collision or push",
              r4: "Zero object slip or tilt motion",
              gateDec: "Violations V = ∅ → Fast Path",
              fastH: "Direct Lift",
              fastSub: "0 Extra LLM · 1.74 s Check",
              fastPill: "2.4× Faster per Grasp (14.24 s vs. 33.68 s)",
              cmpH: "False Intervention on Clean Grasps",
              cmp1: "DUA-Evo Fast Path", cmp1r: "0% → 83.0% SR",
              cmp2: "Always-On LLM", cmp2r: "26.7% → 36.0% SR"
            };

        scene = `
          <g class="pf-scene-root">
            <!-- LEFT: Dark Obsidian Live 60fps Hand Grasping Can Demo -->
            <rect x="18" y="16" width="298" height="272" rx="18" fill="#0F172A" stroke="#7C3AED" stroke-width="2"/>
            <text x="36" y="42" font-size="13" font-weight="700" fill="#FFFFFF" font-family="Space Grotesk, sans-serif">${s.camTitle}</text>
            <text x="300" y="41" text-anchor="end" font-size="9.5" font-weight="700" fill="#C4B5FD" font-family="JetBrains Mono, monospace">100 Hz</text>

            <!-- Hand + Can centered at cx = 124, tabletop y = 204 -->
            <g>
              <line x1="64" y1="204" x2="184" y2="204" stroke="#334155" stroke-width="1.6" stroke-dasharray="4 3"/>
              <ellipse class="pf-grasp-shadow" cx="124" cy="204" rx="22" ry="4" fill="#020617" opacity="0.68"/>

              <g class="pf-grasp-lift">
                <rect x="106" y="150" width="36" height="53" rx="5" fill="url(#pf-can-grad)" stroke="#94A3B8" stroke-width="1.2"/>
                <rect x="107" y="165" width="34" height="19" fill="rgba(139,92,246,.36)"/>
                <ellipse cx="124" cy="152" rx="18" ry="4.4" fill="#CBD5E1" stroke="#94A3B8" stroke-width="1"/>
              </g>

              <g class="pf-grasp-lift">
                <rect x="113" y="101" width="22" height="12" rx="4" fill="#1E293B" stroke="#475569" stroke-width="1.2"/>
                <rect x="92" y="110" width="64" height="18" rx="8.5" fill="#1E293B" stroke="#64748B" stroke-width="1.3"/>
                <text x="124" y="122" text-anchor="middle" font-size="8.5" font-weight="700" fill="#C4B5FD" font-family="JetBrains Mono, monospace">T / 4F</text>

                <!-- Opposing Thumb (origin 96, 122) -->
                <g class="pf-thumb-fast">
                  <path d="M 96 122 L 84 152 L 101 172" fill="none" stroke="#A78BFA" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M 96 122 L 84 152 L 101 172" fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="84" cy="152" r="3.6" fill="#334155" stroke="#A78BFA" stroke-width="1.1"/>
                  <circle class="pf-pulse-ring" cx="103" cy="172" r="6.5" fill="none" stroke="#C4B5FD" stroke-width="1.6"/>
                  <circle cx="103" cy="172" r="4.8" fill="#C4B5FD" filter="url(#pf-glow-v)"/>
                </g>

                <!-- 4-Finger Enclosure (origin 152, 122) -->
                <g class="pf-fingers-fast">
                  <path d="M 152 122 L 164 152 L 147 181" fill="none" stroke="#6366F1" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M 152 122 L 164 152 L 147 181" fill="none" stroke="#1E293B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="164" cy="152" r="3.8" fill="#334155" stroke="#818CF8" stroke-width="1.1"/>
                  <circle class="pf-pulse-ring" cx="145" cy="169" r="6.8" fill="none" stroke="#818CF8" stroke-width="1.4"/>
                  <circle cx="145" cy="155" r="3.1" fill="#818CF8"/>
                  <circle cx="145" cy="164" r="3.1" fill="#818CF8"/>
                  <circle cx="145" cy="173" r="3.1" fill="#818CF8"/>
                  <circle cx="145" cy="182" r="2.9" fill="#818CF8"/>
                </g>
              </g>

              <g class="pf-lift-cue">
                <path d="M 62 184 L 62 158 M 57 165 L 62 158 L 67 165" fill="none" stroke="#A78BFA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </g>

              <!-- Live Force Readout Badges -->
              <rect x="200" y="108" width="100" height="44" rx="10" fill="rgba(139,92,246,.20)" stroke="#A78BFA" stroke-width="1.1"/>
              <text x="212" y="124" font-size="8.8" font-weight="700" fill="#C4B5FD" font-family="JetBrains Mono, monospace">${s.thLbl}</text>
              <text x="212" y="143" font-size="13.5" font-weight="700" fill="#F5F3FF" font-family="JetBrains Mono, monospace">2.1 N ✓</text>

              <rect x="200" y="160" width="100" height="44" rx="10" fill="rgba(129,140,248,.16)" stroke="#6366F1" stroke-width="1.1"/>
              <text x="212" y="176" font-size="8.8" font-weight="700" fill="#A5B4FC" font-family="JetBrains Mono, monospace">${s.ffLbl}</text>
              <text x="212" y="195" font-size="13.5" font-weight="700" fill="#EEF2FF" font-family="JetBrains Mono, monospace">4.8 N ✓</text>
            </g>

            <!-- Bottom Status Pill inside Obsidian Console -->
            <rect x="34" y="238" width="266" height="32" rx="10" fill="rgba(124,58,237,.32)" stroke="#A78BFA" stroke-width="1.1"/>
            <text x="167" y="258" text-anchor="middle" font-size="10.8" font-weight="700" fill="#EDE9FE" font-family="Inter, sans-serif">${s.camFoot}</text>

            <!-- CONNECTOR 1 -> 2 -->
            <path d="M 316 152 L 350 152" fill="none" stroke="#EDE9FE" stroke-width="6" stroke-linecap="round"/>
            <path d="M 316 152 L 350 152" fill="none" stroke="url(#pf-grad-v)" stroke-width="2.6" stroke-linecap="round" class="pf-dash"/>
            <polygon points="353,152 344,146.5 344,157.5" fill="#7C3AED"/>
            <circle r="4.6" fill="#7C3AED" filter="url(#pf-glow-v)">
              <animateMotion dur="1.1s" repeatCount="indefinite" path="M 318 152 L 348 152"/>
            </circle>

            <!-- CENTER: Deterministic 7-Rule Pre-Lift Gate -->
            <rect x="354" y="16" width="266" height="272" rx="18" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.5"/>
            <text x="372" y="42" font-size="14.5" font-weight="700" fill="#0F172A" font-family="Space Grotesk, sans-serif">${s.gateH}</text>
            <text x="372" y="61" font-size="10.5" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.gateS}</text>

            ${[
              { y: 80, txt: s.r1, cls: "pf-chk-1" },
              { y: 118, txt: s.r2, cls: "pf-chk-2" },
              { y: 156, txt: s.r3, cls: "pf-chk-3" },
              { y: 194, txt: s.r4, cls: "pf-chk-4" }
            ].map((row) => `
              <rect x="368" y="${row.y}" width="238" height="30" rx="9" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
              <g class="${row.cls}">
                <circle cx="385" cy="${row.y + 15}" r="8.5" fill="#DCFCE7" stroke="#22C55E" stroke-width="1.1"/>
                <path d="M 381 ${row.y + 15} L 384 ${row.y + 18} L 390 ${row.y + 11.5}" fill="none" stroke="#15803D" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
              <text x="401" y="${row.y + 18.8}" font-size="10.4" font-weight="600" fill="#1E293B" font-family="Inter, sans-serif">${row.txt}</text>
            `).join("")}

            <rect x="368" y="238" width="238" height="32" rx="10" fill="#F5F3FF" stroke="#C4B5FD" stroke-width="1.1"/>
            <text x="487" y="258" text-anchor="middle" font-size="11" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, Inter, sans-serif">${s.gateDec}</text>

            <!-- BRANCHING RAILS TO RIGHT -->
            <path d="M 620 112 C 640 112, 640 92, 660 92" fill="none" stroke="#EDE9FE" stroke-width="6.5" stroke-linecap="round"/>
            <path d="M 620 112 C 640 112, 640 92, 660 92" fill="none" stroke="url(#pf-grad-v)" stroke-width="2.8" stroke-linecap="round" class="pf-dash"/>
            <polygon points="663,92 654,86.5 654,97.5" fill="#7C3AED"/>
            <circle r="5" fill="#7C3AED" filter="url(#pf-glow-v)">
              <animateMotion dur="1.05s" repeatCount="indefinite" path="M 622 112 C 640 112, 640 92, 659 92"/>
            </circle>

            <!-- Subtle inactive anomaly branch cue (clean 2-line stack in gap) -->
            <path d="M 620 210 C 640 210, 640 230, 660 230" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 4"/>
            <text x="642" y="248" text-anchor="middle" font-size="8.6" font-weight="700" fill="#94A3B8" font-family="JetBrains Mono, sans-serif">14.6%</text>
            <text x="642" y="260" text-anchor="middle" font-size="8.6" font-weight="700" fill="#94A3B8" font-family="JetBrains Mono, sans-serif">→ L3</text>

            <!-- RIGHT TOP: 85.4% Fast Path Hero Card -->
            <rect x="664" y="16" width="278" height="148" rx="18" fill="#FAF5FF" stroke="#7C3AED" stroke-width="2"/>
            <text x="684" y="53" font-size="30" font-weight="700" fill="#5B21B6" font-family="Space Grotesk, sans-serif">85.4%</text>
            <text x="684" y="76" font-size="15" font-weight="700" fill="#0F172A" font-family="Space Grotesk, sans-serif">${s.fastH}</text>
            <text x="684" y="96" font-size="11" font-weight="600" fill="#4338CA" font-family="Inter, sans-serif">${s.fastSub}</text>

            <!-- Animated Rising Lift Icon -->
            <g transform="translate(874, 30)">
              <rect x="0" y="0" width="50" height="66" rx="13" fill="#EDE9FE"/>
              <line x1="12" y1="54" x2="38" y2="54" stroke="#A78BFA" stroke-width="2.2" stroke-linecap="round"/>
              <g class="pf-lift-anim">
                <rect x="15" y="25" width="20" height="19" rx="5" fill="#7C3AED"/>
                <path d="M 25 20 L 25 9 M 20 14 L 25 9 L 30 14" fill="none" stroke="#5B21B6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
            </g>

            <rect x="684" y="114" width="240" height="32" rx="10" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1"/>
            <text x="804" y="134" text-anchor="middle" font-size="10.2" font-weight="600" fill="#475569" font-family="Inter, sans-serif">${s.fastPill}</text>

            <!-- RIGHT BOTTOM: Anti-Over-Intervention Proof Card -->
            <rect x="664" y="176" width="278" height="112" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.3"/>
            <text x="682" y="199" font-size="11" font-weight="700" fill="#334155" font-family="Inter, sans-serif">${s.cmpH}</text>

            <text x="682" y="222" font-size="10.2" font-weight="700" fill="#5B21B6" font-family="Inter, sans-serif">${s.cmp1}</text>
            <text x="924" y="222" text-anchor="end" font-size="10.2" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, Inter, sans-serif">${s.cmp1r}</text>
            <rect x="682" y="228" width="242" height="9" rx="4.5" fill="#EDE9FE"/>
            <rect x="682" y="228" width="10" height="9" rx="4.5" fill="#7C3AED"/>

            <text x="682" y="256" font-size="10.2" font-weight="600" fill="#64748B" font-family="Inter, sans-serif">${s.cmp2}</text>
            <text x="924" y="256" text-anchor="end" font-size="10.2" font-weight="600" fill="#C2410C" font-family="JetBrains Mono, Inter, sans-serif">${s.cmp2r}</text>
            <rect x="682" y="262" width="242" height="9" rx="4.5" fill="#FFEDD5"/>
            <rect class="pf-bar-grow" x="682" y="262" width="142" height="9" rx="4.5" fill="#EA580C"/>
          </g>
        `;
      } else {
        // ====================================================================
        // SCENE L3 (960x304): SAFETY-ORDERED CONSENSUS & ASYMMETRIC SYNTHESIS (HOW)
        // ====================================================================
        const s = zh
          ? {
              alH: "异常捕获 · 拦截提拉",
              thLbl: "拇指 (1)", ffLbl: "四指 (4)",
              alFoot: "14.6% 真实异常 · 立即唤醒 L3",
              wake: "唤醒 L3",
              vetoH: "安全优先序一票否决",
              vetoS: "更保守的安全动作永远占优",
              fVoteK: "四指 LLM 投票", fVoteV: "复夹 Reclamp",
              tVoteK: "拇指 LLM 投票", tVoteV: "重定位 Repos.",
              v1: "中止", v2: "重定位 ✓", v3: "复夹", v4: "提拉",
              vetoNoteH: "单边安全否决权",
              vetoNoteS: "任一角色均可阻断危险强提 · 0 次危险提拉",
              asymH: "非对称跨角色合成",
              asymS: "四指触觉线索驱动拇指腕部重定位",
              cueH: "四指方向线索", cueS: "Δ径向 · Δ深度",
              ownH: "拇指 SE(3)", ownS: "腕部姿态主导",
              trH: "信赖域安全投影", trS: "有界局部修正",
              trBadge: "67.4% 异常成功恢复 ✓",
              retryTxt: "至多 1 次有界重定位 → 返回 L2 零大模型确定性复核"
            }
          : {
              alH: "Anomaly Caught Pre-Lift",
              thLbl: "THUMB (1)", ffLbl: "4-FING (4)",
              alFoot: "14.6% Real Anomaly · Lift Halted!",
              wake: "Wake L3",
              vetoH: "Safety-Ordered Consensus",
              vetoS: "Most Conservative Vote Always Wins",
              fVoteK: "4-Finger LLM", fVoteV: "Reclamp",
              tVoteK: "Thumb LLM", tVoteV: "Reposition",
              v1: "Abort", v2: "Repos. ✓", v3: "Clamp", v4: "Lift",
              vetoNoteH: "Unilateral Safety Veto",
              vetoNoteS: "Either agent blocks unsafe lift · 0 unsafe lifts",
              asymH: "Asymmetric Synthesis",
              asymS: "4-Finger Load Cue Guides Thumb Wrist",
              cueH: "4-Finger Cue", cueS: "Δradial · Δdepth",
              ownH: "Thumb SE(3)", ownS: "Wrist Authority",
              trH: "Trust-Region Pose", trS: "Safe Local Projection",
              trBadge: "67.4% Anomalies Repaired ✓",
              retryTxt: "Retry ≤ 1 Bounded Attempt → Return to L2 Zero-LLM Deterministic Re-Check"
            };

        scene = `
          <g class="pf-scene-root">
            <!-- LEFT: Dark Obsidian Anomaly Alert Console -->
            <rect x="18" y="14" width="262" height="244" rx="18" fill="#0F172A" stroke="#EA580C" stroke-width="2"/>
            <text x="34" y="39" font-size="12.8" font-weight="700" fill="#FFFFFF" font-family="Space Grotesk, sans-serif">${s.alH}</text>

            <!-- Slipping Hand + Tilting Can centered at cx = 108, tabletop y = 194 -->
            <g>
              <line x1="54" y1="194" x2="162" y2="194" stroke="#334155" stroke-width="1.5" stroke-dasharray="4 3"/>
              <ellipse cx="108" cy="194" rx="20" ry="3.5" fill="#020617" opacity="0.65"/>

              <g class="pf-can-slip">
                <rect x="92" y="144" width="32" height="49" rx="4.5" fill="url(#pf-can-grad)" stroke="#94A3B8" stroke-width="1.1"/>
                <rect x="93" y="158" width="30" height="17" fill="rgba(251,146,60,.40)"/>
                <ellipse cx="108" cy="146" rx="16" ry="4" fill="#CBD5E1" stroke="#94A3B8" stroke-width="0.9"/>
              </g>

              <g class="pf-hand-repair">
                <rect x="98" y="99" width="20" height="11" rx="3.5" fill="#1E293B" stroke="#475569" stroke-width="1.1"/>
                <rect x="79" y="107" width="58" height="16" rx="7.5" fill="#1E293B" stroke="#64748B" stroke-width="1.2"/>
                <text x="108" y="118" text-anchor="middle" font-size="7.8" font-weight="700" fill="#FDBA74" font-family="JetBrains Mono, monospace">T / 4F</text>

                <!-- Slipping Thumb (origin 82, 118) -->
                <g class="pf-thumb-slip">
                  <path d="M 82 118 L 71 146 L 87 164" fill="none" stroke="#FB923C" stroke-width="8.8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M 82 118 L 71 146 L 87 164" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="71" cy="146" r="3.2" fill="#334155" stroke="#FB923C" stroke-width="1"/>
                  <circle class="pf-pulse-warn" cx="89" cy="164" r="6.2" fill="none" stroke="#FB923C" stroke-width="2"/>
                  <circle cx="89" cy="164" r="4.5" fill="#FB923C" filter="url(#pf-glow-a)"/>
                </g>

                <!-- 4-Finger Holding (origin 134, 118) -->
                <g class="pf-fingers-rep">
                  <path d="M 134 118 L 145 146 L 130 173" fill="none" stroke="#6366F1" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M 134 118 L 145 146 L 130 173" fill="none" stroke="#1E293B" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="145" cy="146" r="3.4" fill="#334155" stroke="#818CF8" stroke-width="1"/>
                  <circle cx="128" cy="150" r="2.8" fill="#818CF8"/>
                  <circle cx="128" cy="158" r="2.8" fill="#818CF8"/>
                  <circle cx="128" cy="166" r="2.8" fill="#818CF8"/>
                  <circle cx="128" cy="174" r="2.6" fill="#818CF8"/>
                </g>
              </g>

              <g class="pf-alert-blink">
                <circle cx="52" cy="166" r="9.5" fill="#EA580C"/>
                <text x="52" y="170.5" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF" font-family="Inter, sans-serif">!</text>
              </g>

              <rect x="174" y="106" width="94" height="40" rx="9" fill="rgba(234,88,12,.25)" stroke="#FB923C" stroke-width="1.1"/>
              <text x="184" y="121" font-size="8.4" font-weight="700" fill="#FDBA74" font-family="JetBrains Mono, monospace">${s.thLbl}</text>
              <text x="184" y="138" font-size="12.8" font-weight="700" fill="#FFEDD5" font-family="JetBrains Mono, monospace">0.1 N !</text>

              <rect x="174" y="153" width="94" height="40" rx="9" fill="rgba(129,140,248,.16)" stroke="#6366F1" stroke-width="1.1"/>
              <text x="184" y="168" font-size="8.4" font-weight="700" fill="#A5B4FC" font-family="JetBrains Mono, monospace">${s.ffLbl}</text>
              <text x="184" y="185" font-size="12.8" font-weight="700" fill="#EEF2FF" font-family="JetBrains Mono, monospace">4.8 N ✓</text>
            </g>

            <rect x="30" y="213" width="238" height="30" rx="9" fill="rgba(234,88,12,.30)" stroke="#FB923C" stroke-width="1.1"/>
            <text x="149" y="232" text-anchor="middle" font-size="10.4" font-weight="700" fill="#FFEDD5" font-family="Inter, sans-serif">${s.alFoot}</text>

            <!-- CONNECTOR 1 -> 2 (Wake L3) -->
            <path d="M 280 132 L 323 132" fill="none" stroke="#FFEDD5" stroke-width="6" stroke-linecap="round"/>
            <path d="M 280 132 L 323 132" fill="none" stroke="url(#pf-grad-a)" stroke-width="2.5" stroke-linecap="round" class="pf-dash"/>
            <polygon points="326,132 317,126.5 317,137.5" fill="#DC2626"/>
            <text x="302" y="118" text-anchor="middle" font-size="9" font-weight="700" fill="#DC2626" font-family="Inter, sans-serif">${s.wake}</text>
            <circle r="4.5" fill="#EA580C" filter="url(#pf-glow-a)">
              <animateMotion dur="1.0s" repeatCount="indefinite" path="M 282 132 L 321 132"/>
            </circle>

            <!-- CENTER: Safety-Ordered Unilateral Veto -->
            <rect x="328" y="14" width="298" height="244" rx="18" fill="#FFFFFF" stroke="#FECACA" stroke-width="1.6"/>
            <text x="344" y="40" font-size="14" font-weight="700" fill="#991B1B" font-family="Space Grotesk, sans-serif">${s.vetoH}</text>
            <text x="344" y="57" font-size="10.2" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.vetoS}</text>

            <!-- Parallel Agent Votes -->
            <rect x="344" y="68" width="126" height="44" rx="10" fill="#EEF2FF" stroke="#818CF8" stroke-width="1.1"/>
            <text x="407" y="85" text-anchor="middle" font-size="9.4" font-weight="600" fill="#4338CA" font-family="Inter, sans-serif">${s.fVoteK}</text>
            <text x="407" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312E81" font-family="Space Grotesk, sans-serif">${s.fVoteV}</text>

            <rect x="484" y="68" width="126" height="44" rx="10" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.2"/>
            <text x="547" y="85" text-anchor="middle" font-size="9.4" font-weight="600" fill="#C2410C" font-family="Inter, sans-serif">${s.tVoteK}</text>
            <text x="547" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9A3412" font-family="Space Grotesk, sans-serif">${s.tVoteV}</text>

            <!-- Merge Arrows into Priority Ladder -->
            <path d="M 407 112 L 407 123 L 446 123 L 446 134" fill="none" stroke="#818CF8" stroke-width="1.8"/>
            <path d="M 547 112 L 547 123 L 446 123 L 446 134" fill="none" stroke="#EA580C" stroke-width="2.1"/>
            <polygon points="446,137 441,129 451,129" fill="#EA580C"/>

            <!-- 4-Tier Safety Priority Ladder -->
            <g>
              <rect x="342" y="140" width="53" height="30" rx="8" fill="#FEE2E2" stroke="#F87171" stroke-width="1.1"/>
              <text x="368.5" y="159" text-anchor="middle" font-size="10.2" font-weight="700" fill="#991B1B" font-family="Inter, sans-serif">${s.v1}</text>
              <text x="402.5" y="159.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626" font-family="JetBrains Mono, monospace">&gt;</text>

              <g class="pf-veto-win">
                <rect x="410" y="139" width="72" height="32" rx="8.5" fill="#EA580C" stroke="#C2410C" stroke-width="1.4"/>
                <text x="446" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF" font-family="Inter, sans-serif">${s.v2}</text>
              </g>
              <text x="489.5" y="159.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626" font-family="JetBrains Mono, monospace">&gt;</text>

              <rect x="497" y="140" width="55" height="30" rx="8" fill="#EEF2FF" stroke="#818CF8" stroke-width="1.1"/>
              <text x="524.5" y="159" text-anchor="middle" font-size="10.2" font-weight="700" fill="#3730A3" font-family="Inter, sans-serif">${s.v3}</text>
              <text x="559.5" y="159.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626" font-family="JetBrains Mono, monospace">&gt;</text>

              <rect x="567" y="140" width="45" height="30" rx="8" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1.1"/>
              <text x="589.5" y="159" text-anchor="middle" font-size="10.2" font-weight="700" fill="#065F46" font-family="Inter, sans-serif">${s.v4}</text>
            </g>

            <!-- Veto Callout Box -->
            <rect x="344" y="186" width="266" height="56" rx="12" fill="#FEF2F2" stroke="#FECACA" stroke-width="1.1"/>
            <text x="477" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991B1B" font-family="Space Grotesk, sans-serif">${s.vetoNoteH}</text>
            <text x="477" y="228" text-anchor="middle" font-size="9.8" font-weight="500" fill="#7F1D1D" font-family="Inter, sans-serif">${s.vetoNoteS}</text>

            <!-- CONNECTOR 2 -> 3 -->
            <path d="M 626 132 L 654 132" fill="none" stroke="#FFEDD5" stroke-width="6" stroke-linecap="round"/>
            <path d="M 626 132 L 654 132" fill="none" stroke="url(#pf-grad-a)" stroke-width="2.5" stroke-linecap="round" class="pf-dash"/>
            <polygon points="657,132 648,126.5 648,137.5" fill="#EA580C"/>
            <circle r="4.3" fill="#EA580C" filter="url(#pf-glow-a)">
              <animateMotion dur="1.0s" begin="0.3s" repeatCount="indefinite" path="M 628 132 L 652 132"/>
            </circle>

            <!-- RIGHT: Asymmetric Cross-Role Synthesis (F Cue -> T Trust-Region Pose) -->
            <rect x="658" y="14" width="284" height="244" rx="18" fill="#FFFBF8" stroke="#FDBA74" stroke-width="1.6"/>
            <text x="676" y="40" font-size="14" font-weight="700" fill="#9A3412" font-family="Space Grotesk, sans-serif">${s.asymH}</text>
            <text x="676" y="57" font-size="10.2" font-weight="500" fill="#64748B" font-family="Inter, sans-serif">${s.asymS}</text>

            <!-- F Cue -> T Pose Flow -->
            <rect x="674" y="68" width="106" height="50" rx="11" fill="#EEF2FF" stroke="#818CF8" stroke-width="1.2"/>
            <text x="727" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="#312E81" font-family="Space Grotesk, sans-serif">${s.cueH}</text>
            <text x="727" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4F46E5" font-family="JetBrains Mono, Inter, sans-serif">${s.cueS}</text>

            <path d="M 780 93 L 816 93" fill="none" stroke="#EA580C" stroke-width="2.2" class="pf-dash"/>
            <polygon points="819,93 811,88 811,98" fill="#EA580C"/>
            <circle r="4" fill="#4F46E5" filter="url(#pf-glow-b)">
              <animateMotion dur="1.15s" repeatCount="indefinite" path="M 782 93 L 814 93"/>
            </circle>

            <rect x="820" y="68" width="106" height="50" rx="11" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.2"/>
            <text x="873" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="#9A3412" font-family="Space Grotesk, sans-serif">${s.ownH}</text>
            <text x="873" y="106" text-anchor="middle" font-size="9.5" font-weight="600" fill="#C2410C" font-family="Inter, sans-serif">${s.ownS}</text>

            <!-- Large Trust-Region Projection Box -->
            <rect x="674" y="132" width="252" height="110" rx="14" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1.2"/>
            <g transform="translate(722, 187)">
              <circle cx="0" cy="0" r="33" fill="rgba(251,146,60,.12)" stroke="#EA580C" stroke-width="1.5" stroke-dasharray="5 3" class="pf-trust-ring"/>
              <circle cx="0" cy="0" r="19" fill="rgba(251,146,60,.10)" stroke="#FDBA74" stroke-width="1"/>
              <circle cx="-13" cy="11" r="4" fill="#94A3B8"/>
              <path d="M -10 8 L 11 -9" stroke="#EA580C" stroke-width="2.2" stroke-linecap="round"/>
              <polygon points="15,-12 7,-11 12,-5" fill="#EA580C"/>
              <circle cx="15" cy="-12" r="4.5" fill="#EA580C" filter="url(#pf-glow-a)"/>
            </g>
            <text x="843" y="164" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9A3412" font-family="Space Grotesk, sans-serif">${s.trH}</text>
            <text x="843" y="185" text-anchor="middle" font-size="10.2" font-weight="500" fill="#C2410C" font-family="Inter, sans-serif">${s.trS}</text>
            <rect x="766" y="201" width="154" height="26" rx="8" fill="#ECFDF5" stroke="#6EE7B7" stroke-width="1"/>
            <text x="843" y="218" text-anchor="middle" font-size="10" font-weight="700" fill="#15803D" font-family="Inter, sans-serif">${s.trBadge}</text>

            <!-- BOTTOM FULL-SPAN ANIMATED RETURN LOOP: L3 -> L2 -->
            <path d="M 800 258 C 800 292, 149 292, 149 263" fill="none" stroke="#EA580C" stroke-width="2.5" class="pf-dash-slow"/>
            <polygon points="149,258 143.5,268 154.5,268" fill="#EA580C"/>
            <circle r="4.8" fill="#EA580C" filter="url(#pf-glow-a)">
              <animateMotion dur="1.9s" repeatCount="indefinite" path="M 800 258 C 800 292, 149 292, 149 263"/>
            </circle>
            <circle r="3.2" fill="#FDBA74">
              <animateMotion dur="1.9s" begin="0.95s" repeatCount="indefinite" path="M 800 258 C 800 292, 149 292, 149 263"/>
            </circle>
            <rect x="264" y="274" width="432" height="24" rx="12" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.2"/>
            <text x="480" y="289.5" text-anchor="middle" font-size="10.4" font-weight="700" fill="#C2410C" font-family="Inter, sans-serif">${s.retryTxt}</text>
          </g>
        `;
      }

      svg.innerHTML = defs + scene;
    }

    function schedule() {
      if (timer) clearInterval(timer);
      if (!playing) return;
      timer = setInterval(() => {
        const idx = ORDER.indexOf(mode);
        mode = ORDER[(idx + 1) % ORDER.length];
        render();
      }, 6000);
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => setMode(btn.getAttribute("data-pmode") || "l1", true));
    });
    stats.forEach((el) => {
      el.addEventListener("click", () => setMode(el.getAttribute("data-pstat") || "l1", true));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setMode(el.getAttribute("data-pstat") || "l1", true);
        }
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
    try { localStorage.removeItem("duaevo_lang"); } catch (_) {}
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(document.body, {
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
