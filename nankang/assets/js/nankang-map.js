/* Nankang Interactive Park Map, Catalogue & Bilingual Controller */
(function () {
  "use strict";

  var ZONE_DATA = {
    zh: {
      production: {
        title: "01｜生產廠區",
        sub: "好食品的品質起點：從百年石輪子與製程見學認識義美。",
        items: [
          "(一)、內廠區各生產工廠",
          "(二)、調理食品製作示範",
          "(三)、現烘熱麵包製作示範",
          "(四)、設備展示區（含 1900~1910 古早榨甘蔗石輪子）"
        ],
        img: "assets/images/zone-production-stone-mill.webp",
        alt: "義美南崁廠區百年榨甘蔗石輪子與木架實景",
        href: "#production",
        btn: "前往生產廠區詳情"
      },
      ecology: {
        title: "02｜生態園區",
        sub: "生產與自然共存：水生生態池、老樹再生與環保水循環。",
        items: [
          "(一)、生態園",
          "(二)、榕樹園",
          "(三)、森林路道",
          "(四)、老樹再生~ 雀榕與血桐結婚 纏綿數十載的故事",
          "(五)、雨水收集",
          "(六)、廢水處理系統"
        ],
        img: "assets/images/zone-eco-pond-wide.webp",
        alt: "義美生態園區睡蓮水池、木棧道與綠蔭實景",
        href: "#ecology",
        btn: "前往生態園區詳情"
      },
      lifestyle: {
        title: "03｜生活館",
        sub: "匯聚歷史展館、門市選品與見學空間的園區核心。",
        items: [
          "(一)、見學餐廳（整修中）",
          "(二)、義美歷史文物展示館",
          "(三)、門市販賣區"
        ],
        img: "assets/images/lifestyle-fresh-bakery.webp",
        alt: "義美生活館現烤出爐麵包與吐司陳列",
        href: "#lifestyle",
        btn: "前往生活館詳情"
      },
      store: {
        title: "04｜門市逛大街",
        sub: "工廠現做、新鮮即時供應，追求天然健康取向。",
        items: [
          "工廠現做、新鮮即時供應，符合食品安全衛生及國際認證水準",
          "義美名點、現烤麵包、西點蛋糕、料理餐食、調理食品",
          "一般訂購及團購、節慶禮盒、囍餅、各項食品代工與敦親睦鄰優惠"
        ],
        img: "assets/images/store-aisle-walk.webp",
        alt: "義美南崁門市販賣區糖果餅乾禮盒貨架",
        href: "#store",
        btn: "前往門市特色詳情"
      },
      culture: {
        title: "05｜產業文化展示館",
        sub: "自 1934 年台北太平町出發，見證台灣飲食文化與製餅工藝。",
        items: [
          "義美的故事、人生禮俗、節慶禮俗與二十四節氣介紹",
          "義美生產文化：八億支冰棒冰模、牛奶糖紅銅煮鍋",
          "台灣之美，義美人生、退休設備及產品年代表、禮品中心"
        ],
        img: "assets/images/culture-exhibition-hall.webp",
        alt: "義美產業文化展示館台灣之美書法與傳統手推車展品",
        href: "#culture",
        btn: "前往文化展示詳情"
      }
    },
    en: {
      production: {
        title: "01 | Production Factory",
        sub: "Suppliers of quality foods recognized by international laboratories.",
        items: [
          "1. Production factories inside the Nankang park",
          "2. Prepared food making demonstration",
          "3. Freshly baked bread making demonstration",
          "4. Historic equipment display (1900–1910 stone sugar-cane mill)"
        ],
        img: "assets/images/zone-production-stone-mill.webp",
        alt: "Historic granite stone sugar-cane mill at I-Mei Nankang park",
        href: "#production",
        btn: "View Production Details"
      },
      ecology: {
        title: "02 | Eco Village",
        sub: "Ubiquitous ecological concepts where production meets nature.",
        items: [
          "1. Ecological water garden & koi pond",
          "2. Banyan grove & forest trail",
          "3. Old tree regeneration: strangler fig and blood tung story",
          "4. Rainwater harvesting & wastewater treatment system"
        ],
        img: "assets/images/zone-eco-pond-wide.webp",
        alt: "Ecological pond, wooden boardwalk, and tree canopy at I-Mei",
        href: "#ecology",
        btn: "View Eco Village Details"
      },
      lifestyle: {
        title: "03 | Life Stadium",
        sub: "Food matters! I-Mei is always there for you.",
        items: [
          "1. Apprentice Training Restaurant (Currently under renovation)",
          "2. I-Mei Historical Relics Exhibition Hall",
          "3. Direct Retail Store Area"
        ],
        img: "assets/images/lifestyle-fresh-bakery.webp",
        alt: "Freshly baked loaves and buns inside I-Mei Life Stadium",
        href: "#lifestyle",
        btn: "View Life Stadium Details"
      },
      store: {
        title: "04 | I-Mei Store",
        sub: "Freshly made at the factory with natural, healthy ingredients.",
        items: [
          "Freshly baked bread, pastries, cakes, and prepared foods",
          "Internationally certified food safety standards",
          "Group orders, festival gift boxes, wedding cakes & neighborhood offers"
        ],
        img: "assets/images/store-aisle-walk.webp",
        alt: "I-Mei direct retail store aisle and gift packs",
        href: "#store",
        btn: "View Retail Store Details"
      },
      culture: {
        title: "05 | Heritage Exhibition",
        sub: "Since 1934: preserving Taiwan's culinary traditions and relics.",
        items: [
          "I-Mei history from Yanping North Road (Da An Hospital site)",
          "Life ceremonies, festival customs & 24 solar terms",
          "Historic popsicle mold (800M popsicles) & milk caramel copper kettle"
        ],
        img: "assets/images/culture-exhibition-hall.webp",
        alt: "I-Mei cultural heritage hall and antique handcart",
        href: "#culture",
        btn: "View Heritage Collection"
      }
    }
  };

  var I18N = {
    zh: {
      page_title: "義美食品觀光工廠－南崁生產‧生態‧生活廠區（示範‧訓練‧見學館）",
      skip_main: "跳至主要內容",
      brand_title: "義美食品觀光工廠",
      brand_sub: "南崁生產‧生態‧生活廠區",
      nav_visit: "參觀須知",
      nav_map: "園區地圖",
      nav_prod: "生產與生態",
      nav_life: "生活與門市",
      nav_culture: "產業文化",
      nav_trans: "交通方式",
      nav_cta: "團體預約洽詢",
      lang_btn: "EN",
      hero_h1: "義美食品觀光工廠 — 生產‧生態‧生活廠區",
      hero_lead: "好食品的供應者 Since 1934。示範‧訓練‧見學館：平日目前因應人力關係暫不開放，假日採團體預約方式（參觀動線需專人帶領）。",
      hero_cta: "查看團體預約須知",
      hero_sec_cta: "互動園區地圖",
      visit_h2: "參觀須知與即時公告",
      visit_notice_title: "目前營運與開放公告",
      visit_notice_body: "平日：目前因應人力關係暫不開放。假日：採團體預約方式（參觀動線需專人帶領）。",
      visit_venue_label: "場館名稱",
      visit_venue_val: "義美南崁 示範‧訓練‧見學館（Training Center）",
      visit_addr_label: "園區地址",
      visit_addr_val: "桃園市蘆竹區南工路一段 11 號",
      visit_tel_label: "預約／洽詢專線",
      visit_fax_label: "傳真電話",
      visit_cs_label: "消費者客服專線",
      visit_email_label: "消費者信箱",
      visit_map_btn: "查看交通與路網圖",
      map_h2: "互動園區空間導覽圖",
      map_desc: "點選或使用鍵盤切換五大園區區域，出發前即可掌握見學動線與各館特色。",
      tab_zone_1: "01 生產廠區",
      tab_zone_2: "02 生態園區",
      tab_zone_3: "03 生活館",
      tab_zone_4: "04 門市逛大街",
      tab_zone_5: "05 產業文化展示館",
      pm_axis: "南工路一段 11 號 園區入口軸線",
      pm_z1_title: "01 生產廠區",
      pm_z1_l1: "內廠區生產工廠・調理與現烘示範",
      pm_z1_l2: "設備展示區・1900~1910 古早石輪子",
      pm_z1_badge: "見學起點",
      pm_z2_pond: "蓮花錦鯉生態池",
      pm_z2_title: "02 生態園區",
      pm_z2_l1: "生態園・榕樹園・森林路道",
      pm_z2_l2: "雀榕與血桐老樹再生",
      pm_z2_l3: "雨水收集・廢水處理系統",
      pm_z3_title: "03 生活館",
      pm_z3_l1: "見學餐廳（整修中）",
      pm_z3_l2: "歷史文物展示館",
      pm_z3_l3: "門市販賣區",
      pm_z4_title: "04 門市逛大街",
      pm_z4_l1: "工廠現做・現烤麵包",
      pm_z4_l2: "西點蛋糕・義美名點",
      pm_z4_l3: "團購禮盒・敦親睦鄰",
      pm_z5_title: "05 產業文化展示",
      pm_z5_l1: "台灣之美・義美的故事",
      pm_z5_l2: "八億支冰棒冰模",
      pm_z5_l3: "牛奶糖紅銅煮鍋・年代表",
      fb_z1_title: "01 生產廠區",
      fb_z1_desc: "內廠區工廠、調理/烘焙示範、石輪子展示",
      fb_z2_title: "02 生態園區",
      fb_z2_desc: "生態園、榕樹園、森林路道、雨水/廢水系統",
      fb_z3_title: "03 生活館",
      fb_z3_desc: "見學餐廳(整修中)、文物展館、門市販賣區",
      fb_z4_title: "04 門市逛大街",
      fb_z4_desc: "工廠現做、現烤麵包蛋糕、禮盒團購優惠",
      fb_z5_title: "05 產業文化",
      fb_z5_desc: "台灣之美、禮俗節氣、冰模與牛奶糖煮鍋",
      prod_h2: "生產廠區",
      prod_desc: "從古早榨甘蔗「石輪子」到現代化調理與烘焙示範，體驗實地見學與國際食安水準。",
      demo_title: "調理與現烘製作示範空間",
      demo_desc: "透過現場製程示範與設備展示，近距離認識義美對食材與衛生安全的堅持。",
      eco_h2: "生態園區",
      eco_desc: "走入綠蔭樹冠、水生生態池與永續水循環設施，感受工廠與自然共生的實踐。",
      life_h2: "生活館",
      life_desc: "結合見學餐飲空間、歷史文物展示館與直營門市販賣區。",
      store_h2: "門市逛大街",
      store_desc: "工廠現做、新鮮即時供應，追求天然健康取向與公司信譽保證。",
      culture_h2: "產業文化展示與鎮館文物",
      culture_desc: "自 1934 年台北太平町延平北路 31 號（蔣渭水大安醫院舊址）創立至今，承載台灣飲食記憶與匠心精神。",
      quote_text: "「做餅是老實人的行業。」",
      quote_sub: "1934 年創立於台北太平町，從鳳梨酥、綠豆糕與傳統漢餅出發，堅守天然食材與國際標準檢驗。",
      cat_1_h3: "製造出八億支冰棒的冰模",
      cat_1_p: "見證義美紅豆牛奶冰棒等國民消暑記憶的退役大型圓盤不鏽鋼模具。",
      cat_2_h3: "義美經典商品牛奶糖的煮鍋",
      cat_2_p: "昔日熬煮香濃義美牛奶糖的紅銅蒸氣攪拌鍋，完整保存於園區戶外展區。",
      cat_3_h3: "退休設備及產品年代表",
      cat_3_p: "收錄木製製餅印模、乳品運輸桶與跨越九十餘年的經典產品歷史長牆。",
      trans_h2: "交通方式",
      trans_desc: "緊鄰國道一號南崁交流道與台茂購物中心，提供自行開車與大眾運輸完整指引。",
      trans_addr_moment: "桃園市蘆竹區南工路一段 11 號",
      drive_h3: "自行開車",
      drive_p: "國道一號（中山高速公路）→ 下南崁交流道 → 往竹圍方向 → 經過台茂購物中心約一公里處右轉南工路，直行約 300 公尺後即可到達。",
      transit_h3: "公共運輸",
      traffic_map_title: "南崁廠區周邊交通地圖",
      map_mode_schematic: "路網示意圖",
      map_mode_live: "即時街道地圖",
      route_all: "全部路網",
      route_drive: "自行開車",
      route_transit: "公共運輸・溪州站",
      svg_river: "南崁溪 Nankan River",
      svg_nanshan: "南山路 Nanshan Rd.",
      svg_nanzhu: "南竹路 Nanzhu Rd.",
      svg_hsr: "台灣高鐵 Taiwan HSR",
      svg_to_taipei: "↑ 往台北 Taipei",
      svg_to_jhongli: "↓ 往中壢 Jhongli",
      svg_hwy1: "國道一號 National Hwy 1",
      svg_interchange_l1: "南崁交流道",
      svg_interchange_l2: "Nankan Interchange",
      svg_drive_chip: "右轉 300m",
      svg_walk_chip: "步行 5 分鐘",
      svg_jhongjheng: "中正路 Jhongjheng Rd.",
      svg_nankan: "南崁路 Nankan Rd.",
      svg_nangong: "南工路一段 Nangong Rd.",
      svg_eva: "長榮航空總部 EVA Air",
      svg_taimall: "台茂購物中心 Taimall",
      svg_sijhou: "溪州站 Sijhou Sta.",
      svg_airport_l1: "↙ 往桃園機場",
      svg_airport_l2: "To Airport",
      svg_imei_l1: "義美食品",
      svg_imei_l2: "I-MEI FOODS",
      svg_imei_l3: "南工路一段 11 號",
      legend_hwy: "國道一號",
      legend_hsr: "台灣高鐵",
      legend_road: "主要幹道",
      legend_river: "南崁溪",
      legend_bus: "溪州站（步行 5 分鐘）",
      live_map_chip: "桃園市蘆竹區南工路一段 11 號｜假日團體預約開放",
      map_open_gmaps: "開啟 Google 地圖導航",
      map_copy_addr: "複製地址",
      map_copy_done: "已複製地址 ✓",
      map_walk_hint: "溪州站下車右轉南工路步行 5 分鐘",
      closing_h2: "假日團體參觀預約與聯絡",
      closing_p: "參觀動線需專人帶領，歡迎學校、機關團體來電預約洽詢（平日暫不開放）。",
      footer_tel_cta: "預約專線：03-3222709",
      footer_email_cta: "消費者信箱",
      footer_meta_prefix: "© 義美食品股份有限公司版權所有 ｜ 桃園市蘆竹區南工路一段 11 號 ｜ 客服專線：",
      footer_top: "回到頂部",
      footer_visit: "參觀須知",
      footer_map: "園區地圖",
      footer_archive: "原站存檔瀏覽"
    },
    en: {
      page_title: "I-MEI Foods Factory Tour — Nankang Production · Ecology · Life Park",
      skip_main: "Skip to main content",
      brand_title: "I-MEI Foods Factory Tour",
      brand_sub: "Nankang Production · Ecology · Life Park",
      nav_visit: "Visit Info",
      nav_map: "Park Map",
      nav_prod: "Production & Eco",
      nav_life: "Life & Store",
      nav_culture: "Heritage",
      nav_trans: "Transportation",
      nav_cta: "Group Reservation",
      lang_btn: "繁中",
      hero_h1: "I-MEI Foods Apprentices Training Center",
      hero_lead: "In search of quality production and sustainable environment since 1934. Closed on weekdays due to staffing; weekend visits require advance group reservation with designated guides.",
      hero_cta: "Check Visit & Booking Info",
      hero_sec_cta: "Interactive Park Map",
      visit_h2: "Visit Info & Operating Notice",
      visit_notice_title: "Current Operating Notice",
      visit_notice_body: "Weekdays: Temporarily closed due to staffing. Weekends & Holidays: Group reservation required (guided tour with designated staff).",
      visit_venue_label: "Facility",
      visit_venue_val: "I-MEI Nankang Demonstration & Training Center",
      visit_addr_label: "Address",
      visit_addr_val: "No. 11, Sec. 1, Nangong Rd., Luzhu Dist., Taoyuan City",
      visit_tel_label: "Reservation Tel",
      visit_fax_label: "Fax",
      visit_cs_label: "Customer Service",
      visit_email_label: "Email",
      visit_map_btn: "View Directions & Road Map",
      map_h2: "Interactive Park Guide Map",
      map_desc: "Select any of the five park zones below or on the diagram to preview tour highlights.",
      tab_zone_1: "01 Production",
      tab_zone_2: "02 Eco Village",
      tab_zone_3: "03 Life Stadium",
      tab_zone_4: "04 Retail Store",
      tab_zone_5: "05 Heritage Hall",
      pm_axis: "Park Entrance Axis · No. 11, Sec. 1, Nangong Rd.",
      pm_z1_title: "01 Production",
      pm_z1_l1: "Factories · Culinary & Baking Demos",
      pm_z1_l2: "Equipment Display · 1900s Stone Mill",
      pm_z1_badge: "Tour Start",
      pm_z2_pond: "Koi & Lotus Pond",
      pm_z2_title: "02 Eco Village",
      pm_z2_l1: "Eco Garden · Banyan Trail",
      pm_z2_l2: "Old Tree Regeneration",
      pm_z2_l3: "Rainwater & Water Recycling",
      pm_z3_title: "03 Life Stadium",
      pm_z3_l1: "Restaurant (Renovating)",
      pm_z3_l2: "Historical Relics Hall",
      pm_z3_l3: "Direct Retail Store",
      pm_z4_title: "04 Retail Store",
      pm_z4_l1: "Fresh Factory Bakery",
      pm_z4_l2: "Pastries & Signature Cakes",
      pm_z4_l3: "Gift Boxes & Local Offers",
      pm_z5_title: "05 Heritage Hall",
      pm_z5_l1: "Beauty of Taiwan · I-Mei",
      pm_z5_l2: "800M Popsicle Mold",
      pm_z5_l3: "Caramel Kettle & Timeline",
      fb_z1_title: "01 Production",
      fb_z1_desc: "Production lines, food & baking demos, historic stone mill",
      fb_z2_title: "02 Eco Village",
      fb_z2_desc: "Koi pond, banyan grove, forest trail & water recycling",
      fb_z3_title: "03 Life Stadium",
      fb_z3_desc: "Training restaurant (renovating), relics hall & retail",
      fb_z4_title: "04 Retail Store",
      fb_z4_desc: "Factory-fresh bread, cakes, gift boxes & specials",
      fb_z5_title: "05 Heritage",
      fb_z5_desc: "Taiwanese customs, popsicle mold & caramel kettle",
      prod_h2: "Production Factory",
      prod_desc: "Suppliers of quality foods recognized by international laboratories, from traditional stone mills to modern baking demos.",
      demo_title: "Culinary & Baking Demonstration Room",
      demo_desc: "Hands-on view of I-Mei's food preparation standards and equipment heritage.",
      eco_h2: "Eco Village",
      eco_desc: "Relax under the tree canopy while exploring our ecological pond, rainwater collection, and wastewater treatment systems.",
      life_h2: "Life Stadium",
      life_desc: "Food matters! Bringing together the Training Restaurant (under renovation), Heritage Hall, and Direct Retail Store.",
      store_h2: "I-Mei Retail Store",
      store_desc: "Freshly made in the factory and delivered directly with certified food safety assurance.",
      culture_h2: "Heritage Exhibition & Relics",
      culture_desc: "Established in 1934 at Taipei's Taiping District (No. 31 Yanping N. Rd., site of Dr. Chiang Wei-shui's Da An Hospital).",
      quote_text: "\"Food is an industry that calls for a clear conscience and decent people.\"",
      quote_sub: "Chairman's belief since 1934: upholding high quality from traditional pineapple cakes and green bean cakes to global food safety.",
      cat_1_h3: "800M-Popsicle Rotary Mold",
      cat_1_p: "Retired stainless rotary mold that produced 800 million classic Taiwanese red-bean milk popsicles.",
      cat_2_h3: "Copper Milk Caramel Kettle",
      cat_2_p: "Historic steam-heated copper mixing kettle once used to simmer I-Mei's signature milk caramels.",
      cat_3_h3: "Retired Equipment & Timeline",
      cat_3_p: "Wooden pastry molds, dairy transport drums, and over 90 years of classic product milestones.",
      trans_h2: "Transportation",
      trans_desc: "Convenient access via National Highway No. 1 (Nankan Interchange) and airport bus routes.",
      trans_addr_moment: "No. 11, Sec. 1, Nangong Rd., Luzhu, Taoyuan",
      drive_h3: "Driving Directions",
      drive_p: "National Highway No. 1 (Yat-sen Freeway) → Exit at Nankan Interchange toward Zhuwei → Pass Taimall (~1 km) → Turn right onto Nangong Rd., go straight 300 m.",
      transit_h3: "Public Transportation",
      traffic_map_title: "Nankang Park Area & Traffic Map",
      map_mode_schematic: "Schematic Map",
      map_mode_live: "Live Street Map",
      route_all: "All Routes",
      route_drive: "By Car",
      route_transit: "Transit · Sijhou Sta.",
      svg_river: "Nankan River",
      svg_nanshan: "Nanshan Rd.",
      svg_nanzhu: "Nanzhu Rd.",
      svg_hsr: "Taiwan HSR",
      svg_to_taipei: "↑ To Taipei",
      svg_to_jhongli: "↓ To Jhongli",
      svg_hwy1: "National Hwy 1",
      svg_interchange_l1: "Nankan Exit",
      svg_interchange_l2: "Interchange",
      svg_drive_chip: "Right 300m",
      svg_walk_chip: "5-min Walk",
      svg_jhongjheng: "Jhongjheng Rd.",
      svg_nankan: "Nankan Rd.",
      svg_nangong: "Nangong Rd. Sec. 1",
      svg_eva: "EVA Air HQ",
      svg_taimall: "Taimall Shopping Ctr.",
      svg_sijhou: "Sijhou Bus Sta.",
      svg_airport_l1: "↙ Taoyuan",
      svg_airport_l2: "Airport",
      svg_imei_l1: "I-MEI FOODS",
      svg_imei_l2: "Nankang Park",
      svg_imei_l3: "No. 11 Nangong Rd.",
      legend_hwy: "National Hwy 1",
      legend_hsr: "Taiwan HSR",
      legend_road: "Main Roads",
      legend_river: "Nankan River",
      legend_bus: "Sijhou Bus Stop (5-min walk)",
      live_map_chip: "No. 11, Sec. 1, Nangong Rd. | Weekend Group Tours",
      map_open_gmaps: "Open in Google Maps",
      map_copy_addr: "Copy Address",
      map_copy_done: "Copied ✓",
      map_walk_hint: "5-min walk onto Nangong Rd. from Sijhou Station",
      closing_h2: "Group Reservation & Contact",
      closing_p: "Weekend guided tours require advance group booking by phone (closed on weekdays).",
      footer_tel_cta: "Booking Tel: 03-3222709",
      footer_email_cta: "Customer Email",
      footer_meta_prefix: "© I-MEI Foods Co., Ltd. | No. 11, Sec. 1, Nangong Rd., Luzhu Dist., Taoyuan | Toll-Free: ",
      footer_top: "Back to Top",
      footer_visit: "Visit Info",
      footer_map: "Park Map",
      footer_archive: "Legacy Archive"
    }
  };

  var currentLang = "zh";
  var currentZone = "production";
  var liveMapInstance = null;
  var liveMapLoading = false;
  var liveMapLoaded = false;
  var imeiMarker = null;
  var busMarker = null;
  var copyResetTimer = null;
  var PARK_LAT = 25.0595152;
  var PARK_LNG = 121.2786424;
  var SIJHOU_LAT = 25.05742;
  var SIJHOU_LNG = 121.27792;

  function getLiveMapContent() {
    if (currentLang === "en") {
      return {
        imeiBadge: "I-MEI FOODS",
        busBadge: "Sijhou Bus Sta.",
        imeiPopup:
          '<div class="imei-leaflet-popup">' +
          "<h4>I-MEI Nankang Training Center</h4>" +
          "<p>No. 11, Sec. 1, Nangong Rd., Luzhu, Taoyuan<br>Weekends: Group reservation (closed weekdays)</p>" +
          '<a href="https://maps.google.com/?q=桃園市蘆竹區南工路一段11號" target="_blank" rel="noopener noreferrer">Open Google Maps →</a>' +
          "</div>",
        busPopup:
          '<div class="imei-leaflet-popup">' +
          "<h4>Sijhou Bus Station</h4>" +
          "<p>Turn right onto Sec. 1, Nangong Rd. and walk ~5 minutes to the park.</p>" +
          "</div>"
      };
    }
    return {
      imeiBadge: "義美食品 I-MEI",
      busBadge: "溪州站 Sijhou Sta.",
      imeiPopup:
        '<div class="imei-leaflet-popup">' +
        "<h4>義美食品南崁廠區（見學館）</h4>" +
        "<p>桃園市蘆竹區南工路一段 11 號<br>假日採團體預約（平日暫不開放）</p>" +
        '<a href="https://maps.google.com/?q=桃園市蘆竹區南工路一段11號" target="_blank" rel="noopener noreferrer">開啟 Google 導航 →</a>' +
        "</div>",
      busPopup:
        '<div class="imei-leaflet-popup">' +
        "<h4>溪州站（公車站）</h4>" +
        "<p>下車後右轉南工路一段，步行約 5 分鐘即可抵達園區。</p>" +
        "</div>"
    };
  }

  function updateLiveMapLang() {
    if (!window.L || !liveMapInstance) return;
    var c = getLiveMapContent();
    if (imeiMarker) {
      imeiMarker.setIcon(window.L.divIcon({
        className: "imei-leaflet-pin",
        html: '<span class="imei-leaflet-pin__badge">' + c.imeiBadge + '</span><span class="imei-leaflet-pin__dot"></span>',
        iconSize: [110, 38],
        iconAnchor: [55, 34],
        popupAnchor: [0, -32]
      }));
      imeiMarker.setPopupContent(c.imeiPopup);
    }
    if (busMarker) {
      busMarker.setIcon(window.L.divIcon({
        className: "bus-leaflet-pin",
        html: '<span class="bus-leaflet-pin__badge">' + c.busBadge + '</span>',
        iconSize: [112, 24],
        iconAnchor: [56, 12],
        popupAnchor: [0, -14]
      }));
      busMarker.setPopupContent(c.busPopup);
    }
  }

  function renderLiveMapFallback(container) {
    if (!container || container.querySelector("iframe")) return;
    container.innerHTML =
      '<iframe class="live-map-fallback-frame" title="I-MEI Nankang Park OpenStreetMap" loading="lazy" ' +
      'src="https://www.openstreetmap.org/export/embed.html?bbox=121.2742%2C25.0562%2C121.2830%2C25.0626&layer=mapnik&marker=' +
      PARK_LAT + '%2C' + PARK_LNG + '"></iframe>';
  }

  function initLeafletMap(container) {
    if (!window.L || liveMapInstance) return;
    liveMapLoaded = true;
    liveMapInstance = window.L.map(container, {
      center: [25.0596, 121.2784],
      zoom: 16,
      scrollWheelZoom: false
    });

    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(liveMapInstance);

    var c = getLiveMapContent();
    var imeiIcon = window.L.divIcon({
      className: "imei-leaflet-pin",
      html: '<span class="imei-leaflet-pin__badge">' + c.imeiBadge + '</span><span class="imei-leaflet-pin__dot"></span>',
      iconSize: [110, 38],
      iconAnchor: [55, 34],
      popupAnchor: [0, -32]
    });

    var busIcon = window.L.divIcon({
      className: "bus-leaflet-pin",
      html: '<span class="bus-leaflet-pin__badge">' + c.busBadge + '</span>',
      iconSize: [112, 24],
      iconAnchor: [56, 12],
      popupAnchor: [0, -14]
    });

    imeiMarker = window.L.marker([PARK_LAT, PARK_LNG], { icon: imeiIcon }).addTo(liveMapInstance);
    imeiMarker.bindPopup(c.imeiPopup, { closeButton: true }).openPopup();

    busMarker = window.L.marker([SIJHOU_LAT, SIJHOU_LNG], { icon: busIcon })
      .addTo(liveMapInstance)
      .bindPopup(c.busPopup);

    window.L.polyline(
      [
        [SIJHOU_LAT, SIJHOU_LNG],
        [25.05756, 121.27802],
        [25.05936, 121.27884],
        [PARK_LAT, PARK_LNG]
      ],
      {
        color: "#2D5A3F",
        weight: 4,
        opacity: 0.85,
        dashArray: "7, 7"
      }
    ).addTo(liveMapInstance);

    setTimeout(function () {
      if (liveMapInstance) liveMapInstance.invalidateSize();
    }, 180);
  }

  function ensureLiveMap() {
    var container = document.getElementById("live-street-map");
    if (!container) return;

    if (liveMapInstance) {
      setTimeout(function () {
        liveMapInstance.invalidateSize();
      }, 60);
      return;
    }

    if (window.L) {
      initLeafletMap(container);
      return;
    }

    if (liveMapLoading) return;
    liveMapLoading = true;

    var cssLink = document.createElement("link");
    cssLink.rel = "stylesheet";
    cssLink.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(cssLink);

    var fallbackTimer = setTimeout(function () {
      if (!liveMapLoaded) {
        renderLiveMapFallback(container);
      }
    }, 6000);

    var script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = function () {
      clearTimeout(fallbackTimer);
      liveMapLoading = false;
      initLeafletMap(container);
    };
    script.onerror = function () {
      clearTimeout(fallbackTimer);
      liveMapLoading = false;
      renderLiveMapFallback(container);
    };
    document.head.appendChild(script);
  }

  function initTrafficMap() {
    var modeButtons = document.querySelectorAll(".map-mode-btn");
    var schematicPanel = document.getElementById("panel-schematic");
    var livePanel = document.getElementById("panel-live");
    var trafficSvg = document.getElementById("traffic-map-svg");
    var routePills = document.querySelectorAll(".route-pill");
    var copyBtn = document.getElementById("copy-address-btn");

    function setMapMode(mode) {
      var isLive = mode === "live";
      modeButtons.forEach(function (btn) {
        btn.setAttribute("aria-selected", btn.dataset.mapMode === mode ? "true" : "false");
      });
      if (schematicPanel) schematicPanel.hidden = isLive;
      if (livePanel) livePanel.hidden = !isLive;
      if (isLive) ensureLiveMap();
    }

    modeButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        setMapMode(btn.dataset.mapMode);
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var nextIdx = (idx + (e.key === "ArrowRight" ? 1 : modeButtons.length - 1)) % modeButtons.length;
          var nextBtn = modeButtons[nextIdx];
          nextBtn.focus();
          setMapMode(nextBtn.dataset.mapMode);
        }
      });
    });

    routePills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        var mode = pill.dataset.routeFilter || "all";
        if (trafficSvg) trafficSvg.setAttribute("data-route-mode", mode);
        routePills.forEach(function (item) {
          var active = item === pill;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var addr = currentLang === "en"
          ? "No. 11, Sec. 1, Nangong Rd., Luzhu Dist., Taoyuan City"
          : "桃園市蘆竹區南工路一段 11 號";

        function showCopied() {
          copyBtn.classList.add("is-copied");
          copyBtn.textContent = I18N[currentLang].map_copy_done;
          clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(function () {
            copyBtn.classList.remove("is-copied");
            copyBtn.textContent = I18N[currentLang].map_copy_addr;
          }, 2400);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).then(showCopied, function () {
            showCopied();
          });
        } else {
          var ta = document.createElement("textarea");
          ta.value = addr;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
          showCopied();
        }
      });
    }
  }

  function renderZone(zoneKey) {
    var data = ZONE_DATA[currentLang][zoneKey];
    if (!data) return;
    currentZone = zoneKey;

    var titleEl = document.getElementById("map-detail-title");
    var subEl = document.getElementById("map-detail-sub");
    var listEl = document.getElementById("map-detail-list");
    var imgEl = document.getElementById("map-detail-img");
    var linkEl = document.getElementById("map-detail-link");

    if (titleEl) titleEl.textContent = data.title;
    if (subEl) subEl.textContent = data.sub;
    if (imgEl) {
      imgEl.src = data.img;
      imgEl.alt = data.alt;
    }
    if (linkEl) {
      linkEl.href = data.href;
      linkEl.textContent = data.btn;
    }
    if (listEl) {
      listEl.innerHTML = "";
      data.items.forEach(function (txt) {
        var li = document.createElement("li");
        li.textContent = txt;
        listEl.appendChild(li);
      });
    }

    document.querySelectorAll(".map-tab-btn").forEach(function (btn) {
      btn.setAttribute("aria-selected", btn.dataset.zone === zoneKey ? "true" : "false");
    });

    document.querySelectorAll(".map-hotspot").forEach(function (node) {
      var active = node.dataset.zone === zoneKey;
      node.classList.toggle("is-active", active);
      node.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-TW" : "en";
    var dict = I18N[lang];
    if (dict.page_title) {
      document.title = dict.page_title;
    }
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll("[data-lang-block]").forEach(function (el) {
      el.hidden = el.dataset.langBlock !== lang;
    });
    renderZone(currentZone);
    updateLiveMapLang();
  }

  function init() {
    document.querySelectorAll(".map-tab-btn, .map-hotspot").forEach(function (el) {
      el.addEventListener("click", function () {
        renderZone(el.dataset.zone);
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          renderZone(el.dataset.zone);
        }
      });
    });

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLang(currentLang === "zh" ? "en" : "zh");
      });
    }

    var navToggle = document.getElementById("nav-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (navToggle && drawer) {
      navToggle.addEventListener("click", function () {
        var open = !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", open);
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      drawer.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          drawer.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          drawer.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.focus();
        }
      });
    }

    renderZone(currentZone);
    initTrafficMap();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
