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
     ANIMATED INTERACTIVE PRE-LIFT TACTILE PROTOCOL & FAST-PATH ROUTING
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

      // Tactile bar heights (max 44px, baseline y=156, threshold b_t at y=130)
      const bars = isFast
        ? [
            { lb: "TH", h: 36, c: "#A78BFA" },
            { lb: "I",  h: 34, c: "#818CF8" },
            { lb: "M",  h: 38, c: "#818CF8" },
            { lb: "R",  h: 32, c: "#818CF8" },
            { lb: "L",  h: 28, c: "#818CF8" },
          ]
        : [
            { lb: "TH", h: 6,  c: "#FB923C", warn: true },
            { lb: "I",  h: 35, c: "#818CF8" },
            { lb: "M",  h: 38, c: "#818CF8" },
            { lb: "R",  h: 31, c: "#818CF8" },
            { lb: "L",  h: 27, c: "#818CF8" },
          ];

      const barSvg = bars.map((b, idx) => {
        const bx = 266 + idx * 32;
        const by = 156 - b.h;
        return `
          <rect x="${bx}" y="110" width="20" height="46" rx="5" fill="#1E293B"/>
          <rect class="pf-bar ${b.warn ? "pf-pulse" : ""}" x="${bx}" y="${by}" width="20" height="${b.h}" rx="5" fill="${b.c}"/>
          <text x="${bx + 10}" y="170" text-anchor="middle" font-size="9" font-weight="700" fill="${b.warn ? "#FDBA74" : "#94A3B8"}" font-family="JetBrains Mono, monospace">${b.lb}</text>
        `;
      }).join("");

      const t = zh
        ? {
            s1ey: "01 · 抓前协商",
            tRole: "T · 拇指对掌",
            fRole: "F · 四指包络",
            s1ft: "R ≤ 1 → 预期触觉 b_t",
            s2ey: "02 · 抬前触觉门控",
            s2tt: "确定性 7 类校验",
            s2st: isFast ? "V_t = ∅ · 全部通过 ✓" : "V_t ≠ ∅ · 拇指欠压 !",
            s2ft: "零 LLM · 触觉 + 关节 + 位移",
            fpTitle: "85.4% 快速通道",
            fpBadge: "V_t = ∅ · 0 额外调用",
            fpSub: "触觉吻合 → 即刻提拉 ↑（零冗余推理）",
            fpC1: "1.74 s 校验",
            fpC2: "−55.5% token",
            fpC3: "提速 2.4×",
            rpTitle: "14.6% 定向纠偏",
            rpBadge: "V_t ≠ ∅ · 67.4% 重定位",
            rpSub: "私有 T+F 特写诊断 · 信赖域 Π_B 投影",
            veto1: "Abort",
            veto2: "Reposition ★",
            veto3: "Reclamp",
            veto4: "Lift",
            loopTxt: "至多 1 次纠偏 → 确定性复核 (0 LLM)",
          }
        : {
            s1ey: "01 · PRE-GRASP",
            tRole: "T · Thumb Pose",
            fRole: "F · 4F Enclosure",
            s1ft: "R ≤ 1 → b_t · 100 Hz",
            s2ey: "02 · PRE-LIFT GATE",
            s2tt: "7-Class Tactile Check",
            s2st: isFast ? "V_t = ∅ · 7/7 PASS ✓" : "V_t ≠ ∅ · THUMB SLIP !",
            s2ft: "0 LLM · Touch + Joint + Shift",
            fpTitle: "85.4% Fast Path",
            fpBadge: "V_t = ∅ · 0 Extra Calls",
            fpSub: "Verified contact → Immediate Lift ↑",
            fpC1: "1.74 s check",
            fpC2: "−55.5% tokens",
            fpC3: "2.4× faster",
            rpTitle: "14.6% Tactile Repair",
            rpBadge: "V_t ≠ ∅ · 67.4% Repositioned",
            rpSub: "Private T+F Diagnosis · Trust-Region Π_B",
            veto1: "Abort",
            veto2: "Reposition ★",
            veto3: "Reclamp",
            veto4: "Lift",
            loopTxt: "Max 1 Retry → Deterministic Re-Check (0 LLM)",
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
          <filter id="pf-glow-v" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="pf-glow-a" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="b"/>
            <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>

        </defs>

        <!-- STAGE 1: Pre-Grasp Negotiation -->
        <g>
          <rect x="14" y="48" width="186" height="168" rx="15" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.3"/>
          <text x="28" y="70" font-size="9.5" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">${t.s1ey}</text>

          <rect x="26" y="82" width="162" height="36" rx="9" fill="#FFF7ED" stroke="#FED7AA" stroke-width="1"/>
          <circle cx="40" cy="100" r="5" fill="#EA580C"/>
          <text x="52" y="103.5" font-size="11" font-weight="600" fill="#0F172A" font-family="Inter, sans-serif">${t.tRole}</text>

          <!-- Sync double arrow -->
          <path d="M 107 120 L 107 128" stroke="#A78BFA" stroke-width="1.6" stroke-dasharray="2 2"/>

          <rect x="26" y="130" width="162" height="36" rx="9" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1"/>
          <circle cx="40" cy="148" r="5" fill="#7C3AED"/>
          <text x="52" y="151.5" font-size="11" font-weight="600" fill="#0F172A" font-family="Inter, sans-serif">${t.fRole}</text>

          <rect x="26" y="177" width="162" height="26" rx="7" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
          <text x="107" y="193.5" text-anchor="middle" font-size="9.2" font-weight="600" fill="#475569" font-family="JetBrains Mono, monospace">${t.s1ft}</text>
        </g>

        <!-- Animated Input Connector: Stage 1 -> Stage 2 -->
        <path d="M 200 132 L 248 132" fill="none" stroke="#DDD6FE" stroke-width="3" stroke-linecap="round"/>
        <path d="M 200 132 L 248 132" fill="none" stroke="url(#pf-grad-v)" stroke-width="2.2" stroke-linecap="round" class="pf-dash"/>
        <circle r="4.2" fill="#7C3AED" filter="url(#pf-glow-v)">
          <animateMotion dur="1.4s" repeatCount="indefinite" path="M 200 132 L 248 132"/>
        </circle>

        <!-- STAGE 2: Deterministic Pre-Lift Gate (Dark Focal Console) -->
        <g>
          <rect x="248" y="34" width="196" height="196" rx="16" fill="#0F172A" stroke="${isFast ? "#8B5CF6" : "#F59E0B"}" stroke-width="1.8"/>
          <text x="264" y="57" font-size="9.5" font-weight="700" fill="${isFast ? "#C4B5FD" : "#FDBA74"}" font-family="JetBrains Mono, monospace">${t.s2ey}</text>
          <text x="264" y="76" font-size="13.5" font-weight="700" fill="#FFFFFF" font-family="Space Grotesk, sans-serif">${t.s2tt}</text>

          <!-- Live 5-channel tactile meter + b_t threshold -->
          ${barSvg}
          <line x1="262" y1="132" x2="428" y2="132" stroke="#F8FAFC" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="3 3"/>
          <text x="427" y="128" text-anchor="end" font-size="8.5" font-weight="700" fill="#E2E8F0" font-family="JetBrains Mono, monospace">b_t</text>

          <!-- Live gate verdict pill -->
          <rect x="262" y="180" width="168" height="22" rx="6" fill="${isFast ? "rgba(124,58,237,.28)" : "rgba(234,88,12,.28)"}" stroke="${isFast ? "#A78BFA" : "#FB923C"}" stroke-width="1"/>
          <text x="346" y="194.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${isFast ? "#EDE9FE" : "#FFEDD5"}" font-family="JetBrains Mono, monospace">${t.s2st}</text>

          <text x="346" y="218" text-anchor="middle" font-size="8.8" font-weight="600" fill="#94A3B8" font-family="JetBrains Mono, monospace">${t.s2ft}</text>
        </g>

        <!-- BRANCHING RAIL 1: Fast Path (85.4%) -->
        <path d="M 444 116 C 482 116, 482 68, 522 68" fill="none" stroke="${isFast ? "#DDD6FE" : "#E2E8F0"}" stroke-width="${isFast ? 4 : 2}" stroke-linecap="round"/>
        ${isFast ? `
          <path d="M 444 116 C 482 116, 482 68, 522 68" fill="none" stroke="url(#pf-grad-v)" stroke-width="2.6" stroke-linecap="round" class="pf-dash"/>
          <circle r="4.8" fill="#7C3AED" filter="url(#pf-glow-v)">
            <animateMotion dur="1.35s" repeatCount="indefinite" path="M 444 116 C 482 116, 482 68, 522 68"/>
          </circle>
          <circle r="3.6" fill="#C4B5FD">
            <animateMotion dur="1.35s" begin="0.68s" repeatCount="indefinite" path="M 444 116 C 482 116, 482 68, 522 68"/>
          </circle>
        ` : ""}
        <rect x="458" y="45" width="48" height="19" rx="9.5" fill="${isFast ? "#7C3AED" : "#F1F5F9"}"/>
        <text x="482" y="57.8" text-anchor="middle" font-size="9.5" font-weight="700" fill="${isFast ? "#FFFFFF" : "#64748B"}" font-family="JetBrains Mono, monospace">85.4%</text>

        <!-- BRANCHING RAIL 2: On-Demand Repair (14.6%) -->
        <path d="M 444 148 C 482 148, 482 198, 522 198" fill="none" stroke="${!isFast ? "#FED7AA" : "#E2E8F0"}" stroke-width="${!isFast ? 4 : 2}" stroke-linecap="round"/>
        ${!isFast ? `
          <path d="M 444 148 C 482 148, 482 198, 522 198" fill="none" stroke="url(#pf-grad-a)" stroke-width="2.6" stroke-linecap="round" class="pf-dash"/>
          <circle r="4.8" fill="#EA580C" filter="url(#pf-glow-a)">
            <animateMotion dur="1.45s" repeatCount="indefinite" path="M 444 148 C 482 148, 482 198, 522 198"/>
          </circle>
        ` : ""}
        <rect x="458" y="206" width="48" height="19" rx="9.5" fill="${!isFast ? "#EA580C" : "#F1F5F9"}"/>
        <text x="482" y="218.8" text-anchor="middle" font-size="9.5" font-weight="700" fill="${!isFast ? "#FFFFFF" : "#64748B"}" font-family="JetBrains Mono, monospace">14.6%</text>

        <!-- UPPER CARD: Zero-LLM Fast Path -->
        <g class="pf-node" opacity="${isFast ? 1 : 0.34}">
          <rect x="522" y="14" width="384" height="108" rx="15" fill="${isFast ? "#FAF5FF" : "#FFFFFF"}" stroke="${isFast ? "#7C3AED" : "#E2E8F0"}" stroke-width="${isFast ? 1.8 : 1.2}"/>
          <text x="540" y="40" font-size="15.5" font-weight="700" fill="#5B21B6" font-family="Space Grotesk, sans-serif">⚡ ${t.fpTitle}</text>
          <rect x="748" y="24" width="144" height="22" rx="11" fill="#EDE9FE" stroke="#C4B5FD" stroke-width="1"/>
          <text x="820" y="38.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">${t.fpBadge}</text>

          <g class="${isFast ? "pf-bob" : ""}">
            <text x="540" y="67" font-size="12.5" font-weight="600" fill="#1E293B" font-family="Inter, sans-serif">${t.fpSub}</text>
          </g>

          <rect x="540" y="81" width="108" height="25" rx="7" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1"/>
          <text x="594" y="97.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">${t.fpC1}</text>

          <rect x="656" y="81" width="118" height="25" rx="7" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1"/>
          <text x="715" y="97.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">${t.fpC2}</text>

          <rect x="782" y="81" width="108" height="25" rx="7" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1"/>
          <text x="836" y="97.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="#5B21B6" font-family="JetBrains Mono, monospace">${t.fpC3}</text>
        </g>

        <!-- LOWER CARD: On-Demand Tactile Repair -->
        <g class="pf-node" opacity="${!isFast ? 1 : 0.34}">
          <rect x="522" y="138" width="384" height="114" rx="15" fill="${!isFast ? "#FFFBF5" : "#FFFFFF"}" stroke="${!isFast ? "#EA580C" : "#E2E8F0"}" stroke-width="${!isFast ? 1.8 : 1.2}"/>
          <text x="540" y="164" font-size="15.5" font-weight="700" fill="#C2410C" font-family="Space Grotesk, sans-serif">↺ ${t.rpTitle}</text>
          <rect x="736" y="148" width="156" height="22" rx="11" fill="#FFEDD5" stroke="#FDBA74" stroke-width="1"/>
          <text x="814" y="162.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#C2410C" font-family="JetBrains Mono, monospace">${t.rpBadge}</text>

          <text x="540" y="190" font-size="12" font-weight="600" fill="#334155" font-family="Inter, sans-serif">${t.rpSub}</text>

          <!-- Veto priority ladder -->
          <rect x="540" y="204" width="76" height="26" rx="7" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1"/>
          <text x="578" y="220.5" text-anchor="middle" font-size="10" font-weight="700" fill="#9A3412" font-family="JetBrains Mono, monospace">${t.veto1}</text>
          <text x="625" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#FB923C">≻</text>

          <rect x="634" y="204" width="110" height="26" rx="7" fill="#EA580C"/>
          <text x="689" y="220.5" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF" font-family="JetBrains Mono, monospace">${t.veto2}</text>
          <text x="753" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#FB923C">≻</text>

          <rect x="762" y="204" width="66" height="26" rx="7" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1"/>
          <text x="795" y="220.5" text-anchor="middle" font-size="10" font-weight="700" fill="#9A3412" font-family="JetBrains Mono, monospace">${t.veto3}</text>
          <text x="836" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#FB923C">≻</text>

          <rect x="844" y="204" width="48" height="26" rx="7" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1"/>
          <text x="868" y="220.5" text-anchor="middle" font-size="10" font-weight="700" fill="#9A3412" font-family="JetBrains Mono, monospace">${t.veto4}</text>
        </g>

        <!-- Feedback Loop Arc: Repair -> Deterministic Re-Check -->
        <g opacity="${!isFast ? 1 : 0.22}">
          <path d="M 712 252 C 712 276, 346 276, 346 232" fill="none" stroke="${!isFast ? "#F59E0B" : "#CBD5E1"}" stroke-width="${!isFast ? 2.2 : 1.3}" class="${!isFast ? "pf-dash-slow" : ""}"/>
          <polygon points="346,230 341,239 351,239" fill="${!isFast ? "#EA580C" : "#CBD5E1"}"/>
          ${!isFast ? `
            <circle r="4.2" fill="#EA580C" filter="url(#pf-glow-a)">
              <animateMotion dur="2.0s" repeatCount="indefinite" path="M 712 252 C 712 276, 346 276, 346 232"/>
            </circle>
          ` : ""}
          <rect x="392" y="258" width="290" height="19" rx="9.5" fill="${!isFast ? "#FFF7ED" : "#F8FAFC"}" stroke="${!isFast ? "#FDBA74" : "#E2E8F0"}" stroke-width="1"/>
          <text x="537" y="270.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="${!isFast ? "#C2410C" : "#64748B"}" font-family="JetBrains Mono, monospace">${t.loopTxt}</text>
        </g>
      `;
    }

    function schedule() {
      if (timer) clearInterval(timer);
      if (!playing) return;
      timer = setInterval(() => {
        mode = mode === "fast" ? "repair" : "fast";
        render();
      }, 4600);
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-pmode") || "fast";
        playing = false;
        if (timer) clearInterval(timer);
        render();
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
