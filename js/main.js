/* ==========================================================================
   DUA-Evo — Full-Bleed Real-Robot Hero + Precision Robotics Controllers
   Drives: transparent-to-frosted topbar, full-viewport real-world video cover,
   floating KPI strip count-up, dark-HUD 1+4 anatomical hand tactile workbench,
   Swiss horizontal ranked benchmarks, verbatim Tables 1–5, framed obsidian
   simulator deck (8 tasks), and light-mode real-world gallery (4 tasks).
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isZh = () => !!(window.DUAEVO_I18N && window.DUAEVO_I18N.isZh());
  const renderMath = (el) => { if (window.renderDuaMath) window.renderDuaMath(el); };

  const ICON_PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3.2" height="11" rx="1"/><rect x="9.3" y="2.5" width="3.2" height="11" rx="1"/></svg>';
  const ICON_PLAY  = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5l9 5.5-9 5.5z"/></svg>';

  /* ========================================================================
     0. VERIFIED PAPER & VIDEO DATASETS (8 SIMULATOR TASKS + 4 REAL TASKS)
     ======================================================================== */
  const SIM_TASKS = [
    {
      id: "sports_ball",
      cat: "sorting",
      catEn: "FINE SORTING",
      catZh: "精细分类",
      name: "Sports Ball Cup Sort",
      nameZh: "运动球入杯分类",
      sr: 91.5, pyrua: 81.5, touch: 66.0,
      shiftEn: "NONE (STANDARD)", shiftZh: "标准设定 (None)", isFullShift: false,
      rounds: 8, calls: 16, rej: 0,
      video: "assets/videos/sim_sports_ball.mp4",
      poster: "assets/videos/posters/sim_sports_ball.jpg",
      descEn: "Sorts baseball, golf ball, racquetball, and softball into matching yellow and red cups across both hands with smooth fast-path transitions.",
      descZh: "双臂协同将棒球、高尔夫球、壁球与垒球依次精准分拣投入对应颜色的黄色与红色杯中，全程流畅走快速通道。",
      roles: {
        planEn: "Assigns right hand to baseball/golf ball and left hand to racquetball/softball for workspace efficiency.",
        planZh: "全局规划右手负责棒球与高尔夫球、左手负责壁球与垒球，避免跨区臂展冲突。",
        fourfEn: "Spherical 4-finger tripod/cage enclosure adapts across 42 mm–97 mm ball diameters.",
        fourfZh: "四指自适应球面笼握，稳定覆盖从高尔夫球到垒球的不同球径。",
        thumbEn: "Balanced distal thumb pad opposition locks grip prior to rapid cup drop-in.",
        thumbZh: "拇指远端精准对掌锁紧，确保高速移运与杯口释放不滑脱。"
      }
    },
    {
      id: "ball_box",
      cat: "arrange",
      catEn: "BIMANUAL LOADING",
      catZh: "双臂装载",
      name: "Ball Box Loading",
      nameZh: "球类装箱与双臂搬运",
      sr: 87.0, pyrua: 70.5, touch: 53.0,
      shiftEn: "NONE (STANDARD)", shiftZh: "标准设定 (None)", isFullShift: false,
      rounds: 8, calls: 14, rej: 0,
      video: "assets/videos/sim_ball_box.mp4",
      poster: "assets/videos/posters/sim_ball_box.jpg",
      descEn: "Loads ping-pong and golf balls, bimanually centers the loaded wooden box, carries the large mini-soccer ball symmetrically with both hands, and finishes with the tennis ball.",
      descZh: "先装载乒乓球与高尔夫球，随后双臂对称居中搬运已装载木盒、双手合抱装入足球，并由左手放入网球完成全部装载。",
      roles: {
        planEn: "Sequences single-hand loading, bimanual box centering, and symmetric two-hand soccer carry.",
        planZh: "依次编排单手装小球、双臂居中移箱与双手对称合抱足球等复合阶段。",
        fourfEn: "Matches symmetric tactile forces across both hands during bimanual box and soccer transport.",
        fourfZh: "双臂合抱木盒与足球时保持左右手四指对称触觉承载力。",
        thumbEn: "Delivers gentle 1.6 N pinch on light ping-pong ball and firm opposing anchor on box walls.",
        thumbZh: "对轻质乒乓球施加 1.6 N 轻柔捏取，对木盒侧壁提供稳固对掌支撑。"
      }
    },
    {
      id: "canned_food",
      cat: "arrange",
      catEn: "TABLETOP ARRANGEMENT",
      catZh: "桌面整理",
      name: "Canned Food Arrangement",
      nameZh: "罐头食品托盘摆放",
      sr: 83.0, pyrua: 59.5, touch: 50.0,
      shiftEn: "FULL SHIFT (SPATIAL + VISUAL)", shiftZh: "双重偏移 (Full Shift)", isFullShift: true,
      rounds: 9, calls: 19, rej: 0,
      video: "assets/videos/sim_canned_food.mp4",
      poster: "assets/videos/posters/sim_canned_food.jpg",
      descEn: "Arranges Master Chef can, MSG bottle, milk carton, and potted meat can cleanly onto the wooden tray under simultaneous spatial + visual distribution shifts.",
      descZh: "在空间与视觉双重分布偏移（Full Shift）下，左右手协同将蓝罐、调味瓶、牛奶盒与肉罐头整齐码入木托盘。",
      roles: {
        planEn: "Partitions left-side cylindrical cans to left hand and right-side carton/can to right hand.",
        planZh: "按左右空间分区调度左手摆放圆柱罐瓶、右手放置牛奶盒与方罐。",
        fourfEn: "Switches between cylindrical wrap (cans) and flat-wall enclosure (milk carton) per object skill.",
        fourfZh: "依据物体技能在圆柱包络（罐瓶）与平面侧壁夹持（牛奶盒）间切换。",
        thumbEn: "Anchors distal thumb pad below the folded carton top and mid-barrel on smooth cans.",
        thumbZh: "拇指精准抵住牛奶盒折翼下方平整侧壁与罐身中段，避免顶盖塌陷打滑。"
      }
    },
    {
      id: "medicine_pack",
      cat: "sorting",
      catEn: "MULTI-OBJECT PACKING",
      catZh: "多物装箱",
      name: "Medicine Shoebox Pack",
      nameZh: "药品鞋盒打包",
      sr: 82.5, pyrua: 90.5, touch: 72.0,
      shiftEn: "NONE (STANDARD)", shiftZh: "标准设定 (None)", isFullShift: false,
      rounds: 9, calls: 19, rej: 0,
      video: "assets/videos/sim_medicine_pack.mp4",
      poster: "assets/videos/posters/sim_medicine_pack.jpg",
      descEn: "Centers the open shoebox with the left hand, then packs the pill bottle, slim toothpaste tube, and dark hydrating oil vial cleanly inside.",
      descZh: "左手先将敞口鞋盒移至桌面中央，随后双臂配合将药瓶、细长牙膏管与保湿油小瓶依次稳妥装入盒内。",
      roles: {
        planEn: "Repositions the shoebox container first so all three medical items share collision-free drop zones.",
        planZh: "先居中定位鞋盒容器，为后续三件医疗用品创造无碰撞投放空间。",
        fourfEn: "Adjusts narrow finger spread for the slim toothpaste tube and small oil vial without rim collisions.",
        fourfZh: "针对细长牙膏与小瓶收缩四指间距，避免放入盒内时刮碰盒壁。",
        thumbEn: "Applies lower-wall box opposition and light cylindrical pinch across varying bottle radii.",
        thumbZh: "先对鞋盒下侧壁施力定位，再针对不同直径药瓶提供稳定对掌捏持。"
      }
    },
    {
      id: "trash_disposal",
      cat: "articulated",
      catEn: "ARTICULATED CLEANUP",
      catZh: "铰接清理",
      name: "Trash Disposal",
      nameZh: "掀盖垃圾分类清理",
      sr: 79.0, pyrua: 64.0, touch: 67.0,
      shiftEn: "FULL SHIFT (SPATIAL + VISUAL)", shiftZh: "双重偏移 (Full Shift)", isFullShift: true,
      rounds: 9, calls: 19, rej: 0,
      video: "assets/videos/sim_trash_disposal.mp4",
      poster: "assets/videos/posters/sim_trash_disposal.jpg",
      descEn: "Flips open the articulated trash bin lid under Full shift, then sequentially clears crumpled paper, plastic bottle, and deformable banana peel into the bin.",
      descZh: "在 Full 双重分布偏移场景下先掀开铰接垃圾桶盖，再依次清理纸团、塑料瓶与扁平香蕉皮投入桶内。",
      roles: {
        planEn: "Executes non-prehensile lid opening first, then dispatches right/left arms by object side.",
        planZh: "先执行非抓取式掀盖动作，再按物体方位调度左右手依次投放。",
        fourfEn: "Low-clearance sweep enclosure captures the flat banana peel cleanly off the tabletop.",
        fourfZh: "贴桌低间隙四指包络，稳定拾起扁平易滑的香蕉皮与纸团。",
        thumbEn: "1.60 N vertical thumb-barrel opposition stabilizes the bottle before high-clearance release.",
        thumbZh: "以 1.60 N 拇指中段对掌稳持塑料瓶，避开桶沿完成精准投放。"
      }
    },
    {
      id: "baking_tray",
      cat: "arrange",
      catEn: "TABLETOP ARRANGEMENT",
      catZh: "桌面整理",
      name: "Baking Tray Prep",
      nameZh: "烘焙托盘备料",
      sr: 74.5, pyrua: 68.0, touch: 33.0,
      shiftEn: "NONE (STANDARD)", shiftZh: "标准设定 (None)", isFullShift: false,
      rounds: 8, calls: 16, rej: 0,
      video: "assets/videos/sim_baking_tray.mp4",
      poster: "assets/videos/posters/sim_baking_tray.jpg",
      descEn: "Loads pastry brush, flat spatula, pudding carton, and gelatin carton onto the baking tray with role-factored grasps (+29.3 pp over Planner + Hand ablation).",
      descZh: "右臂先拾取烘焙刷与扁平锅铲入盘，左臂再宽距夹持布丁盒与明胶盒码放整齐（消融实验领先单体手 +29.3 pp）。",
      roles: {
        planEn: "Places flat utensils (brush, spatula) first with right hand, then boxed ingredients with left hand.",
        planZh: "先由右手放置扁平工具（刷子与锅铲），再由左手码放盒装原料。",
        fourfEn: "Executes top-down straddle over the slim brush and wide-span opposing pinch on paper cartons.",
        fourfZh: "对细刷采用自上而下跨握，对纸盒切换宽距侧壁对掌夹持。",
        thumbEn: "Locks rigidly at the spatula handle–blade junction to prevent rotational torque slip.",
        thumbZh: "拇指卡定在锅铲柄与铲面交界处，防止细长铲身旋转滑落。"
      }
    },
    {
      id: "fridge_fruit",
      cat: "articulated",
      catEn: "ARTICULATED DOORS",
      catZh: "双门冰箱收纳",
      name: "Fridge Fruit Shelf Sorting",
      nameZh: "冰箱双门水果分层收纳",
      sr: 59.5, pyrua: 20.5, touch: 59.5,
      shiftEn: "NONE (STANDARD)", shiftZh: "标准设定 (None)", isFullShift: false,
      rounds: 16, calls: 22, rej: 0,
      video: "assets/videos/sim_fridge_fruit.mp4",
      poster: "assets/videos/posters/sim_fridge_fruit.jpg",
      descEn: "Relays the banana out of door-swing range, opens both upper and lower articulated fridge doors, and shelves the apple, banana, and lemon cleanly (+39.0 pp over PyRUA-Dex†).",
      descZh: "先将香蕉移出开门扫掠区，再依次打开冰箱上下双门并将苹果、香蕉与柠檬稳妥收入搁板（领先 PyRUA-Dex† +39.0 pp）。",
      roles: {
        planEn: "Clears door sweep zone via relay, opens both articulated doors, then plans collision-free shelf entry.",
        planZh: "先挪离门扇扫掠区、再依次打开上下双门，最后规划无碰撞入柜路径。",
        fourfEn: "Maintains stable locked grip (86 N contact margin) while threading past narrow door clearance.",
        fourfZh: "穿越狭窄门缝送入搁板时保持稳固触觉锁握不松脱。",
        thumbEn: "Curved-axis opposition adapts to curved banana, spherical apple, and small lemon.",
        thumbZh: "自适应弯曲香蕉、圆润苹果与小柠檬的对掌锚点，确保贴壁轻放不滚落。"
      }
    },
    {
      id: "stationery",
      cat: "sorting",
      catEn: "IN-HAND REORIENTATION",
      catZh: "精细文具归类",
      name: "Stationery Category Sorting",
      nameZh: "文具分类与竖直插筒",
      sr: 40.5, pyrua: 49.0, touch: 38.5,
      shiftEn: "NONE (STANDARD)", shiftZh: "标准设定 (None)", isFullShift: false,
      rounds: 10, calls: 22, rej: 0,
      video: "assets/videos/sim_stationery.mp4",
      poster: "assets/videos/posters/sim_stationery.jpg",
      descEn: "Grasps and reorients slender marker & gray pen vertically into the wooden pen holder, then sorts glue stick and AA battery into the blue organizer tray.",
      descZh: "抓起细长马克笔与灰笔并空中竖直旋正插入笔筒，再将胶棒与电池精准归类放入蓝色收纳盒。",
      roles: {
        planEn: "Couples marker/pen pick with explicit upright reorientation before pen-holder insertion.",
        planZh: "为细长笔类显式编排「抓取 → 竖直旋正 → 插筒」序列，随后分拣胶棒与电池。",
        fourfEn: "Maintains continuous opposing support across slender shafts during slow coupled reorientation.",
        fourfZh: "在慢速耦合旋正过程中以四指维持细笔杆的连续包络支撑。",
        thumbEn: "Precision fingertip opposition aligns pen axis vertically and gently seats the small battery.",
        thumbZh: "指尖高精度对掌校准笔身竖直轴线，并轻柔夹放微型电池。"
      }
    }
  ];

  const REAL_TASKS = [
    {
      id: "block_sorting",
      catEn: "SORTING & PLACEMENT",
      catZh: "双臂分拣与码放",
      name: "Block Sorting",
      nameZh: "双臂颜色方块分拣",
      sr: 88.0, trials: "22 / 25",
      video: "assets/videos/real_block_sorting.mp4?v=20261229b",
      poster: "assets/videos/posters/real_block_sorting.jpg?v=20261229b",
      descEn: "Dual-arm humanoid sorts scattered small colored blocks onto matching reference color zones across standard, spatial, appearance, and clutter shifts.",
      descZh: "双臂人形机器人将桌面散落的小色块按颜色精准分拣至对应大色块旁，覆盖位置、外观与杂物干扰。",
      roles: {
        planEn: "Alternates left and right Sharpa hands based on block hemisphere and clutter clearance.",
        planZh: "依据目标色块所在桌面分区动态分配左/右 Sharpa 灵巧手协同作业。",
        fourfEn: "4-channel finger-level tactile limits verify balanced lateral contact on crisp wooden cubes.",
        fourfZh: "4 通道指级触觉阈值实时核验四指对木块侧壁的均衡贴合。",
        thumbEn: "1-channel thumb contact verification catches missed thumb engagement before lifting.",
        thumbZh: "1 通道拇指触觉校验在提拉前拦截拇指漏触，避免半空滑落。"
      }
    },
    {
      id: "pour_water",
      catEn: "ARTICULATED POURING",
      catZh: "双臂协作倒水",
      name: "Pour Water",
      nameZh: "双臂移杯与精准倒水",
      sr: 68.0, trials: "17 / 25",
      video: "assets/videos/real_pour_water.mp4?v=20261229b",
      poster: "assets/videos/posters/real_pour_water.jpg?v=20261229b",
      descEn: "Right hand centers the target cup while the left tactile hand acquires the transparent water bottle, lifts, and tilts cleanly to pour into the cup.",
      descZh: "右手将目标纸杯移至中央对齐，左手触觉灵巧手稳握透明水瓶抬起并平缓倾倒注水入杯。",
      roles: {
        planEn: "Coordinates cup centering with bottle grasp, transit height, and controlled pouring tilt.",
        planZh: "全局协调先移杯对齐、再抓瓶抬升并执行受控倾角倒水。",
        fourfEn: "Opposed 4-finger cylindrical wrap stabilizes the deformable transparent plastic bottle during tilt.",
        fourfZh: "四指圆柱包络在倾倒重力矩变化时稳固托住易变形透明水瓶。",
        thumbEn: "Maintains steady opposing clamp force against bottle slip; residual errors stem from fine spout alignment.",
        thumbZh: "拇指维持恒定对掌夹持力防滑；剩余失败主要来自精细壶口对准误差。"
      }
    },
    {
      id: "place_in_bag",
      catEn: "BIMANUAL DEFORMABLE",
      catZh: "双臂柔性布袋协作",
      name: "Place in Bag",
      nameZh: "双臂撑袋与软体装袋",
      sr: 84.0, trials: "21 / 25",
      video: "assets/videos/real_place_in_bag.mp4?v=20261229b",
      poster: "assets/videos/posters/real_place_in_bag.jpg?v=20261229b",
      descEn: "Left hand stabilizes the deformable cloth bag rim open while the right hand grasps the plush yellow duck and inserts it cleanly into the bag.",
      descZh: "左手撑稳柔性方格布袋袋口，右手抓起黄色毛绒小鸭平稳投入袋中。",
      roles: {
        planEn: "Holds bag opening stabilized on one hand while dynamically binding (T, F) to the active duck-grasping hand.",
        planZh: "一手持续锁定撑开袋口，动态将（拇指，四指）智能体绑定至抓取小鸭的主操作手。",
        fourfEn: "Logs ulnar-heavy load (3.39 N) on soft plush geometry and sends directional cue to rebalance.",
        fourfZh: "在软体绒毛鸭上检测到尺侧偏载（3.39 N）时向拇指发送方向纠偏线索。",
        thumbEn: "Physical trace: when thumb falls to 0.34 N, adjusts rim angle 45° → 35° before lifting cleanly.",
        thumbZh: "真机实录：当拇指触力跌至 0.34 N 时，非对称将沿口角由 45° 调至 35° 后一次成功提拉。"
      }
    },
    {
      id: "grasp_pepper",
      catEn: "IRREGULAR ORGANIC",
      catZh: "不规则果蔬抓取",
      name: "Grasp Pepper",
      nameZh: "不规则红彩椒触觉抓取",
      sr: 76.0, trials: "19 / 25",
      video: "assets/videos/real_grasp_pepper.mp4?v=20261229b",
      poster: "assets/videos/posters/real_grasp_pepper.jpg?v=20261229b",
      descEn: "Grasps and lifts an irregular, low-friction red bell pepper under pose, clutter, and novel-object variations via tactile over/under-pressure protection.",
      descZh: "面对表面光滑且外形不规则的红彩椒及杂物干扰，通过欠压/过压触觉保护稳定抓起并举升。",
      roles: {
        planEn: "Selects nearest hand and top-side approach tailored to irregular organic surface curvature.",
        planZh: "结合不规则果蔬曲率选择最近操作手与顶侧协同接近路径。",
        fourfEn: "Detects overpressure wedging (9.27–17.59 N) across finger channels and avoids crushing.",
        fourfZh: "四指通道实时检测 9.27–17.59 N 过压卡滞风险，防止挤伤或弹飞果蔬。",
        thumbEn: "Detects thumb under-contact (0.00–0.34 N) and dispatches in-place reclamp or safe pre-lift abort.",
        thumbZh: "识别 0.00–0.34 N 拇指欠接触，即时触发原地重夹或提拉前安全中止。"
      }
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
     2. TRANSPARENT-TO-FROSTED TOPBAR, PROGRESS LINE & SCROLL SPY
     ======================================================================== */
  function setupTopNav() {
    const nav = document.getElementById("topnav");
    const navProg = document.getElementById("nav-prog");
    const cover = document.getElementById("top");
    const links = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const secs = links.map((a) => document.getElementById(a.getAttribute("href").slice(1)));
    let ticking = false;

    function update() {
      ticking = false;
      const coverH = cover ? cover.offsetHeight : 620;
      if (nav) nav.classList.toggle("solid", window.scrollY > coverH - 92);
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
     3. FULL-VIEWPORT REAL-WORLD VIDEO COVER REEL + FLOATING KPI COUNT-UP
     ======================================================================== */
  function setupHeroCover() {
    const cover = document.getElementById("top");
    const video = document.getElementById("hero-video");
    const tabs = Array.from(document.querySelectorAll("#hero-tabs .reel-btn"));
    const ppBtn = document.getElementById("cover-pp");
    if (!cover || !video || !tabs.length) return;

    let cur = 0;
    let paused = reduceMotion;
    let inView = true;
    let lastEndCheck = 0;

    function syncPP() {
      if (!ppBtn) return;
      ppBtn.setAttribute("aria-pressed", String(paused));
      ppBtn.setAttribute("aria-label", paused ? "Play hero reel" : "Pause hero reel");
      ppBtn.innerHTML = paused ? ICON_PLAY : ICON_PAUSE;
    }

    function selectReel(idx) {
      cur = (idx + REAL_TASKS.length) % REAL_TASKS.length;
      const item = REAL_TASKS[cur];
      tabs.forEach((b, k) => {
        b.setAttribute("aria-pressed", String(k === cur));
        const fill = b.querySelector(".reel-track i");
        if (fill) fill.style.transform = "scaleX(0)";
      });
      const curSrc = video.getAttribute("src") || "";
      if (curSrc !== item.video) {
        video.poster = item.poster;
        video.setAttribute("src", item.video);
      }
      video.loop = false;
      const onReady = () => {
        cover.classList.add("has-video");
        video.playbackRate = 1.0;
        if (!paused && inView) {
          const p = video.play();
          if (p && p.catch) p.catch(() => {});
        }
      };
      video.onloadeddata = onReady;
      if (video.readyState >= 2) onReady();
      video.onended = () => {
        if (!paused) selectReel(cur + 1);
      };
    }

    tabs.forEach((b, i) => b.addEventListener("click", () => selectReel(i)));
    if (ppBtn) {
      ppBtn.addEventListener("click", () => {
        paused = !paused;
        if (paused) video.pause();
        else { const p = video.play(); if (p && p.catch) p.catch(() => {}); }
        syncPP();
      });
      syncPP();
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => {
        inView = es[0].isIntersecting;
        if (!inView) video.pause();
        else if (!paused) video.play().catch(() => {});
      }, { threshold: 0.1 }).observe(cover);
    }

    function tick(now) {
      if (!document.hidden && !paused && inView && video.duration) {
        const fill = tabs[cur].querySelector(".reel-track i");
        const frac = Math.min(1, video.currentTime / video.duration);
        if (fill) fill.style.transform = `scaleX(${frac.toFixed(3)})`;
        if (frac > 0.995 && now - lastEndCheck > 1000) {
          lastEndCheck = now;
          selectReel(cur + 1);
        }
      }
      requestAnimationFrame(tick);
    }

    selectReel(0);
    requestAnimationFrame(tick);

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
     4. DARK-HUD 1+4 ANATOMICAL HAND TACTILE WORKBENCH (#tactile-wb)
     ======================================================================== */
  function setupTactileWorkbench() {
    const root = document.getElementById("tactile-wb");
    if (!root) return;

    const SCENARIOS = [
      {
        bannerCls: "cyan",
        bannerEn: "⇄ Parallel pre-grasp negotiation locks expected contact profile \\(b_t\\) before tactile closure.",
        bannerZh: "⇄ 抓前并行协商在触觉闭合前锁定预期接触剖面 \\(b_t\\)。",
        svgStatusEn: "PRE-GRASP NEGOTIATION",
        svgStatusZh: "抓前并行协商",
        fTagEn: "ENCLOSE", fTagZh: "四指包络",
        tTagEn: "OPPOSE",  tTagZh: "拇指对掌",
        fTextEn: "Proposes cylindrical 4-finger enclosure around the target sidewall with spread & per-finger force limits.",
        fTextZh: "提出围绕目标侧壁的四指包络策略，并与拇指并行确认张开度与单指力限。",
        tTextEn: "Proposes object-relative SE(3) opposition pad (45° rim) opposite the 4-finger cradle prior to closure.",
        tTextZh: "在柔顺闭合前提出相对物体的 SE(3) 拇指对掌锚点（沿口 45°）。",
        f4: [1.85, 2.04, 1.56, 1.08],
        th: [1.92, 1.26, 0.58],
        gatePct: 68, gateTxt: "PLAN", gateCol: "#0284C7",
        fColors: ["#0284C7", "#0284C7", "#38BDF8", "#38BDF8"],
        tColor: "#F97316",
        oppCol: "#38BDF8",
        objStroke: "#38BDF8",
        thumbPos: [254, 186],
        ring: 0, trust: 0, arc: 0,
        code: '// Phase 1: Parallel Role Proposal\nF -> { mode: "enclose", spread: 0.42, f_max_N: 2.40 }\nT -> { rim_deg: 45, clamp_N: 1.80, expected_b: "oppose_ok" }'
      },
      {
        bannerCls: "",
        bannerEn: "✓ Deterministic pre-lift verification passed (\\(\\mathcal{V}_t = \\emptyset\\)) → 85.4% Fast Path Lift with 0 extra LLM calls (1.74 s).",
        bannerZh: "✓ 确定性提拉前核验通过（\\(\\mathcal{V}_t = \\emptyset\\)）→ 85.4% 快速通道零额外大模型调用直接提拉（1.74 秒）。",
        svgStatusEn: "FAST PATH · LIFT ✓",
        svgStatusZh: "快速通道 · 直接提拉 ✓",
        fTagEn: "VERIFIED ✓", fTagZh: "包络通过 ✓",
        tTagEn: "LOCKED ✓",   tTagZh: "对掌通过 ✓",
        fTextEn: "Measured 12-ch / 4-ch forces match expected enclosure cleanly—zero unilateral push and zero finger overload.",
        fTextZh: "实测四指触觉与预期包络完全吻合，无单侧推挤或单指过载异常。",
        tTextEn: "Distal thumb opposition locks solidly at 2.10 N against the 4-finger cradle; verifier clears immediate lift.",
        tTextZh: "远端拇指以 2.10 N 稳固对掌锁紧，确定性校验直接放行提拉（零额外 token）。",
        f4: [2.10, 2.25, 1.82, 1.24],
        th: [2.10, 1.44, 0.65],
        gatePct: 100, gateTxt: "LIFT", gateCol: "#0D9488",
        fColors: ["#0D9488", "#0D9488", "#14B8A6", "#14B8A6"],
        tColor: "#14B8A6",
        oppCol: "#2DD4BF",
        objStroke: "#14B8A6",
        thumbPos: [248, 186],
        ring: 0, trust: 0, arc: 0,
        code: '// Phase 2: Deterministic Pre-Lift Gate (0 extra LLM calls)\nverify(obs_F, obs_T, b_t) => V_t = EMPTY\naction: execute_lift_and_place()   // 85.4% fast path · 1.74 s'
      },
      {
        bannerCls: "warn",
        bannerEn: "⚠ Tactile discrepancy detected: Thumb under-contact (0.34 N) vs. ulnar-heavy 4-finger load (3.39 N) → Veto Lift.",
        bannerZh: "⚠ 触觉违例拦截：拇指欠接触（0.34 N）且四指尺侧偏载（3.39 N）→ 否决提拉并启动双角色协商。",
        svgStatusEn: "VETO LIFT · 0.34 N SLIP",
        svgStatusZh: "拦截提拉 · 拇指 0.34 N 滑脱",
        fTagEn: "ULNAR 3.39N", fTagZh: "尺侧偏载 3.39N",
        tTagEn: "VETO 0.34N",  tTagZh: "否决 0.34N",
        fTextEn: "Ring & Little fingers carry 2.95–3.39 N while Index drops; sends inward rotation cue to Thumb while holding support.",
        fTextZh: "无名指与小指承力偏重（2.95–3.39 N），四指保持支撑并向拇指发送内旋方向纠偏线索。",
        tTextEn: "Thumb pad slipped (0.34 N < threshold); vetoes lift under priority Abort ≻ Reposition ≻ Reclamp ≻ Lift.",
        tTextZh: "拇指指尖滑脱（0.34 N 低于阈值），依据安全优先级否决提拉并请求沿口移位重抓。",
        f4: [0.65, 1.12, 2.95, 3.39],
        th: [0.34, 0.12, 0.05],
        gatePct: 26, gateTxt: "VETO", gateCol: "#DC2626",
        fColors: ["#64748B", "#38BDF8", "#EF4444", "#DC2626"],
        tColor: "#DC2626",
        oppCol: "#EF4444",
        objStroke: "#EF4444",
        thumbPos: [264, 200],
        ring: 1, trust: 0, arc: 0,
        code: '// Phase 3: Parallel Tactile Violation Diagnosis\nF -> { diag: "ulnar_heavy_3.39N", cue: "rotate_rim_inward", vote: "REPOSITION" }\nT -> { diag: "thumb_under_0.34N", veto: "BLOCK_LIFT",       vote: "REPOSITION" }'
      },
      {
        bannerCls: "",
        bannerEn: "✓ Trust-region recovery \\(\\hat{x}_t \\in \\mathcal{B}(x_t, \\rho)\\): Rim angle shifts 45° → 35°, re-check passes & lifts cleanly.",
        bannerZh: "✓ 信赖域有界恢复 \\(\\hat{x}_t \\in \\mathcal{B}(x_t, \\rho)\\)：拇指沿口角 45° → 35°，确定性复检零调用通过。",
        svgStatusEn: "RIM 45°→35° · RE-CHECK ✓",
        svgStatusZh: "沿口 45°→35° · 复检通过 ✓",
        fTagEn: "BALANCED ✓", fTagZh: "受力均衡 ✓",
        tTagEn: "TRUST-REG ✓", tTagZh: "信赖域锁定 ✓",
        fTextEn: "After release & re-approach at 35° rim angle, 4-finger enclosure redistributes evenly across Index–Ring (1.76–2.12 N).",
        fTextZh: "在 35° 沿口角重新接近闭合后，四指受力均匀回归至食指—无名指区间（1.76–2.12 N）。",
        tTextEn: "Projected pose inside trust region engages distal thumb pad squarely (1.96 N); deterministic re-check clears lift.",
        tTextZh: "信赖域投影后的修正位姿使拇指稳固压实（1.96 N），复检直接放行提拉（占握手修复的 67.4%）。",
        f4: [1.95, 2.12, 1.76, 1.15],
        th: [1.96, 1.32, 0.62],
        gatePct: 100, gateTxt: "PASS", gateCol: "#0D9488",
        fColors: ["#0284C7", "#0284C7", "#38BDF8", "#38BDF8"],
        tColor: "#14B8A6",
        oppCol: "#2DD4BF",
        objStroke: "#14B8A6",
        thumbPos: [248, 178],
        ring: 0, trust: 1, arc: 1,
        code: '// Phase 4: Bounded Asymmetric Recovery (Physical Trace)\nx_hat = Proj(B(x_t, rho))    // Thumb rim_deg: 45 -> 35 deg\nverify(obs_F, obs_T, b_t) => PASS (thumb 1.96 N) -> LIFT'
      }
    ];

    const tabs = Array.from(root.querySelectorAll(".wb-tab"));
    const autoBtn = document.getElementById("wb-autoplay");
    const elBanner = document.getElementById("wb-banner");
    const elSvgStatus = document.getElementById("hw-svg-status");
    const elObj = document.getElementById("hw-obj");
    const elOpp = document.getElementById("hw-opp-line");
    const elThumbG = document.getElementById("hw-thumb");
    const elThNode = document.getElementById("n-th");
    const elThRing = document.getElementById("n-th-ring");
    const elThTrust = document.getElementById("n-th-trust");
    const elArc = document.getElementById("hw-arc");
    const fNodeIds = ["n-idx", "n-mid", "n-rng", "n-lit"];

    const elFTag = document.getElementById("rc-f-tag");
    const elFText = document.getElementById("rc-f-text");
    const elTTag = document.getElementById("rc-t-tag");
    const elTText = document.getElementById("rc-t-text");
    const elCode = document.getElementById("wb-code");

    if (elThumbG) elThumbG.style.transition = "transform 0.55s cubic-bezier(.22,1,.36,1)";
    [elThRing, elThTrust, elArc].forEach((el) => {
      if (el) el.style.transition = "opacity 0.38s ease";
    });
    [...fNodeIds.map((id) => document.getElementById(id)), elThNode].forEach((el) => {
      if (el) el.style.transition = "fill 0.35s ease";
    });

    const setBar = (idB, idV, val, max, col, txtOverride) => {
      const b = document.getElementById(idB);
      const v = document.getElementById(idV);
      if (b) {
        const pct = txtOverride ? val : Math.min(100, (val / max) * 100);
        b.style.width = `${pct.toFixed(0)}%`;
        b.style.background = col;
      }
      if (v) v.textContent = txtOverride || `${val.toFixed(2)} N`;
    };

    let cur = 0;
    let paused = reduceMotion;
    let inView = true;
    let timer = null;

    function syncAutoBtn() {
      if (!autoBtn) return;
      autoBtn.textContent = paused
        ? (isZh() ? "继续轮播" : "Resume cycle")
        : (isZh() ? "暂停轮播" : "Pause cycle");
      autoBtn.setAttribute("aria-pressed", String(paused));
    }

    function applyScenario(idx) {
      cur = (idx + SCENARIOS.length) % SCENARIOS.length;
      const sc = SCENARIOS[cur];
      const zh = isZh();

      tabs.forEach((b, i) => b.classList.toggle("active", i === cur));

      if (elBanner) {
        elBanner.className = `wb-banner${sc.bannerCls ? " " + sc.bannerCls : ""}`;
        elBanner.textContent = zh ? sc.bannerZh : sc.bannerEn;
        renderMath(elBanner);
      }
      if (elSvgStatus) elSvgStatus.textContent = zh ? sc.svgStatusZh : sc.svgStatusEn;
      if (elObj) elObj.setAttribute("stroke", sc.objStroke);
      if (elOpp) elOpp.setAttribute("stroke", sc.oppCol);
      if (elThumbG) elThumbG.setAttribute("transform", `translate(${sc.thumbPos[0]} ${sc.thumbPos[1]})`);
      if (elThNode) elThNode.setAttribute("fill", sc.tColor);
      if (elThRing) elThRing.setAttribute("opacity", String(sc.ring));
      if (elThTrust) elThTrust.setAttribute("opacity", String(sc.trust));
      if (elArc) elArc.setAttribute("opacity", String(sc.arc));

      fNodeIds.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.setAttribute("fill", sc.fColors[i]);
      });

      if (elFTag) elFTag.textContent = zh ? sc.fTagZh : sc.fTagEn;
      if (elFText) elFText.textContent = zh ? sc.fTextZh : sc.fTextEn;
      if (elTTag) elTTag.textContent = zh ? sc.tTagZh : sc.tTagEn;
      if (elTText) elTText.textContent = zh ? sc.tTextZh : sc.tTextEn;
      if (elCode) elCode.textContent = sc.code;

      const isWarn = sc.bannerCls === "warn";
      setBar("fb-i", "fv-i", sc.f4[0], 3.6, isWarn ? "#94A3B8" : "#0284C7");
      setBar("fb-m", "fv-m", sc.f4[1], 3.6, "#0284C7");
      setBar("fb-r", "fv-r", sc.f4[2], 3.6, isWarn ? "#DC2626" : "#38BDF8");
      setBar("fb-l", "fv-l", sc.f4[3], 3.6, isWarn ? "#DC2626" : "#38BDF8");

      setBar("fb-t1", "fv-t1", sc.th[0], 2.8, isWarn ? "#DC2626" : "#EA580C");
      setBar("fb-t2", "fv-t2", sc.th[1], 2.8, "#F97316");
      setBar("fb-t3", "fv-t3", sc.th[2], 2.8, "#FB923C");
      setBar("fb-st", "fv-st", sc.gatePct, 100, sc.gateCol, sc.gateTxt);
    }

    function resetTimer() {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        if (!paused && inView && !document.hidden) applyScenario(cur + 1);
      }, 5600);
    }

    tabs.forEach((b) => b.addEventListener("click", () => {
      applyScenario(parseInt(b.getAttribute("data-sc"), 10) || 0);
      resetTimer();
    }));
    if (autoBtn) {
      autoBtn.addEventListener("click", () => {
        paused = !paused;
        syncAutoBtn();
      });
      syncAutoBtn();
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0.15 }).observe(root);
    }
    if (window.DUAEVO_I18N) {
      window.DUAEVO_I18N.onChange(() => {
        syncAutoBtn();
        applyScenario(cur);
      });
    }

    applyScenario(0);
    resetTimer();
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
     6. FRAMED OBSIDIAN SIMULATOR DECK (ALL 8 BENCH2DEX TASKS)
     ======================================================================== */
  function setupSimulatorShowcase() {
    const tabsEl = document.getElementById("sim-ep-tabs");
    const video = document.getElementById("sim-video");
    const scrub = document.getElementById("sim-scrub");
    const timeEl = document.getElementById("sim-time");
    const ppBtn = document.getElementById("sim-pp");
    const speedBtns = Array.from(document.querySelectorAll("#sim-speed button"));
    const gallery = document.getElementById("sim-gallery");
    const catBtns = Array.from(document.querySelectorAll("#sim-cat-filter .fpill"));
    if (!tabsEl || !video || !gallery) return;

    let curId = SIM_TASKS[0].id;
    let curCat = "all";
    let curSpeed = 1.0;
    let isScrubbing = false;

    function syncPP() {
      if (!ppBtn) return;
      ppBtn.innerHTML = video.paused ? ICON_PLAY : ICON_PAUSE;
      ppBtn.setAttribute("aria-label", video.paused ? "Play simulator video" : "Pause simulator video");
    }

    function renderTabs() {
      const zh = isZh();
      tabsEl.innerHTML = SIM_TASKS.map((t) => `
        <button type="button" class="ep-pill" data-id="${t.id}" aria-pressed="${t.id === curId}">
          <span>${zh ? t.nameZh : t.name}</span>
          <span class="ep-sr">${t.sr.toFixed(1)}%</span>
        </button>`).join("");
      tabsEl.querySelectorAll(".ep-pill").forEach((b) => {
        b.addEventListener("click", () => selectTask(b.getAttribute("data-id"), false));
      });
    }

    function renderMeta(t) {
      const zh = isZh();
      const elBadge = document.getElementById("sim-hud-badge");
      if (elBadge) elBadge.textContent = zh ? "官方评测成功 · BENCH2DEX" : "OFFICIAL SUCCESS · BENCH2DEX";
      document.getElementById("sim-meta-cat").textContent = zh ? t.catZh : t.catEn;
      document.getElementById("sim-meta-title").textContent = zh ? t.nameZh : t.name;
      document.getElementById("sim-meta-sr").textContent = `${t.sr.toFixed(1)}% SR`;
      document.getElementById("sim-meta-desc").textContent = zh ? t.descZh : t.descEn;
      document.getElementById("sim-st-rounds").textContent = String(t.rounds);
      document.getElementById("sim-st-calls").textContent = String(t.calls);
      document.getElementById("sim-st-rej").textContent = String(t.rej);
      document.getElementById("sim-hud-shift").textContent = zh ? t.shiftZh : t.shiftEn;

      document.getElementById("sim-meta-bars").innerHTML = `
        <div class="dos-brow ours"><span>DUA-Evo</span><div class="dos-btrk"><i style="width:${t.sr}%;background:linear-gradient(90deg,#0D9488,#2DD4BF)"></i></div><span>${t.sr.toFixed(1)}%</span></div>
        <div class="dos-brow"><span>PyRUA-Dex†</span><div class="dos-btrk"><i style="width:${t.pyrua}%;background:#38BDF8"></i></div><span>${t.pyrua.toFixed(1)}%</span></div>
        <div class="dos-brow"><span>TouchWAM</span><div class="dos-btrk"><i style="width:${t.touch}%;background:#64748B"></i></div><span>${t.touch.toFixed(1)}%</span></div>`;

      document.getElementById("sim-meta-roles").innerHTML = `
        <div class="dos-role r-p"><b>${zh ? "规划器 P" : "Planner (P)"}</b>${zh ? t.roles.planZh : t.roles.planEn}</div>
        <div class="dos-role r-f"><b>${zh ? "四指 F (12-Ch)" : "4-Finger (12-Ch)"}</b>${zh ? t.roles.fourfZh : t.roles.fourfEn}</div>
        <div class="dos-role r-t"><b>${zh ? "拇指 T (3-Ch)" : "Thumb (3-Ch)"}</b>${zh ? t.roles.thumbZh : t.roles.thumbEn}</div>`;
    }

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

    function selectTask(id, scrollToTheater) {
      const t = SIM_TASKS.find((x) => x.id === id) || SIM_TASKS[0];
      curId = t.id;
      tabsEl.querySelectorAll(".ep-pill").forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-id") === curId)));
      gallery.querySelectorAll(".scard").forEach((c) => c.classList.toggle("is-selected", c.getAttribute("data-id") === curId));
      renderMeta(t);

      video.poster = t.poster;
      video.src = t.video;
      video.currentTime = 0;
      const startPlay = () => {
        video.playbackRate = curSpeed;
        if (!reduceMotion) { const p = video.play(); if (p && p.catch) p.catch(() => {}); }
        syncPP();
      };
      video.onloadedmetadata = startPlay;
      if (video.readyState >= 1) startPlay();
      if (scrollToTheater) {
        const st = document.getElementById("sim-studio");
        if (st) st.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
    }

    function renderGallery() {
      const zh = isZh();
      gallery.innerHTML = SIM_TASKS.map((t, idx) => `
        <div class="scard${t.id === curId ? " is-selected" : ""}" data-id="${t.id}" data-cat="${t.cat}">
          <div class="vid-tile">
            <video class="auto-vid" src="${t.video}" poster="${t.poster}" muted loop playsinline preload="metadata"></video>
            <div class="vt-top">
              <span class="vt-tag${t.isFullShift ? " shift" : ""}">${t.isFullShift ? "FULL SHIFT" : `0${idx + 1} · ${t.sr.toFixed(1)}%`}</span>
              <span class="vt-tag ok">${zh ? "成功 ✓" : "SUCCESS ✓"}</span>
            </div>
            <span class="vt-paused" hidden>${zh ? "已暂停" : "PAUSED"}</span>
          </div>
          <div class="scard-head">
            <b>${zh ? t.nameZh : t.name}</b>
            <button type="button" class="inspect-btn" data-inspect="${t.id}">${zh ? "影院详看 ↗" : "Inspect ↗"}</button>
          </div>
          <p class="scard-cap">${zh ? t.descZh : t.descEn}</p>
        </div>`).join("");

      gallery.querySelectorAll(".vid-tile").forEach((tile) => {
        const v = tile.querySelector("video");
        const badge = tile.querySelector(".vt-paused");
        tile.addEventListener("click", () => {
          if (v.paused) { v.play().catch(() => {}); if (badge) badge.hidden = true; }
          else { v.pause(); if (badge) badge.hidden = false; }
        });
      });
      gallery.querySelectorAll("[data-inspect]").forEach((btn) => {
        btn.addEventListener("click", () => selectTask(btn.getAttribute("data-inspect"), true));
      });
      applyFilter(curCat);
      observeAutoVideos(gallery);
    }

    catBtns.forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.getAttribute("data-fcat"))));

    speedBtns.forEach((b) => b.addEventListener("click", () => {
      curSpeed = parseFloat(b.getAttribute("data-spd")) || 1.0;
      speedBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      video.playbackRate = curSpeed;
    }));
    if (ppBtn) {
      ppBtn.addEventListener("click", () => {
        if (video.paused) video.play().catch(() => {});
        else video.pause();
        syncPP();
      });
    }
    video.addEventListener("play", syncPP);
    video.addEventListener("pause", syncPP);
    video.addEventListener("timeupdate", () => {
      if (!video.duration) return;
      if (!isScrubbing && scrub) scrub.value = String(Math.round((video.currentTime / video.duration) * 1000));
      if (timeEl) timeEl.textContent = `${video.currentTime.toFixed(1)} / ${video.duration.toFixed(1)} s`;
    });
    if (scrub) {
      scrub.addEventListener("pointerdown", () => { isScrubbing = true; });
      scrub.addEventListener("input", () => { if (video.duration) video.currentTime = (parseInt(scrub.value, 10) / 1000) * video.duration; });
      scrub.addEventListener("change", () => { isScrubbing = false; });
    }

    renderTabs();
    renderGallery();
    selectTask(curId, false);
    if (window.DUAEVO_I18N) {
      window.DUAEVO_I18N.onChange(() => {
        renderTabs();
        renderMeta(SIM_TASKS.find((x) => x.id === curId) || SIM_TASKS[0]);
        renderGallery();
      });
    }
  }

  /* ========================================================================
     7. LIGHT-MODE REAL-WORLD GALLERY (4 STABILIZED PHYSICAL TASKS)
     ======================================================================== */
  function setupRealWorldShowcase() {
    const tabsEl = document.getElementById("rw-ep-tabs");
    const video = document.getElementById("rw-video");
    const scrub = document.getElementById("rw-scrub");
    const timeEl = document.getElementById("rw-time");
    const ppBtn = document.getElementById("rw-pp");
    const speedBtns = Array.from(document.querySelectorAll("#rw-speed button"));
    const gallery = document.getElementById("rw-gallery");
    if (!tabsEl || !video || !gallery) return;

    let curId = REAL_TASKS[0].id;
    let curSpeed = 1.0;
    let isScrubbing = false;

    function syncPP() {
      if (!ppBtn) return;
      ppBtn.innerHTML = video.paused ? ICON_PLAY : ICON_PAUSE;
      ppBtn.setAttribute("aria-label", video.paused ? "Play real-world video" : "Pause real-world video");
    }

    function renderTabs() {
      const zh = isZh();
      tabsEl.innerHTML = REAL_TASKS.map((t) => `
        <button type="button" class="rw-tab" data-id="${t.id}" aria-pressed="${t.id === curId}">
          <span>${zh ? t.nameZh : t.name}</span>
          <span class="ep-sr">${t.sr.toFixed(1)}%</span>
        </button>`).join("");
      tabsEl.querySelectorAll(".rw-tab").forEach((b) => {
        b.addEventListener("click", () => selectReal(b.getAttribute("data-id"), false));
      });
    }

    function renderMeta(t) {
      const zh = isZh();
      const elBadge = document.getElementById("rw-hud-badge");
      if (elBadge) elBadge.textContent = zh ? "SHARPA WAVE W01-SE · 真机实拍" : "SHARPA WAVE W01-SE · REAL ROBOT";
      document.getElementById("rw-meta-cat").textContent = zh ? t.catZh : t.catEn;
      document.getElementById("rw-meta-title").textContent = zh ? t.nameZh : t.name;
      document.getElementById("rw-meta-sr").textContent = `${t.sr.toFixed(1)}% SR`;
      document.getElementById("rw-meta-desc").textContent = zh ? t.descZh : t.descEn;
      document.getElementById("rw-st-trials").textContent = t.trials;
      document.getElementById("rw-hud-trials").textContent = `${t.trials} ${zh ? "次试验" : "TRIALS"}`;
      document.getElementById("rw-meta-roles").innerHTML = `
        <div class="rw-role r-p"><b>${zh ? "规划器 P" : "Planner (P)"}</b>${zh ? t.roles.planZh : t.roles.planEn}</div>
        <div class="rw-role r-f"><b>${zh ? "四指 F (4-Ch)" : "4-Finger (4-Ch)"}</b>${zh ? t.roles.fourfZh : t.roles.fourfEn}</div>
        <div class="rw-role r-t"><b>${zh ? "拇指 T (1-Ch)" : "Thumb (1-Ch)"}</b>${zh ? t.roles.thumbZh : t.roles.thumbEn}</div>`;
    }

    function selectReal(id, scrollToStudio) {
      const t = REAL_TASKS.find((x) => x.id === id) || REAL_TASKS[0];
      curId = t.id;
      tabsEl.querySelectorAll(".rw-tab").forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute("data-id") === curId)));
      gallery.querySelectorAll(".rw-card").forEach((c) => c.classList.toggle("is-selected", c.getAttribute("data-id") === curId));
      renderMeta(t);

      video.poster = t.poster;
      video.src = t.video;
      video.currentTime = 0;
      const startPlay = () => {
        video.playbackRate = curSpeed;
        if (!reduceMotion) video.play().catch(() => {});
        syncPP();
      };
      video.onloadedmetadata = startPlay;
      if (video.readyState >= 1) startPlay();
      if (scrollToStudio) {
        const st = document.getElementById("rw-studio");
        if (st) st.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
    }

    function renderGallery() {
      const zh = isZh();
      gallery.innerHTML = REAL_TASKS.map((t, idx) => `
        <div class="rw-card${t.id === curId ? " is-selected" : ""}" data-id="${t.id}">
          <div class="vid-tile cover">
            <video class="auto-vid" src="${t.video}" poster="${t.poster}" muted loop playsinline preload="metadata"></video>
            <div class="vt-top">
              <span class="vt-tag">0${idx + 1} · ${t.trials}</span>
              <span class="vt-tag ok">${t.sr.toFixed(1)}% SR</span>
            </div>
            <span class="vt-paused" hidden>${zh ? "已暂停" : "PAUSED"}</span>
          </div>
          <div class="scard-head">
            <b>${zh ? t.nameZh : t.name}</b>
            <button type="button" class="inspect-btn" data-inspect="${t.id}">${zh ? "放大精看 ↗" : "Focus ↗"}</button>
          </div>
          <p class="scard-cap">${zh ? t.descZh : t.descEn}</p>
        </div>`).join("");

      gallery.querySelectorAll(".vid-tile").forEach((tile) => {
        const v = tile.querySelector("video");
        const badge = tile.querySelector(".vt-paused");
        tile.addEventListener("click", () => {
          if (v.paused) { v.play().catch(() => {}); if (badge) badge.hidden = true; }
          else { v.pause(); if (badge) badge.hidden = false; }
        });
      });
      gallery.querySelectorAll("[data-inspect]").forEach((btn) => {
        btn.addEventListener("click", () => selectReal(btn.getAttribute("data-inspect"), true));
      });
      observeAutoVideos(gallery);
    }

    speedBtns.forEach((b) => b.addEventListener("click", () => {
      curSpeed = parseFloat(b.getAttribute("data-spd")) || 1.0;
      speedBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      video.playbackRate = curSpeed;
    }));
    if (ppBtn) {
      ppBtn.addEventListener("click", () => {
        if (video.paused) video.play().catch(() => {});
        else video.pause();
        syncPP();
      });
    }
    video.addEventListener("play", syncPP);
    video.addEventListener("pause", syncPP);
    video.addEventListener("timeupdate", () => {
      if (!video.duration) return;
      if (!isScrubbing && scrub) scrub.value = String(Math.round((video.currentTime / video.duration) * 1000));
      if (timeEl) timeEl.textContent = `${video.currentTime.toFixed(1)} / ${video.duration.toFixed(1)} s`;
    });
    if (scrub) {
      scrub.addEventListener("pointerdown", () => { isScrubbing = true; });
      scrub.addEventListener("input", () => { if (video.duration) video.currentTime = (parseInt(scrub.value, 10) / 1000) * video.duration; });
      scrub.addEventListener("change", () => { isScrubbing = false; });
    }

    renderTabs();
    renderGallery();
    selectReal(curId, false);
    if (window.DUAEVO_I18N) {
      window.DUAEVO_I18N.onChange(() => {
        renderTabs();
        renderMeta(REAL_TASKS.find((x) => x.id === curId) || REAL_TASKS[0]);
        renderGallery();
      });
    }
  }

  /* ========================================================================
     8. SMART VIEWPORT AUTO-PLAY OBSERVER (video.auto-vid)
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
      }, { threshold: 0.25 });
    }
    (root || document).querySelectorAll("video.auto-vid").forEach((v) => vidIO.observe(v));
  }

  /* ========================================================================
     9. CLICK-TO-ZOOM FIGURE LIGHTBOX & BIBTEX COPY
     ======================================================================== */
  function setupLightbox() {
    const lb = document.getElementById("fig-lightbox");
    const lbImg = document.getElementById("fig-lb-img");
    const lbCap = document.getElementById("fig-lb-cap");
    const lbClose = document.getElementById("fig-lb-close");
    if (!lb || !lbImg) return;
    const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
    document.querySelectorAll(".zoomable-fig").forEach((img) => {
      img.addEventListener("click", () => {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || "";
        const fig = img.closest("figure");
        const cap = fig ? fig.querySelector("figcaption") : null;
        if (lbCap) lbCap.innerHTML = cap ? cap.innerHTML : "";
        lb.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target === lbClose) closeLb(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });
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
  document.addEventListener("DOMContentLoaded", () => {
    setupTopNav();
    setupHeroCover();
    setupTactileWorkbench();
    setupBenchmarkHub();
    renderTable("table-bench2dex", TABLE1_COLS, TABLE1_ROWS);
    renderTable("table-generalization", TABLE2_COLS, TABLE2_ROWS);
    renderTable("table-efficiency", TABLE3_COLS, TABLE3_ROWS);
    renderTable("table-ablation-roles", TABLE4A_COLS, TABLE4A_ROWS);
    renderTable("table-ablation-evo", TABLE4B_COLS, TABLE4B_ROWS);
    renderTable("table-realworld", TABLE5_COLS, TABLE5_ROWS);
    setupSimulatorShowcase();
    setupRealWorldShowcase();
    observeAutoVideos(document);
    setupLightbox();
    setupCopyBib();
  });
})();
