/* ==========================================================================
   DUA-Evo — Concentric Expanding Hero + Dynamic Vertical Bar Charts (v11)
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    tipI.style.background = el.getAttribute("data-tc") || "#0D9488";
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
     3. AUTO-PLAYING CONCENTRIC HERO MOSAIC (1 Real -> 4 Real -> 4x4 + 12 Sim)
     ======================================================================== */
  function safePlay(v) {
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }

  function setupExpandingHero() {
    const hero = document.getElementById("top");
    const mosaicStage = document.getElementById("mosaic-stage");
    const core = document.getElementById("core-2x2");
    const outer = document.getElementById("outer-4x4");
    if (!hero || !core || !outer) return;

    const coreVideos = Array.from(core.querySelectorAll("video"));
    const outerVideos = Array.from(outer.querySelectorAll("video"));
    const allVideos = [...coreVideos, ...outerVideos];

    allVideos.forEach((v) => {
      v.muted = true;
      v.defaultMuted = true;
    });

    outerVideos.forEach((v) => {
      const offset = parseFloat(v.getAttribute("data-offset") || "0");
      if (offset > 0) {
        v.addEventListener("loadedmetadata", () => {
          if (v.duration > offset + 1) v.currentTime = offset;
        }, { once: true });
      }
    });

    let heroInView = true;
    const ensureCorePlaying = (includeAll4) => {
      if (!heroInView) return;
      if (coreVideos[0] && coreVideos[0].paused) safePlay(coreVideos[0]);
      if (includeAll4) {
        for (let i = 1; i < coreVideos.length; i++) {
          if (coreVideos[i].paused) safePlay(coreVideos[i]);
        }
      }
    };
    const ensureOuterPlaying = (play) => {
      outerVideos.forEach((v) => {
        if (play && heroInView) {
          if (v.paused) safePlay(v);
        } else if (!v.paused) {
          v.pause();
        }
      });
    };

    ensureCorePlaying(true);

    const unlockOnce = () => {
      if (heroInView) coreVideos.forEach((v) => { if (v.paused) safePlay(v); });
    };
    window.addEventListener("pointerdown", unlockOnce, { once: true, passive: true });
    window.addEventListener("keydown", unlockOnce, { once: true, passive: true });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        heroInView = es[0].isIntersecting;
        if (!heroInView) {
          allVideos.forEach((v) => { if (!v.paused) v.pause(); });
        } else {
          ensureCorePlaying(true);
        }
      }, { threshold: 0.08 }).observe(hero);
    }

    const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
    const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const T_HOLD1 = 3600;
    const T_EXP1  = 5000;
    const T_HOLD2 = 9200;
    const T_EXP2  = 10800;
    const T_HOLD3 = 20800;
    const T_RESET = 22400;

    let elapsed = 0;
    let lastTs = null;

    function applyTimeline(ms) {
      let u = 0;
      let v = 0;
      if (ms <= T_HOLD1) {
        u = 0; v = 0;
      } else if (ms <= T_EXP1) {
        u = easeIO((ms - T_HOLD1) / (T_EXP1 - T_HOLD1));
        v = 0;
      } else if (ms <= T_HOLD2) {
        u = 1; v = 0;
      } else if (ms <= T_EXP2) {
        u = 1;
        v = easeIO((ms - T_HOLD2) / (T_EXP2 - T_HOLD2));
      } else if (ms <= T_HOLD3) {
        u = 1; v = 1;
      } else {
        const back = easeIO((ms - T_HOLD3) / (T_RESET - T_HOLD3));
        if (back < 0.5) {
          u = 1;
          v = 1 - easeIO(back / 0.5);
        } else {
          u = 1 - easeIO((back - 0.5) / 0.5);
          v = 0;
        }
      }

      let scaleCore = 2.0;
      let offsetPct = 0;
      if (v <= 0.0001) {
        scaleCore = 2.0 * Math.pow(0.5, u);
        offsetPct = 0;
      } else {
        scaleCore = Math.pow(0.5, v);
        offsetPct = (1.0 - scaleCore) * 50.0;
      }

      core.style.transform = `translate(${offsetPct.toFixed(4)}%, ${offsetPct.toFixed(4)}%) scale(${scaleCore.toFixed(5)})`;

      const outerOp = clamp01((v - 0.02) / 0.42);
      const showOuter = outerOp > 0.005;
      outer.style.visibility = showOuter ? "visible" : "hidden";
      outer.style.opacity = outerOp.toFixed(3);
      if (showOuter) {
        outer.style.transform = `scale(${(2.0 * scaleCore).toFixed(5)})`;
      }

      const frameOp = clamp01((u - 0.04) / 0.35);
      const coreGlow = clamp01((v - 0.15) / 0.45);
      if (mosaicStage) mosaicStage.style.setProperty("--frame-op", frameOp.toFixed(3));
      core.style.setProperty("--core-glow", coreGlow.toFixed(3));

      ensureCorePlaying(u > 0.02 || ms > T_HOLD1 - 600);
      ensureOuterPlaying(showOuter || (ms > T_HOLD2 - 500 && ms < T_HOLD3 + 600));
    }

    function loop(ts) {
      if (heroInView && !document.hidden && !reduceMotion) {
        if (lastTs !== null) {
          elapsed = (elapsed + Math.min(ts - lastTs, 80)) % T_RESET;
        }
        lastTs = ts;
        applyTimeline(elapsed);
      } else {
        lastTs = null;
      }
      requestAnimationFrame(loop);
    }

    if (reduceMotion) {
      applyTimeline(T_EXP2 + 100);
    } else {
      applyTimeline(0);
      requestAnimationFrame(loop);
    }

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
     4. 8-TASK BENCH2DEX SIMULATOR VIDEO WALL
     ======================================================================== */
  function setupSimulatorWall() {
    const gallery = document.getElementById("sim-gallery");
    const catBtns = Array.from(document.querySelectorAll("#sim-cat-filter .fpill"));
    const speedBtns = Array.from(document.querySelectorAll("#sim-speed button"));
    if (!gallery) return;

    let curCat = "all";
    let curSpeed = 1.0;

    function applyFilter(cat) {
      curCat = cat;
      catBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-fcat") === curCat)));
      gallery.querySelectorAll(".scard").forEach((card) => {
        const show = curCat === "all" || card.getAttribute("data-cat") === curCat;
        card.hidden = !show;
        const v = card.querySelector("video");
        if (v && !show) v.pause();
      });
    }

    function applySpeed(spd) {
      curSpeed = spd;
      speedBtns.forEach((b) => b.setAttribute("aria-pressed", String(parseFloat(b.getAttribute("data-spd")) === curSpeed)));
      gallery.querySelectorAll("video").forEach((v) => { v.playbackRate = curSpeed; });
    }

    function renderGallery() {
      const zh = isZh();
      gallery.innerHTML = SIM_TASKS.map((t, idx) => `
        <div class="scard" data-id="${t.id}" data-cat="${t.cat}">
          <div class="vid-tile fit-cover">
            <video class="auto-vid" src="${t.video}" poster="${t.poster}" muted loop playsinline preload="metadata"></video>
            <div class="vt-top">
              <span class="vt-tag${t.isFullShift ? " shift" : ""}">${t.isFullShift ? "FULL SHIFT" : `0${idx + 1} · ${t.rounds} ${zh ? "轮" : "rounds"}`}</span>
              <span class="vt-tag ok">${t.sr.toFixed(1)}% SR ✓</span>
            </div>
            <span class="vt-paused" hidden>${zh ? "已暂停 · 点击继续" : "PAUSED · CLICK TO PLAY"}</span>
          </div>
          <div class="scard-head">
            <b>${zh ? t.nameZh : t.name}</b>
            <span class="scard-meta">${t.sr.toFixed(1)}% vs. ${t.pyrua.toFixed(1)}%†</span>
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
      applyFilter(curCat);
      observeAutoVideos(gallery);
    }

    catBtns.forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.getAttribute("data-fcat"))));
    speedBtns.forEach((btn) => btn.addEventListener("click", () => applySpeed(parseFloat(btn.getAttribute("data-spd")) || 1.0)));

    renderGallery();
    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(renderGallery);
  }

  /* ========================================================================
     5. DYNAMIC SCROLL-TRIGGERED VERTICAL BAR CHARTS (#vchart-wrap) + TABLES
     ======================================================================== */
  const GRADS = {
    teal:  "linear-gradient(180deg, #14B8A6 0%, #0D9488 100%)",
    teal2: "linear-gradient(180deg, #2DD4BF 0%, #14B8A6 100%)",
    cyan:  "linear-gradient(180deg, #38BDF8 0%, #0284C7 100%)",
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
            { col: "#0D9488", label: zh ? "DUA-Evo (Ours · 无阶段真值)" : "DUA-Evo (Ours · 0 Stage GT)" },
            { col: "#0284C7", label: zh ? "PyRUA-Dex† (含阶段真值)" : "PyRUA-Dex† (w/ Stage GT)" },
            { col: "#94A3B8", label: "TouchWAM-preview" }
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
                  { label: "DUA-Evo", val: t.sr, dec: 1, col: "#0D9488", grad: GRADS.teal, ours: true, note: `${diff >= 0 ? "+" : ""}${diff.toFixed(1)} pp vs. PyRUA-Dex†` },
                  { label: "PyRUA-Dex†", val: t.pyrua, dec: 1, col: "#0284C7", grad: GRADS.cyan, note: zh ? "开发阶段使用仿真阶段真值" : "Uses simulator stage-level GT" },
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
                { label: "DUA-Evo", val: 74.69, dec: 2, col: "#0D9488", grad: GRADS.teal, ours: true, note: "+11.75 pp vs. PyRUA-Dex† · +19.81 pp vs. TouchWAM" },
                { label: "PyRUA-Dex†", val: 62.94, dec: 2, col: "#0284C7", grad: GRADS.cyan, note: "1,600 official Bench2Dex trials" },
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
            { col: "#0D9488", label: "DUA-Evo (Ours)" },
            { col: "#0284C7", label: "PyRUA-Dex†" },
            { col: "#EA580C", label: "TouchWAM-preview" },
            { col: "#94A3B8", label: "ME-Dex 1.5" }
          ],
          groups: shifts.map((s) => ({
            title: s.title,
            shortLabel: s.shortLabel,
            deltaLabel: `+${(s.ours - s.pyrua).toFixed(1)} pp`,
            isMean: !!s.isMean,
            bars: [
              { label: "DUA-Evo", val: s.ours, dec: 1, col: "#0D9488", grad: GRADS.teal, ours: true, note: `+${(s.ours - s.pyrua).toFixed(1)} pp vs. PyRUA-Dex†` },
              { label: "PyRUA-Dex†", val: s.pyrua, dec: 1, col: "#0284C7", grad: GRADS.cyan },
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
            { col: "#0D9488", label: zh ? "DUA-Evo 完整版" : "DUA-Evo (Full)" },
            { col: "#0284C7", label: zh ? "结构消融变体" : "Role / Evolution Ablations" },
            { col: "#EA580C", label: zh ? "校验机制消融" : "Pre-Lift Verification Ablations" }
          ],
          cards: [
            {
              title: zh ? "Q2 · 角色拆解消融（两任务均值）" : "Q2 · Role Decomposition (2-Task Mean)",
              deltaLabel: "+29.3 pp",
              bars: [
                { label: "DUA-Evo\n(Full)", flatLabel: "DUA-Evo (Full)", val: 78.8, col: "#0D9488", grad: GRADS.teal, ours: true, note: "83.0% Canned · 74.5% Baking" },
                { label: "Planner\n+ Hand", flatLabel: "Planner + Hand", val: 49.5, col: "#0284C7", grad: GRADS.cyan, note: "61.0% Canned · 38.0% Baking" },
                { label: "Single-\nAgent", flatLabel: "Single-Agent", val: 42.5, col: "#94A3B8", grad: GRADS.slate, note: "66.0% Canned · 19.0% Baking" }
              ]
            },
            {
              title: zh ? "Q2 · 提拉前校验机制（Canned Food）" : "Q2 · Pre-Lift Verification (Canned Food)",
              deltaLabel: "+31.0 pp",
              bars: [
                { label: "DUA-Evo\n(Gate)", flatLabel: "DUA-Evo (Gate)", val: 83.0, col: "#0D9488", grad: GRADS.teal, ours: true, note: "220.6k tok · 1.74 s check · 85.4% fast path" },
                { label: "w/o\nPre-Lift", flatLabel: "w/o Pre-Lift", val: 52.0, col: "#EA580C", grad: GRADS.amber, note: "318.3k tok · 39.5 calls · 48% timeout" },
                { label: "Always-On\nVLM", flatLabel: "Always-On VLM", val: 36.0, col: "#DC2626", grad: GRADS.red, note: "495.4k tok · 15.88 s check · 0% fast path" }
              ]
            },
            {
              title: zh ? "Q3 · 技能演化全任务成功率 SR (%)" : "Q3 · Skill Evolution Full-Task SR (%)",
              deltaLabel: "0% → 83.0%",
              bars: [
                { label: "DUA-Evo\n@64", flatLabel: "DUA-Evo @64", val: 83.0, col: "#0D9488", grad: GRADS.teal, ours: true, note: "92.7% LSCR · verified mastery freezing" },
                { label: "DUA-Evo\n@48", flatLabel: "DUA-Evo @48", val: 62.5, col: "#14B8A6", grad: GRADS.teal2, ours: true, note: "90.6% LSCR · matched 48-rollout budget" },
                { label: "Pop-Evo\n@60", flatLabel: "Pop-Evo @60", val: 0.0, col: "#94A3B8", grad: GRADS.slate, note: "Single-Agent + Pop-Evo: 0.0% SR / 75.0% LSCR" }
              ]
            },
            {
              title: zh ? "Q3 · 技能演化阶段完成率 LSCR (%)" : "Q3 · Skill Evolution Stage Completion (LSCR %)",
              deltaLabel: "+17.7 pp",
              bars: [
                { label: "DUA-Evo\n@64", flatLabel: "DUA-Evo @64", val: 92.7, col: "#0D9488", grad: GRADS.teal, ours: true, note: "83.0% full-task SR from single demo v0" },
                { label: "DUA-Evo\n@48", flatLabel: "DUA-Evo @48", val: 90.6, col: "#14B8A6", grad: GRADS.teal2, ours: true, note: "62.5% full-task SR at matched 48 rollouts" },
                { label: "Pop-Evo\n@60", flatLabel: "Pop-Evo @60", val: 75.0, col: "#0284C7", grad: GRADS.cyan, note: "Stalls at 0.0% full-task SR" },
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
          { col: "#EA580C", label: zh ? "单任务实测成功率 (每项 25 次)" : "Per-Task Physical SR (25 trials each)" },
          { col: "#0D9488", label: zh ? "真机总体成功率 (79 / 100)" : "Overall Physical SR (79 / 100)" }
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
              { label: "DUA-Evo", val: 79.0, dec: 1, col: "#0D9488", grad: GRADS.teal, ours: true, note: zh ? "跨位置、外观、杂物与新物体偏移" : "Across spatial, visual, clutter & novel-object shifts" }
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
    const DARK_IDS = new Set(["top", "simulator"]);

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
            <span><i class="evo-leg-ln" style="background:#0D9488"></i>${zh ? "DUA-Evo 全任务成功率 SR (Dev)" : "DUA-Evo Full-Task SR (Dev)"}</span>
            <span><i class="evo-leg-ln" style="background:#0284C7"></i>${zh ? "DUA-Evo 阶段完成率 LSCR (Dev)" : "DUA-Evo Stage LSCR (Dev)"}</span>
            <span><i class="evo-leg-ln" style="background:#EA580C"></i>${zh ? "Single-Agent + Pop-Evo (SR 始终 0%)" : "Single-Agent + Pop-Evo (0% SR)"}</span>
            <span><i class="evo-leg-ln dotted" style="--lc:#0D9488"></i>${zh ? "独立测试基准 (n=200): 83.0% SR" : "Held-Out Test (n=200): 83.0% SR"}</span>`;
        } else {
          legendEl.innerHTML = `
            <span><i class="evo-leg-ln" style="background:#0D9488"></i>${zh ? "DUA-Evo 阶段完成率 LSCR (Dev)" : "DUA-Evo LSCR (Dev)"}</span>
            <span><i class="evo-leg-ln" style="background:#EA580C"></i>${zh ? "Single-Agent + Pop-Evo (0% 全任务)" : "Single-Agent + Pop-Evo (0% full SR)"}</span>
            <span><i class="evo-leg-ln" style="background:#94A3B8"></i>Single-Agent Serial</span>
            <span><i class="evo-leg-ln dotted" style="--lc:#0D9488"></i>${zh ? "独立测试基准 (n=200): 92.7% LSCR" : "Held-Out Test (n=200): 92.7% LSCR"}</span>`;
        }
      }

      const x0 = 56, x1 = 842, y0 = 26, y1 = 232;
      const px = (r) => x0 + 18 + (r / 64) * (x1 - x0 - 44);
      const py = (v) => y1 - (v / 100) * (y1 - y0);

      let html = `
        <defs>
          <linearGradient id="ev-teal-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0D9488" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#0D9488" stop-opacity="0.01"/>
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
        html += `<text x="${x.toFixed(1)}" y="${y1 + 21}" text-anchor="middle" font-size="11.5" font-weight="${rv === 64 ? "700" : "500"}" fill="${rv === 64 ? "#0F766E" : "#64748B"}" font-family="JetBrains Mono, monospace">${rv === 0 ? "v0 (0)" : `@${rv}`}</text>`;
      });
      html += `<text x="${((x0 + x1) / 2).toFixed(1)}" y="${y1 + 42}" text-anchor="middle" font-size="12" fill="#64748B" font-family="Inter, sans-serif">${zh ? "累计开发轨迹数（Cumulative Development Rollouts）" : "Cumulative Development Rollouts"}</text>`;

      // Held-out test reference line
      const refVal = mode === "sr" ? 83.0 : 92.7;
      const refY = py(refVal);
      html += `<line x1="${x0}" y1="${refY.toFixed(1)}" x2="${x1}" y2="${refY.toFixed(1)}" stroke="#0D9488" stroke-opacity="0.52" stroke-width="1.35" stroke-dasharray="3 4"/>`;
      html += `<text class="ev-lbl" x="${x0 + 10}" y="${(refY - 6).toFixed(1)}" font-size="11" font-weight="600" fill="#0F766E" font-family="JetBrains Mono, monospace">${zh ? `独立测试 (n=200): ${refVal.toFixed(1)}%` : `Held-out test (n=200): ${refVal.toFixed(1)}%`}</text>`;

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
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:80ms" d="${dLscr}" fill="none" stroke="#0284C7" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>`;
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:0ms" d="${dSr}" fill="none" stroke="#0D9488" stroke-width="3.5" stroke-linecap="round"/>`;
        html += `<path class="ev-flow" pathLength="1000" d="${dSr}" fill="none" stroke="#CCFBF1" stroke-width="2.2" stroke-linecap="round"/>`;

        // Pop-Evo end label
        html += `<circle class="ev-dot" style="--dot-d:820ms" cx="${px(60).toFixed(1)}" cy="${py(0).toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="#EA580C" stroke-width="2"/>`;
        html += `<text class="ev-lbl" x="${px(60).toFixed(1)}" y="${(py(0) - 11).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#C2410C" font-family="JetBrains Mono, monospace">0.0% (Pop-Evo)</text>`;

        // DUA-Evo checkpoints
        DUA_PTS.forEach((d, idx) => {
          const cx = px(d.r), ysr = py(d.sr), ylscr = py(d.lscr);
          const dotDelay = 200 + idx * 140;
          html += `<circle class="ev-dot" style="--dot-d:${dotDelay + 80}ms" cx="${cx.toFixed(1)}" cy="${ylscr.toFixed(1)}" r="4" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>`;
          if (d.r === 64) {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${ysr.toFixed(1)}" r="11" fill="#CCFBF1" fill-opacity="0.7" stroke="#0D9488" stroke-width="1.4"/>`;
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${ysr.toFixed(1)}" r="5.5" fill="#0D9488" stroke="#FFFFFF" stroke-width="1.8"/>`;
            html += `<text class="ev-lbl" x="${(cx - 2).toFixed(1)}" y="${(ysr + 22).toFixed(1)}" text-anchor="end" font-size="12.5" font-weight="700" fill="#0F766E" font-family="JetBrains Mono, monospace">87.5% SR</text>`;
            html += `<text class="ev-lbl" x="${(cx - 2).toFixed(1)}" y="${(ylscr - 11).toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="700" fill="#0369A1" font-family="JetBrains Mono, monospace">96.9% LSCR</text>`;
          } else {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${ysr.toFixed(1)}" r="4.8" fill="#0D9488" stroke="#FFFFFF" stroke-width="1.6"/>`;
            if (d.r === 40 || d.r === 48) {
              html += `<text class="ev-lbl" x="${(cx - 8).toFixed(1)}" y="${(ysr - 10).toFixed(1)}" text-anchor="end" font-size="11" font-weight="600" fill="#0F766E" font-family="JetBrains Mono, monospace">${d.sr.toFixed(1)}%</text>`;
            }
          }
          const note = zh ? d.tagZh : d.tagEn;
          html += `<rect class="ev-hit" data-r="${d.r}" data-x="${cx.toFixed(1)}" data-tv="SR ${d.sr.toFixed(1)}% · LSCR ${d.lscr.toFixed(1)}%" data-tl="DUA-Evo · ${d.r === 0 ? "v0 (0 rollouts)" : `@${d.r} rollouts`}" data-tc="#0D9488" data-tn="${note}" x="${(cx - 38).toFixed(1)}" y="${y0}" width="76" height="${y1 - y0}" fill="transparent" style="cursor:crosshair"/>`;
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
        html += `<path class="ev-line" pathLength="1000" style="--ev-delay:0ms" d="${dDua}" fill="none" stroke="#0D9488" stroke-width="3.5" stroke-linecap="round"/>`;
        html += `<path class="ev-flow" pathLength="1000" d="${dDua}" fill="none" stroke="#CCFBF1" stroke-width="2.2" stroke-linecap="round"/>`;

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
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="11" fill="#CCFBF1" fill-opacity="0.7" stroke="#0D9488" stroke-width="1.4"/>`;
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.5" fill="#0D9488" stroke="#FFFFFF" stroke-width="1.8"/>`;
            html += `<text class="ev-lbl" x="${(cx - 2).toFixed(1)}" y="${(cy - 14).toFixed(1)}" text-anchor="end" font-size="12.5" font-weight="700" fill="#0F766E" font-family="JetBrains Mono, monospace">96.9% LSCR</text>`;
          } else {
            html += `<circle class="ev-dot" style="--dot-d:${dotDelay}ms" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.8" fill="#0D9488" stroke="#FFFFFF" stroke-width="1.6"/>`;
          }
          const note = zh ? d.tagZh : d.tagEn;
          html += `<rect class="ev-hit" data-r="${d.r}" data-x="${cx.toFixed(1)}" data-tv="LSCR ${d.lscr.toFixed(1)}% · SR ${d.sr.toFixed(1)}%" data-tl="DUA-Evo · ${d.r === 0 ? "v0 (0 rollouts)" : `@${d.r} rollouts`}" data-tc="#0D9488" data-tn="${note}" x="${(cx - 38).toFixed(1)}" y="${y0}" width="76" height="${y1 - y0}" fill="transparent" style="cursor:crosshair"/>`;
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
     10. INTERACTIVE SKILL-INJECTION LOOP DIAGRAM (#skill-flow-card)
     ======================================================================== */
  function setupSkillFlow() {
    const card = document.getElementById("skill-flow-card");
    const svg = document.getElementById("skill-flow-svg");
    const insightEl = document.getElementById("sf-insight");
    const tabs = Array.from(document.querySelectorAll("[data-sf]"));
    if (!card || !svg) return;

    let curFocus = "all";

    const INSIGHTS = {
      all: {
        en: "<b>Closed-Loop Evolution:</b> Rollout traces are attributed by role and injected cleanly into <b>Planner (P)</b>, <b>Thumb (T)</b>, and <b>Four-Finger (F)</b> skills while mastered stages stay frozen.",
        zh: "<b>闭环自演化：</b>离线评论家将交互轨迹按角色精准归因，把更新后的自然语言技能定向注入<b>规划器 (P)</b>、<b>拇指 (T)</b> 与<b>四指 (F)</b>，同时冻结已熟练阶段。"
      },
      p: {
        en: "<b>Planner (P) Injection:</b> Updates bimanual subgoal order, handover timing, and door-swing clearance rules—without disturbing finger-level grasp skills.",
        zh: "<b>规划器 (P) 技能注入：</b>定向注入双臂子目标顺序、交接时机与门扇避让策略，绝不干扰底层手指抓取技能。"
      },
      t: {
        en: "<b>Thumb (T) Injection:</b> Refines thumb opposition anchor points, pre-contact alignment, and anti-slip touch thresholds independently of four-finger enclosure.",
        zh: "<b>拇指 (T) 技能注入：</b>独立优化拇指对掌锚点、接触前对准与防滑触觉阈值，解决易滑物体失配问题。"
      },
      f: {
        en: "<b>Four-Finger (F) Injection:</b> Tunes multi-finger wrap posture, palm support, and over-pressure force limits to stabilize irregular or heavy objects.",
        zh: "<b>四指 (F) 技能注入：</b>定向微调四指包络姿态、掌心承托与过压保护上限，稳定抓取不规则或重载物体。"
      }
    };

    function setFocus(role) {
      curFocus = role;
      card.setAttribute("data-focus", role);
      tabs.forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-sf") === role)));
      if (insightEl) {
        const entry = INSIGHTS[role] || INSIGHTS.all;
        insightEl.innerHTML = isZh() ? entry.zh : entry.en;
      }
    }

    function packetSvg(pathId, color, label, dur, begin) {
      if (reduceMotion) return "";
      return `
        <g>
          <circle r="8.5" fill="${color}" fill-opacity="0.18"/>
          <circle r="4.2" fill="${color}" stroke="#FFFFFF" stroke-width="1.3"/>
          ${label ? `<rect x="-13" y="-21" width="26" height="14" rx="7" fill="${color}"/><text x="0" y="-11" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF" font-family="JetBrains Mono, monospace">${label}</text>` : ""}
          <animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.38 0 0.62 1">
            <mpath href="#${pathId}"/>
          </animateMotion>
        </g>`;
    }

    function renderDiagram() {
      const zh = isZh();
      const pIn = "M 414 142 C 464 142, 460 58, 510 58";
      const tIn = "M 414 158 L 510 158";
      const fIn = "M 414 174 C 464 174, 460 258, 510 258";
      const pOut = "M 704 58 C 738 58, 732 142, 762 142";
      const tOut = "M 704 158 L 762 158";
      const fOut = "M 704 258 C 738 258, 732 174, 762 174";
      const inPath = "M 176 158 L 232 158";
      const loopPath = "M 834 212 C 834 324, 95 324, 95 208";

      svg.innerHTML = `
        <defs>
          <filter id="sf-shadow" x="-10%" y="-12%" width="120%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0B1117" flood-opacity="0.06"/>
          </filter>
          <marker id="arr-te" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0D9488"/>
          </marker>
          <marker id="arr-am" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#EA580C"/>
          </marker>
          <marker id="arr-cy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0284C7"/>
          </marker>
          <marker id="arr-sl" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#64748B"/>
          </marker>
          <path id="sf-in" d="${inPath}"/>
          <path id="sf-p-in" d="${pIn}"/>
          <path id="sf-t-in" d="${tIn}"/>
          <path id="sf-f-in" d="${fIn}"/>
          <path id="sf-p-out" d="${pOut}"/>
          <path id="sf-t-out" d="${tOut}"/>
          <path id="sf-f-out" d="${fOut}"/>
          <path id="sf-loop" d="${loopPath}"/>
        </defs>

        <!-- Input stream: Demo & Rollouts -> Offline Critic -->
        <g>
          <path d="${inPath}" fill="none" stroke="#CBD5E1" stroke-width="2.4"/>
          <path class="sf-dash" d="${inPath}" fill="none" stroke="#475569" stroke-width="2.2" marker-end="url(#arr-sl)"/>
          ${packetSvg("sf-in", "#475569", "", 1.8, 0)}
        </g>

        <!-- Closed-loop feedback arc along bottom -->
        <g>
          <path d="${loopPath}" fill="none" stroke="#E2E8F0" stroke-width="2.4"/>
          <path class="sf-dash-rev" d="${loopPath}" fill="none" stroke="#64748B" stroke-width="2.0" stroke-opacity="0.72" marker-end="url(#arr-sl)"/>
          ${packetSvg("sf-loop", "#0D9488", "", 5.2, 0.4)}
          ${packetSvg("sf-loop", "#64748B", "", 5.2, 3.0)}
          <rect x="310" y="308" width="310" height="24" rx="12" fill="#F8FAFC" stroke="#DCE4EE" stroke-width="1"/>
          <text x="465" y="324" text-anchor="middle" font-size="11.2" font-weight="600" fill="#475569" font-family="Inter, sans-serif">${zh ? "交互反馈轨迹（RGB + 触觉日志）→ 下一代技能演化" : "Rollout Feedback (RGB + Touch) → Next-Gen Evolution"}</text>
        </g>

        <!-- 3 Skill Injection Streams (Critic -> P, T, F) + Convergence Streams (P, T, F -> Gate) -->
        <g class="sf-stream s-p">
          <path d="${pIn}" fill="none" stroke="#CCFBF1" stroke-width="6" stroke-linecap="round"/>
          <path class="sf-dash" d="${pIn}" fill="none" stroke="#0D9488" stroke-width="2.4" marker-end="url(#arr-te)"/>
          <path d="${pOut}" fill="none" stroke="#CCFBF1" stroke-width="4" stroke-linecap="round"/>
          <path class="sf-dash" d="${pOut}" fill="none" stroke="#0D9488" stroke-width="2.0" marker-end="url(#arr-te)"/>
          ${packetSvg("sf-p-in", "#0D9488", "K_P", 2.5, 0)}
          ${packetSvg("sf-p-out", "#0D9488", "", 1.9, 1.0)}
        </g>

        <g class="sf-stream s-t">
          <path d="${tIn}" fill="none" stroke="#FFEDD5" stroke-width="6" stroke-linecap="round"/>
          <path class="sf-dash" d="${tIn}" fill="none" stroke="#EA580C" stroke-width="2.4" marker-end="url(#arr-am)"/>
          <path d="${tOut}" fill="none" stroke="#FFEDD5" stroke-width="4" stroke-linecap="round"/>
          <path class="sf-dash" d="${tOut}" fill="none" stroke="#EA580C" stroke-width="2.0" marker-end="url(#arr-am)"/>
          ${packetSvg("sf-t-in", "#EA580C", "K_T", 2.5, 0.7)}
          ${packetSvg("sf-t-out", "#EA580C", "", 1.9, 1.6)}
        </g>

        <g class="sf-stream s-f">
          <path d="${fIn}" fill="none" stroke="#E0F2FE" stroke-width="6" stroke-linecap="round"/>
          <path class="sf-dash" d="${fIn}" fill="none" stroke="#0284C7" stroke-width="2.4" marker-end="url(#arr-cy)"/>
          <path d="${fOut}" fill="none" stroke="#E0F2FE" stroke-width="4" stroke-linecap="round"/>
          <path class="sf-dash" d="${fOut}" fill="none" stroke="#0284C7" stroke-width="2.0" marker-end="url(#arr-cy)"/>
          ${packetSvg("sf-f-in", "#0284C7", "K_F", 2.5, 1.4)}
          ${packetSvg("sf-f-out", "#0284C7", "", 1.9, 0.3)}
        </g>

        <!-- Node 1: Demo & Rollouts -->
        <g filter="url(#sf-shadow)">
          <rect x="14" y="108" width="162" height="100" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.3"/>
          <text x="95" y="132" text-anchor="middle" font-size="10.2" font-weight="700" fill="#64748B" font-family="JetBrains Mono, monospace">INPUT · v0</text>
          <text x="95" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="#0B1117" font-family="Space Grotesk, sans-serif">${zh ? "单演示与轨迹" : "Demo & Rollouts"}</text>
          <text x="95" y="177" text-anchor="middle" font-size="11.5" fill="#475569" font-family="Inter, sans-serif">${zh ? "1 条演示视频 + RGB/触觉" : "1 Video + RGB & Touch"}</text>
          <text x="95" y="195" text-anchor="middle" font-size="10.5" fill="#0F766E" font-family="JetBrains Mono, monospace">${zh ? "无阶段真值" : "0 Stage-Level GT"}</text>
        </g>

        <!-- Node 2: Offline Evolution Hub (CTDE Critic) -->
        <g filter="url(#sf-shadow)">
          <rect x="232" y="94" width="182" height="128" rx="16" fill="#0F172A" stroke="#1E293B" stroke-width="1.5"/>
          <rect x="232" y="94" width="182" height="4" rx="2" fill="#14B8A6"/>
          <text x="323" y="121" text-anchor="middle" font-size="10" font-weight="700" fill="#5EEAD4" font-family="JetBrains Mono, monospace">OFFLINE CTDE CRITIC</text>
          <text x="323" y="146" text-anchor="middle" font-size="15" font-weight="700" fill="#FFFFFF" font-family="Space Grotesk, sans-serif">${zh ? "多模态技能演化" : "Skill Evolution"}</text>
          <text x="323" y="168" text-anchor="middle" font-size="11.5" fill="#CBD5E1" font-family="Inter, sans-serif">${zh ? "跨角色失败归因" : "Role Failure Attribution"}</text>
          <text x="323" y="186" text-anchor="middle" font-size="11.5" fill="#CBD5E1" font-family="Inter, sans-serif">${zh ? "已熟练阶段自动冻结" : "Stage Mastery Freezing"}</text>
          <rect x="262" y="197" width="122" height="17" rx="8.5" fill="rgba(20,184,166,0.22)"/>
          <text x="323" y="209" text-anchor="middle" font-size="10" font-weight="600" fill="#99F6E4" font-family="JetBrains Mono, monospace">${zh ? "定向注入 3 路技能" : "Injects K_P · K_T · K_F"}</text>
        </g>

        <!-- Node 3a: Planner Agent (P) -->
        <g class="sf-agent-g a-p" data-agent="p" filter="url(#sf-shadow)">
          <rect x="510" y="20" width="194" height="76" rx="14" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.6"/>
          <rect x="510" y="20" width="6" height="76" rx="3" fill="#0D9488"/>
          <circle class="sf-port" cx="510" cy="58" r="5" fill="#0D9488" stroke="#FFFFFF" stroke-width="1.6"/>
          <text x="530" y="42" font-size="10.2" font-weight="700" fill="#0F766E" font-family="JetBrains Mono, monospace">PLANNER AGENT · P</text>
          <text x="530" y="63" font-size="14" font-weight="700" fill="#0B1117" font-family="Space Grotesk, sans-serif">${zh ? "全局双臂规划器" : "Bimanual Planner"}</text>
          <text x="530" y="82" font-size="11.3" fill="#475569" font-family="Inter, sans-serif">${zh ? "子目标编排与避让交接" : "Subgoals & Relay Ordering"}</text>
        </g>

        <!-- Node 3b: Thumb Agent (T) -->
        <g class="sf-agent-g a-t" data-agent="t" filter="url(#sf-shadow)">
          <rect x="510" y="120" width="194" height="76" rx="14" fill="#FFFFFF" stroke="#EA580C" stroke-width="1.6"/>
          <rect x="510" y="120" width="6" height="76" rx="3" fill="#EA580C"/>
          <circle class="sf-port p2" cx="510" cy="158" r="5" fill="#EA580C" stroke="#FFFFFF" stroke-width="1.6"/>
          <text x="530" y="142" font-size="10.2" font-weight="700" fill="#C2410C" font-family="JetBrains Mono, monospace">THUMB AGENT · T (1)</text>
          <text x="530" y="163" font-size="14" font-weight="700" fill="#0B1117" font-family="Space Grotesk, sans-serif">${zh ? "拇指智能体" : "Thumb Agent"}</text>
          <text x="530" y="182" font-size="11.3" fill="#475569" font-family="Inter, sans-serif">${zh ? "对掌锚点与防滑触觉保护" : "Opposition Anchor & Slip Guard"}</text>
        </g>

        <!-- Node 3c: Four-Finger Agent (F) -->
        <g class="sf-agent-g a-f" data-agent="f" filter="url(#sf-shadow)">
          <rect x="510" y="220" width="194" height="76" rx="14" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.6"/>
          <rect x="510" y="220" width="6" height="76" rx="3" fill="#0284C7"/>
          <circle class="sf-port p3" cx="510" cy="258" r="5" fill="#0284C7" stroke="#FFFFFF" stroke-width="1.6"/>
          <text x="530" y="242" font-size="10.2" font-weight="700" fill="#0369A1" font-family="JetBrains Mono, monospace">4-FINGER AGENT · F (4)</text>
          <text x="530" y="263" font-size="14" font-weight="700" fill="#0B1117" font-family="Space Grotesk, sans-serif">${zh ? "四指智能体" : "Four-Finger Agent"}</text>
          <text x="530" y="282" font-size="11.3" fill="#475569" font-family="Inter, sans-serif">${zh ? "协同包络与过压负载均衡" : "Enclosure & Force Balance"}</text>
        </g>

        <!-- Node 4: Online Pre-Lift Tactile Gate & Execution -->
        <g filter="url(#sf-shadow)">
          <rect x="762" y="104" width="144" height="108" rx="14" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.4"/>
          <text x="834" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E" font-family="JetBrains Mono, monospace">ONLINE GATE</text>
          <text x="834" y="151" text-anchor="middle" font-size="13.8" font-weight="700" fill="#0B1117" font-family="Space Grotesk, sans-serif">${zh ? "提拉前触觉核验" : "Pre-Lift Gate"}</text>
          <text x="834" y="173" text-anchor="middle" font-size="11.3" fill="#0F766E" font-family="Inter, sans-serif">${zh ? "85.4% 快速通道直提" : "85.4% Fast Path"}</text>
          <text x="834" y="193" text-anchor="middle" font-size="10.8" fill="#475569" font-family="Inter, sans-serif">${zh ? "异常时双指并行纠偏" : "Targeted Repair"}</text>
        </g>`;

      svg.querySelectorAll(".sf-agent-g").forEach((g) => {
        g.addEventListener("click", () => {
          const r = g.getAttribute("data-agent");
          setFocus(curFocus === r ? "all" : r);
        });
      });
      setFocus(curFocus);
    }

    tabs.forEach((b) => b.addEventListener("click", () => setFocus(b.getAttribute("data-sf"))));
    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(renderDiagram);
    renderDiagram();
  }

  /* ========================================================================
     BOOT
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    setupTopNav();
    setupSideToc();
    setupExpandingHero();
    setupSkillFlow();
    setupEvolutionCurve();
    setupSimulatorWall();
    setupBenchmarkHub();
    renderTable("table-bench2dex", TABLE1_COLS, TABLE1_ROWS);
    renderTable("table-generalization", TABLE2_COLS, TABLE2_ROWS);
    renderTable("table-efficiency", TABLE3_COLS, TABLE3_ROWS);
    renderTable("table-ablation-roles", TABLE4A_COLS, TABLE4A_ROWS);
    renderTable("table-ablation-evo", TABLE4B_COLS, TABLE4B_ROWS);
    renderTable("table-realworld", TABLE5_COLS, TABLE5_ROWS);
    setupRealWorldWall();
    observeAutoVideos(document);
    setupCopyBib();
  });
})();
