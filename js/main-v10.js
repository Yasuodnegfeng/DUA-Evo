/* ==========================================================================
   DUA-Evo — Concentric Expanding Mosaic Hero (1 -> 3x3 -> 5x5) + v6 App
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isZh = () => !!(window.DUAEVO_I18N && window.DUAEVO_I18N.isZh());

  const ICON_PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3.2" height="11" rx="1"/><rect x="9.3" y="2.5" width="3.2" height="11" rx="1"/></svg>';
  const ICON_PLAY  = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5l9 5.5-9 5.5z"/></svg>';

  /* ========================================================================
     0. VERIFIED PAPER & VIDEO DATASETS (8 SIMULATOR TASKS + 4 REAL TASKS)
     ======================================================================== */
  const SIM_TASKS = [
    {
      id: "sports_ball",
      cat: "sorting",
      name: "Sports Ball Cup Sort",
      nameZh: "运动球入杯分类",
      sr: 91.5, pyrua: 81.5, touch: 66.0,
      isFullShift: false,
      rounds: 8, calls: 16,
      video: "assets/videos/sim_sports_ball.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_sports_ball.jpg?v=20261229f",
      descEn: "Sorts baseball, golf ball, racquetball, and softball into matching yellow and red cups across both hands with smooth fast-path transitions.",
      descZh: "双臂协同将棒球、高尔夫球、壁球与垒球依次精准分拣投入对应颜色的黄色与红色杯中，全程流畅走快速通道。"
    },
    {
      id: "ball_box",
      cat: "arrange",
      name: "Ball Box Loading",
      nameZh: "球类装箱与双臂搬运",
      sr: 87.0, pyrua: 70.5, touch: 53.0,
      isFullShift: false,
      rounds: 8, calls: 14,
      video: "assets/videos/sim_ball_box.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_ball_box.jpg?v=20261229f",
      descEn: "Loads ping-pong and golf balls, bimanually centers the loaded wooden box, carries the large mini-soccer ball symmetrically, and finishes with the tennis ball.",
      descZh: "先装载乒乓球与高尔夫球，随后双臂对称居中搬运已装载木盒、双手合抱装入足球，并由左手放入网球完成全部装载。"
    },
    {
      id: "canned_food",
      cat: "arrange",
      name: "Canned Food Arrangement",
      nameZh: "罐头食品托盘摆放",
      sr: 83.0, pyrua: 59.5, touch: 50.0,
      isFullShift: true,
      rounds: 9, calls: 19,
      video: "assets/videos/sim_canned_food.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_canned_food.jpg?v=20261229f",
      descEn: "Arranges Master Chef can, MSG bottle, milk carton, and potted meat can cleanly onto the wooden tray under simultaneous spatial + visual shifts.",
      descZh: "在空间与视觉双重分布偏移（Full Shift）下，左右手协同将蓝罐、调味瓶、牛奶盒与肉罐头整齐码入木托盘。"
    },
    {
      id: "medicine_pack",
      cat: "sorting",
      name: "Medicine Shoebox Pack",
      nameZh: "药品鞋盒打包",
      sr: 82.5, pyrua: 90.5, touch: 72.0,
      isFullShift: false,
      rounds: 9, calls: 19,
      video: "assets/videos/sim_medicine_pack.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_medicine_pack.jpg?v=20261229f",
      descEn: "Centers the open shoebox with the left hand, then packs the pill bottle, slim toothpaste tube, and dark hydrating oil vial cleanly inside.",
      descZh: "左手先将敞口鞋盒移至桌面中央，随后双臂配合将药瓶、细长牙膏管与保湿油小瓶依次稳妥装入盒内。"
    },
    {
      id: "trash_disposal",
      cat: "articulated",
      name: "Trash Disposal",
      nameZh: "掀盖垃圾分类清理",
      sr: 79.0, pyrua: 64.0, touch: 67.0,
      isFullShift: true,
      rounds: 9, calls: 19,
      video: "assets/videos/sim_trash_disposal.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_trash_disposal.jpg?v=20261229f",
      descEn: "Flips open the articulated trash bin lid under Full shift, then sequentially clears crumpled paper, plastic bottle, and deformable banana peel into the bin.",
      descZh: "在 Full 双重分布偏移场景下先掀开铰接垃圾桶盖，再依次清理纸团、塑料瓶与扁平香蕉皮投入桶内。"
    },
    {
      id: "baking_tray",
      cat: "arrange",
      name: "Baking Tray Prep",
      nameZh: "烘焙托盘备料",
      sr: 74.5, pyrua: 68.0, touch: 33.0,
      isFullShift: false,
      rounds: 8, calls: 16,
      video: "assets/videos/sim_baking_tray.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_baking_tray.jpg?v=20261229f",
      descEn: "Loads pastry brush, flat spatula, pudding carton, and gelatin carton onto the baking tray with role-factored grasps (+29.3 pp over Planner + Hand).",
      descZh: "右臂先拾取烘焙刷与扁平锅铲入盘，左臂再宽距夹持布丁盒与明胶盒码放整齐（消融实验领先单体手 +29.3 pp）。"
    },
    {
      id: "fridge_fruit",
      cat: "articulated",
      name: "Fridge Fruit Shelf Sorting",
      nameZh: "冰箱双门水果分层收纳",
      sr: 59.5, pyrua: 20.5, touch: 59.5,
      isFullShift: false,
      rounds: 16, calls: 22,
      video: "assets/videos/sim_fridge_fruit.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_fridge_fruit.jpg?v=20261229f",
      descEn: "Relays the banana out of door-swing range, opens both articulated fridge doors, and shelves the apple, banana, and lemon cleanly (+39.0 pp over PyRUA-Dex†).",
      descZh: "先将香蕉移出开门扫掠区，再依次打开冰箱上下双门并将苹果、香蕉与柠檬稳妥收入搁板（领先 PyRUA-Dex† +39.0 pp）。"
    },
    {
      id: "stationery",
      cat: "sorting",
      name: "Stationery Category Sorting",
      nameZh: "文具分类与竖直插筒",
      sr: 40.5, pyrua: 49.0, touch: 38.5,
      isFullShift: false,
      rounds: 10, calls: 22,
      video: "assets/videos/sim_stationery.mp4?v=20261229f",
      poster: "assets/videos/posters/sim_stationery.jpg?v=20261229f",
      descEn: "Grasps and reorients slender marker & gray pen vertically into the wooden pen holder, then sorts glue stick and AA battery into the blue organizer tray.",
      descZh: "抓起细长马克笔与灰笔并空中竖直旋正插入笔筒，再将胶棒与电池精准归类放入蓝色收纳盒。"
    }
  ];

  const REAL_TASKS = [
    {
      id: "block_sorting",
      name: "Block Sorting",
      nameZh: "双臂颜色方块分拣",
      sr: 88.0, trials: "22 / 25",
      video: "assets/videos/real_block_sorting.mp4?v=20261229b",
      poster: "assets/videos/posters/real_block_sorting.jpg?v=20261229b",
      descEn: "Dual-arm humanoid sorts scattered small colored blocks onto matching reference color zones across standard, spatial, appearance, and clutter shifts.",
      descZh: "双臂人形机器人将桌面散落的小色块按颜色精准分拣至对应大色块旁，覆盖位置、外观与杂物干扰。"
    },
    {
      id: "pour_water",
      name: "Pour Water",
      nameZh: "双臂移杯与精准倒水",
      sr: 68.0, trials: "17 / 25",
      video: "assets/videos/real_pour_water.mp4?v=20261229b",
      poster: "assets/videos/posters/real_pour_water.jpg?v=20261229b",
      descEn: "Right hand centers the target cup while the left tactile hand acquires the transparent water bottle, lifts, and tilts cleanly to pour into the cup.",
      descZh: "右手将目标纸杯移至中央对齐，左手触觉灵巧手稳握透明水瓶抬起并平缓倾倒注水入杯。"
    },
    {
      id: "place_in_bag",
      name: "Place in Bag",
      nameZh: "双臂撑袋与软体装袋",
      sr: 84.0, trials: "21 / 25",
      video: "assets/videos/real_place_in_bag.mp4?v=20261229b",
      poster: "assets/videos/posters/real_place_in_bag.jpg?v=20261229b",
      descEn: "Left hand stabilizes the deformable cloth bag rim open while the right hand grasps the plush yellow duck and inserts it cleanly into the bag.",
      descZh: "左手撑稳柔性方格布袋袋口，右手抓起黄色毛绒小鸭平稳投入袋中。"
    },
    {
      id: "grasp_pepper",
      name: "Grasp Pepper",
      nameZh: "不规则红彩椒触觉抓取",
      sr: 76.0, trials: "19 / 25",
      video: "assets/videos/real_grasp_pepper.mp4?v=20261229b",
      poster: "assets/videos/posters/real_grasp_pepper.jpg?v=20261229b",
      descEn: "Grasps and lifts an irregular, low-friction red bell pepper under pose, clutter, and novel-object variations via tactile over/under-pressure protection.",
      descZh: "面对表面光滑且外形不规则的红彩椒及杂物干扰，通过欠压/过压触觉保护稳定抓起并举升。"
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
        Clean 100svh auto-playing timeline with zero bottom control bar.
        Stage 1 (0.0s - 3.6s):  1 flagship Real-World video (full screen)
        Expand 1 (3.6s - 5.0s): Smoothly zooms out 1 -> 2x2 (all 4 Real-World)
        Stage 2 (5.0s - 9.2s):  All 4 Real-World robots playing simultaneously
        Expand 2 (9.2s - 10.8s):Smoothly zooms out 2x2 -> 4x4 (12 outer 3rd-person Sim)
        Stage 3 (10.8s - 20.8s):All 16 tiles (4 Real center + 12 outer Sim) playing live
        Reset   (20.8s - 22.4s):Smoothly glides back to 1 Real video and loops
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

    // Stagger duplicate corner simulator clips slightly so every tile shows distinct motion
    outerVideos.forEach((v) => {
      const offset = parseFloat(v.getAttribute("data-offset") || "0");
      if (offset > 0) {
        v.addEventListener("loadedmetadata", () => {
          if (v.duration > offset + 1) v.currentTime = offset;
        }, { once: true });
      }
    });

    // Start the initial flagship real-world video immediately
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

    // Fallback unlock on first gesture if browser has strict autoplay policy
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

    // Timeline milestones in milliseconds
    const T_HOLD1 = 3600;   // 1 real-world robot full screen
    const T_EXP1  = 5000;   // smooth zoom 1 -> 2x2 (4 real)
    const T_HOLD2 = 9200;   // hold on 4 real-world robots
    const T_EXP2  = 10800;  // smooth zoom 2x2 -> 4x4 (12 outer 3rd-person sim)
    const T_HOLD3 = 20800;  // hold on full 4x4 panoramic wall
    const T_RESET = 22400;  // smooth glide back 4x4 -> 1 and loop

    let elapsed = 0;
    let lastTs = null;

    function applyTimeline(ms) {
      // u: 0 (1x1) -> 1 (2x2)
      // v: 0 (2x2) -> 1 (4x4)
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
        // First pull outer ring back (0..0.5), then zoom cleanly back into tile 1 (0.5..1.0)
        if (back < 0.5) {
          u = 1;
          v = 1 - easeIO(back / 0.5);
        } else {
          u = 1 - easeIO((back - 0.5) / 0.5);
          v = 0;
        }
      }

      // Exact zero-gap camera transform math:
      // Stage 1->2: scaleCore 2.0 -> 1.0, offset 0%
      // Stage 2->3: scaleCore 1.0 -> 0.5, offset 0% -> 25%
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

      // Outer 4x4 simulator ring welded edge-to-edge via scale(2 * scaleCore) around 50% 50%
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
      ensureOuterPlaying(showOuter || ms > T_HOLD2 - 500 && ms < T_HOLD3 + 600);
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

    // If user prefers reduced motion, show the full 4x4 mosaic statically
    if (reduceMotion) {
      applyTimeline(T_EXP2 + 100);
    } else {
      applyTimeline(0);
      requestAnimationFrame(loop);
    }

    // Floating KPI Strip Count-Up
    const strip = document.getElementById("kpi-strip");
    if (strip && !reduceMotion) {
      const nums = Array.from(strip.querySelectorAll("[data-count]"));
      let ran = false;
      const runKPI = () => {
        if (ran) return;
        ran = true;
        const t0 = performance.now();
        const step = (now) => {
          const k = Math.min(1, (now - t0) / 860);
          const e = 1 - Math.pow(1 - k, 3);
          nums.forEach((el) => {
            const target = parseFloat(el.getAttribute("data-count"));
            const dec = parseInt(el.getAttribute("data-dec") || "1", 10);
            const tpl = el.getAttribute("data-tpl") || "{}";
            el.textContent = tpl.replace("{}", (target * e).toFixed(dec));
          });
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      if ("IntersectionObserver" in window) {
        new IntersectionObserver((es) => {
          if (es[0].isIntersecting) runKPI();
        }, { threshold: 0.2 }).observe(strip);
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
     5. SWISS HORIZONTAL RANKED BENCHMARKS (#hbar-grid) + TABLES 1–5
     ======================================================================== */
  function setupBenchmarkHub() {
    const btns = Array.from(document.querySelectorAll("[data-bview]"));
    const noteEl = document.getElementById("bench-note");
    const legendEl = document.getElementById("bench-legend");
    const gridEl = document.getElementById("hbar-grid");
    if (!btns.length || !gridEl) return;

    let curView = "tasks";

    function buildViewData(view) {
      const zh = isZh();
      if (view === "tasks") {
        const list = [
          ...SIM_TASKS.map((t) => ({
            title: zh ? t.nameZh : t.name,
            delta: t.sr - t.pyrua,
            deltaLabel: `${t.sr - t.pyrua >= 0 ? "+" : ""}${(t.sr - t.pyrua).toFixed(1)} pp`,
            rows: [
              { label: "DUA-Evo", val: t.sr, col: "#0D9488", ours: true, note: `${t.sr - t.pyrua >= 0 ? "+" : ""}${(t.sr - t.pyrua).toFixed(1)} pp vs. PyRUA-Dex†` },
              { label: "PyRUA-Dex†", val: t.pyrua, col: "#0284C7", note: zh ? "开发阶段使用仿真阶段真值" : "Uses simulator stage-level GT" },
              { label: "TouchWAM", val: t.touch, col: "#94A3B8", note: zh ? "最强纯学习策略基线" : "Best learning-based policy" }
            ]
          })),
          {
            title: zh ? "8 项任务平均成功率 (Mean SR)" : "8-Task Unweighted Mean SR",
            span2: true,
            delta: 11.75,
            deltaLabel: "+11.75 pp",
            rows: [
              { label: "DUA-Evo", val: 74.69, dec: 2, col: "#0D9488", ours: true, note: "+11.75 pp vs. PyRUA-Dex† · +19.81 pp vs. TouchWAM" },
              { label: "PyRUA-Dex†", val: 62.94, dec: 2, col: "#0284C7", note: "1,600 official Bench2Dex trials" },
              { label: "TouchWAM", val: 54.88, dec: 2, col: "#94A3B8", note: "Best learned policy across 8 tasks" }
            ]
          }
        ];
        return {
          note: zh
            ? "每任务 200 次试验（4 种偏移各 50 次）· 8 项任务平均：74.69%"
            : "200 trials/task (50 per shift) · Unweighted 8-task mean: 74.69%",
          legend: [
            { col: "#0D9488", label: zh ? "DUA-Evo (Ours · 无阶段真值)" : "DUA-Evo (Ours · 0 Stage GT)" },
            { col: "#0284C7", label: zh ? "PyRUA-Dex† (含阶段真值)" : "PyRUA-Dex† (w/ Stage GT)" },
            { col: "#94A3B8", label: "TouchWAM-preview" }
          ],
          cards: list
        };
      }

      if (view === "shifts") {
        const shifts = [
          { title: zh ? "None · 标准设定" : "None · Standard", ours: 75.5, pyrua: 67.3, touch: 58.3, medex: 56.8 },
          { title: zh ? "Equi. · 空间分布偏移" : "Equi. · Spatial Shift", ours: 74.5, pyrua: 64.0, touch: 45.8, medex: 40.3 },
          { title: zh ? "Inv. · 视觉外观偏移" : "Inv. · Visual Shift", ours: 76.3, pyrua: 58.8, touch: 56.5, medex: 45.3 },
          { title: zh ? "Full · 空间 + 视觉双重偏移" : "Full · Spatial + Visual", ours: 72.5, pyrua: 61.8, touch: 59.0, medex: 43.3 }
        ];
        return {
          note: zh
            ? "横跨全部 8 项任务的均值 · 从 None (75.5%) 到 Full (72.5%) 仅下降 3.0 pp"
            : "8-task mean across distribution shifts · Only −3.0 pp drop from None (75.5%) to Full (72.5%)",
          legend: [
            { col: "#0D9488", label: "DUA-Evo (Ours)" },
            { col: "#0284C7", label: "PyRUA-Dex†" },
            { col: "#EA580C", label: "TouchWAM-preview" },
            { col: "#94A3B8", label: "ME-Dex 1.5" }
          ],
          cards: shifts.map((s) => ({
            title: s.title,
            delta: s.ours - s.pyrua,
            deltaLabel: `+${(s.ours - s.pyrua).toFixed(1)} pp`,
            rows: [
              { label: "DUA-Evo", val: s.ours, col: "#0D9488", ours: true, note: `+${(s.ours - s.pyrua).toFixed(1)} pp vs. PyRUA-Dex†` },
              { label: "PyRUA-Dex†", val: s.pyrua, col: "#0284C7" },
              { label: "TouchWAM", val: s.touch, col: "#EA580C" },
              { label: "ME-Dex 1.5", val: s.medex, col: "#94A3B8" }
            ]
          }))
        };
      }

      if (view === "ablation") {
        return {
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
              delta: 29.3,
              deltaLabel: "+29.3 pp",
              rows: [
                { label: "DUA-Evo (Full)", val: 78.8, col: "#0D9488", ours: true, note: "83.0% Canned · 74.5% Baking" },
                { label: "Planner + Hand", val: 49.5, col: "#0284C7", note: "61.0% Canned · 38.0% Baking" },
                { label: "Single-Agent", val: 42.5, col: "#94A3B8", note: "66.0% Canned · 19.0% Baking" }
              ]
            },
            {
              title: zh ? "Q2 · 提拉前校验机制（Canned Food）" : "Q2 · Pre-Lift Verification (Canned Food)",
              delta: 31.0,
              deltaLabel: "+31.0 pp",
              rows: [
                { label: "DUA-Evo (Gate)", val: 83.0, col: "#0D9488", ours: true, note: "220.6k tok · 1.74 s check · 85.4% fast path" },
                { label: "w/o Pre-Lift", val: 52.0, col: "#EA580C", note: "318.3k tok · 39.5 calls · 48% timeout" },
                { label: "Always-On VLM", val: 36.0, col: "#DC2626", note: "495.4k tok · 15.88 s check · 0% fast path" }
              ]
            },
            {
              title: zh ? "Q3 · 技能演化全任务成功率 SR (%)" : "Q3 · Skill Evolution Full-Task SR (%)",
              delta: 83.0,
              deltaLabel: "0% → 83.0%",
              rows: [
                { label: "DUA-Evo @64", val: 83.0, col: "#0D9488", ours: true, note: "92.7% LSCR · verified mastery freezing" },
                { label: "DUA-Evo @48", val: 62.5, col: "#14B8A6", ours: true, note: "90.6% LSCR · matched 48-rollout budget" },
                { label: "Pop-Evo @60", val: 0.0, col: "#94A3B8", note: "Single-Agent + Pop-Evo: 0.0% SR / 75.0% LSCR" }
              ]
            },
            {
              title: zh ? "Q3 · 技能演化阶段完成率 LSCR (%)" : "Q3 · Skill Evolution Stage Completion (LSCR %)",
              delta: 17.7,
              deltaLabel: "+17.7 pp",
              rows: [
                { label: "DUA-Evo @64", val: 92.7, col: "#0D9488", ours: true, note: "83.0% full-task SR from single demo v0" },
                { label: "DUA-Evo @48", val: 90.6, col: "#14B8A6", ours: true, note: "62.5% full-task SR at matched 48 rollouts" },
                { label: "Pop-Evo @60", val: 75.0, col: "#0284C7", note: "Stalls at 0.0% full-task SR" },
                { label: "v0 Video-init", val: 50.0, col: "#94A3B8", note: "Initial cold-start before evolution" }
              ]
            }
          ]
        };
      }

      return {
        note: zh
          ? "双 Sharpa Wave W01-SE 触觉灵巧手 · 共 100 次物理试验（每项 25 次，零仿真迁移）"
          : "100 physical trials across 4 tasks on dual Sharpa Wave W01-SE tactile hands (0 sim transfer)",
        legend: [
          { col: "#0D9488", label: zh ? "真机总体成功率 (79/100)" : "Overall Physical SR (79/100)" },
          { col: "#EA580C", label: zh ? "单任务实测成功率 (每项 25 次)" : "Per-Task Physical SR (25 trials each)" }
        ],
        cards: [
          ...REAL_TASKS.map((t) => ({
            title: zh ? t.nameZh : t.name,
            delta: 1,
            deltaLabel: t.trials,
            rows: [
              { label: "DUA-Evo", val: t.sr, col: "#EA580C", ours: true, note: `${t.trials} · ${zh ? "单视频真机独立演化" : "Fresh on-hardware skill evolution"}` }
            ]
          })),
          {
            title: zh ? "真机四项任务总计 (Overall)" : "Overall Physical Evaluation (4 Tasks)",
            span2: true,
            delta: 1,
            deltaLabel: "79 / 100",
            rows: [
              { label: "DUA-Evo", val: 79.0, col: "#0D9488", ours: true, note: zh ? "跨位置、外观、杂物与新物体偏移" : "Across spatial, visual, clutter & novel-object shifts" }
            ]
          }
        ]
      };
    }

    function renderView(view) {
      curView = view;
      const data = buildViewData(view);
      btns.forEach((b) => b.setAttribute("aria-selected", String(b.getAttribute("data-bview") === view)));
      if (noteEl) noteEl.textContent = data.note;
      if (legendEl) {
        legendEl.innerHTML = data.legend.map((item) => `
          <span class="bl-item"><i class="bl-sw" style="background:${item.col}"></i>${item.label}</span>`).join("");
      }

      gridEl.classList.remove("in");
      gridEl.innerHTML = data.cards.map((card) => {
        const neg = card.delta < 0;
        const rowsHtml = card.rows.map((r) => {
          const dec = r.dec != null ? r.dec : 1;
          const pct = Math.max(0, Math.min(100, r.val));
          const w = pct > 0 ? pct : 0.8;
          return `
            <div class="hb-row${r.ours ? " ours" : ""}" data-tv="${r.val.toFixed(dec)}%" data-tl="${card.title} · ${r.label}" data-tc="${r.col}" data-tn="${r.note || ""}">
              <span>${r.label}</span>
              <span class="hb-trk"><i style="width:${w}%;background:${r.col}"></i></span>
              <span class="hb-val">${r.val.toFixed(dec)}%</span>
            </div>`;
        }).join("");
        return `
          <div class="hbar-card${card.span2 ? " span-2" : ""}">
            <div class="hbar-head">
              <b>${card.title}</b>
              <span class="hbar-delta${neg ? " neg" : ""}">${card.deltaLabel}</span>
            </div>
            ${rowsHtml}
          </div>`;
      }).join("");

      bindTooltips(gridEl);
      void gridEl.offsetWidth;
      if (reduceMotion) gridEl.classList.add("in");
      else requestAnimationFrame(() => gridEl.classList.add("in"));
    }

    btns.forEach((b) => b.addEventListener("click", () => renderView(b.getAttribute("data-bview"))));

    if (!reduceMotion && "IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        if (es[0].isIntersecting) gridEl.classList.add("in");
      }, { threshold: 0.12 }).observe(gridEl);
    }

    if (window.DUAEVO_I18N) window.DUAEVO_I18N.onChange(() => renderView(curView));
    renderView("tasks");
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
     BOOT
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

  document.addEventListener("DOMContentLoaded", () => {
    setupTopNav();
    setupSideToc();
    setupExpandingHero();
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
