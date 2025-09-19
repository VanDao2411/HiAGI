/* =======================
   Bestlist — Single JS (Home + Most Used + Most Favored)
   - Ưu tiên fetch JSON /api/elite.json & /api/just-launch.json
   - Fallback: dùng mock nội bộ
   ======================= */

/* -------- CONFIG -------- */
const API_PATHS = {
  elite: "/api/elite.json",
  recent: "/api/just-launch.json",
};
const PAGE_SIZE = 12;
const SKELETON_COUNT = 8;

/* -------- TAGS -------- */
const TAGS = [
  "Chatbot",
  "Video",
  "Image",
  "SEO",
  "Marketing",
  "Productivity",
  "DevTools",
  "Analytics",
  "Design",
  "Education",
  "Document",
  "Social media",
  "Content create",
];

/* -------- FALLBACK JSON rút gọn (khớp format API của bạn) -------- */
/* Bạn có thể thay bằng dữ liệu thật trong /api/... */
const ELITE_FALLBACK = [
  {
    id: 1,
    name: "Vizard",
    desc: "AI video editor to turn long videos into viral clips.",
    url: "https://example.com/tool/vizard",
    tags: ["Video", "Video Editing"],
    views: 8654,
    favCount: 3200,
    used: 21000,
    createdAt: 1735600000000,
    pricing: "Free",
    elite: true,
    trending: true,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/screenshot_21494067-b435-43d2-bffd-901196e01fdb.png",
  },
  {
    id: 2,
    name: "Colossyan",
    desc: "AI video platform for workplace learning.",
    url: "https://example.com/tool/colossyan",
    tags: ["Free trial"],
    views: 13405,
    favCount: 4800,
    used: 30500,
    createdAt: 1735500000000,
    pricing: "Free trial",
    elite: true,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/screenshot_d6c5bfc4-be95-41b3-8971-905f1ab26557.png",
  },
  {
    id: 3,
    name: "ChatPDF",
    desc: "Chat with your PDF for free, no account.",
    url: "https://example.com/tool/chatpdf",
    tags: ["Chatbot", "Document Search"],
    views: 6616,
    favCount: 2900,
    used: 18800,
    createdAt: 1735400000000,
    pricing: "Free",
    elite: true,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1756959708226-Screenshot%202025-09-04%20112004.png",
  },
  {
    id: 4,
    name: "Aragon AI",
    desc: "AI-powered headshot & avatar creation tool.",
    url: "https://example.com/tool/aragonai",
    tags: ["Business", "Social media"],
    views: 9061,
    favCount: 2500,
    used: 15400,
    createdAt: 1735300000000,
    pricing: "Subscription",
    elite: true,
    trending: true,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/screenshot_620530b9-a700-4d1d-814e-704407f465d1.png",
  },
  {
    id: 5,
    name: "Leonardo.ai",
    desc: "Create stunning images with AI.",
    url: "https://example.com/tool/leonardo",
    tags: ["Art Generation", "Image generation"],
    views: 10511,
    favCount: 5200,
    used: 34000,
    createdAt: 1735200000000,
    pricing: "Freemium",
    elite: true,
    trending: true,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/screenshot_b8e02ce5-68eb-4ebd-b00c-c71ac30ae371.png",
  },
  {
    id: 6,
    name: "Fliki",
    desc: "Turn text to video with lifelike voices.",
    url: "https://example.com/tool/fliki",
    tags: ["Freemium"],
    views: 8940,
    favCount: 2100,
    used: 12000,
    createdAt: 1735100000000,
    pricing: "Freemium",
    elite: true,
    trending: true,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/screenshot_7b4984a0-ba04-4504-84db-929cebbc8e78.png",
  },
  {
    id: 7,
    name: "Artisse",
    desc: "Photorealistic AI ‘personal photographer’.",
    url: "https://example.com/tool/artisse",
    tags: ["Creator", "Influencers", "Marketers"],
    views: 5642,
    favCount: 1700,
    used: 9800,
    createdAt: 1735000000000,
    pricing: "Subscription",
    elite: true,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1756956172041-Screenshot%202025-09-04%20102232.png",
  },
  {
    id: 8,
    name: "Blogify",
    desc: "AI blogging copilot for polished SEO articles.",
    url: "https://example.com/tool/blogify",
    tags: ["Content", "Marketing"],
    views: 4597,
    favCount: 1500,
    used: 7600,
    createdAt: 1734900000000,
    pricing: "Freemium",
    elite: true,
    trending: true,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/screenshot_76098983-a4d4-4598-8e3c-935d58b4c882.png",
  },
];

const RECENT_FALLBACK = [
  {
    id: 101,
    name: "Muset",
    desc: "AI note-taker for research.",
    url: "https://example.com/tool/muset",
    tags: ["Marketing", "Designers", "Business"],
    views: 7722,
    favCount: 1200,
    used: 6200,
    createdAt: 1734800000000,
    pricing: "Free",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758163802843-Screenshot%202025-09-18%20094950.png",
  },
  {
    id: 102,
    name: "PDF to Video",
    desc: "Convert static PDFs to engaging videos.",
    url: "https://example.com/tool/pdf-to-video",
    tags: ["Content creators", "Marketing"],
    views: 6544,
    favCount: 980,
    used: 5300,
    createdAt: 1734700000000,
    pricing: "Freemium",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758162334379-Screenshot%202025-09-18%20092513.png",
  },
  {
    id: 103,
    name: "LLM Pulse",
    desc: "In-depth insights & analytics for LLMs.",
    url: "https://example.com/tool/llm-pulse",
    tags: ["Development", "Data analysis", "Business"],
    views: 4323,
    favCount: 700,
    used: 4100,
    createdAt: 1734600000000,
    pricing: "Subscription",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758162057844-Screenshot%202025-09-18%20091952.png",
  },
  {
    id: 104,
    name: "Instracker.io",
    desc: "Advanced IG growth analytics.",
    url: "https://example.com/tool/instracker",
    tags: ["Influencers", "Brand", "Social media"],
    views: 5542,
    favCount: 880,
    used: 4700,
    createdAt: 1734500000000,
    pricing: "Freemium",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758161709944-Screenshot%202025-09-18%20091426.png",
  },
  {
    id: 105,
    name: "Ideogram",
    desc: "Creative AI for logos/banners.",
    url: "https://example.com/tool/ideogram",
    tags: ["Marketing", "Designers", "Business"],
    views: 8765,
    favCount: 2200,
    used: 9100,
    createdAt: 1734400000000,
    pricing: "Free",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758161340369-Screenshot%202025-09-18%20090821.png",
  },
  {
    id: 106,
    name: "Bricks",
    desc: "No-code real estate site builder with AI.",
    url: "https://example.com/tool/bricks",
    tags: ["Development"],
    views: 9872,
    favCount: 2500,
    used: 12000,
    createdAt: 1734300000000,
    pricing: "Free trial",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758075936396-Screenshot%202025-09-17%20092522.png",
  },
  {
    id: 107,
    name: "AMIS OneAI",
    desc: "All-in-one business AI suite.",
    url: "https://example.com/tool/amis-oneai",
    tags: ["Finance", "Business", "Sales", "Marketing"],
    views: 3764,
    favCount: 520,
    used: 2900,
    createdAt: 1734200000000,
    pricing: "Subscription",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758075658276-Screenshot%202025-09-17%20092029.png",
  },
  {
    id: 108,
    name: "Quarkle",
    desc: "Generative design assistant.",
    url: "https://example.com/tool/quarkle",
    tags: ["Startup", "Marketing", "Content creators", "Education"],
    views: 6722,
    favCount: 1300,
    used: 6100,
    createdAt: 1734100000000,
    pricing: "Freemium",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758075423479-Screenshot%202025-09-17%20091647.png",
  },
  {
    id: 109,
    name: "JotBot",
    desc: "AI writing assistant.",
    url: "https://example.com/tool/jotbot",
    tags: ["Startup", "Marketing", "Content Creators", "Business"],
    views: 3342,
    favCount: 540,
    used: 2300,
    createdAt: 1734000000000,
    pricing: "Free",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758075142603-Screenshot%202025-09-17%20091204.png",
  },
  {
    id: 110,
    name: "Luma AI",
    desc: "Create, capture, share 3D content.",
    url: "https://example.com/tool/luma-ai",
    tags: ["Education", "Startup", "Marketing", "Design"],
    views: 4453,
    favCount: 760,
    used: 3500,
    createdAt: 1733900000000,
    pricing: "Free trial",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1758074530579-Screenshot%202025-09-17%20090030.png",
  },
  {
    id: 111,
    name: "Vidu AI",
    desc: "End-to-end AI video studio.",
    url: "https://example.com/tool/vidu-ai",
    tags: ["Marketing", "Education", "Business"],
    views: 5464,
    favCount: 1100,
    used: 4900,
    createdAt: 1733800000000,
    pricing: "Freemium",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1757736335157-Screenshot%202025-09-13%20110516.png",
  },
  {
    id: 112,
    name: "Devik",
    desc: "Advanced AI for developers.",
    url: "https://example.com/tool/devik",
    tags: ["Freelancer", "Education", "Startup"],
    views: 3687,
    favCount: 480,
    used: 2100,
    createdAt: 1733700000000,
    pricing: "Subscription",
    elite: false,
    trending: false,
    thumb:
      "https://d1imcxa2q50kmu.cloudfront.net/compressed-screenshots/1757735915656-Screenshot%202025-09-13%20105811.png",
  },
];

/* -------- STATE -------- */
const state = {
  q: "",
  sort: "new", // new | used | fav
  view: "home", // home | used | fav   <-- để biết khi nào ẩn/hiện elite
  tagFilter: new Set(),
  pricing: new Set(),
  favorites: new Set(JSON.parse(localStorage.getItem("bestlist:favs") || "[]")),
  pageRecent: 1,
  limitRecent: PAGE_SIZE,
  _eliteCache: null,
  _recentCache: null,
};

/* -------- DOM -------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const qInput = $("#q"),
  eliteGrid = $("#eliteGrid"),
  recentGrid = $("#recentGrid");
const btnNew = $("#btnNew"),
  btnUsed = $("#btnUsed"),
  btnFav = $("#btnFav");
const loadMore = $("#loadMore"),
  favNav = $("#favNav"),
  tagsRow = $("#tagsRow");
const eliteSection = document.querySelector(".elite-section"); // khối cần ẩn/hiện

/* -------- UTILS -------- */
const fmt = (n) => (n || 0).toLocaleString("en-US");
function debounce(fn, ms = 250) {
  let id;
  return (...a) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...a), ms);
  };
}
function icon(n) {
  if (n === "eye")
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" stroke="#94a3b8" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#94a3b8"/></svg>`;
  if (n === "heart")
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-8-4.6-8-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.4-8 10-8 10Z" stroke="#94a3b8" stroke-width="2"/></svg>`;
  if (n === "heartFill")
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="#c13b5d" aria-hidden="true"><path d="M12 21s-8-4.6-8-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.4-8 10-8 10Z"/></svg>`;
  if (n === "share")
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" stroke="#94a3b8" stroke-width="2"/><path d="M16 8l-4-4-4 4" stroke="#94a3b8" stroke-width="2"/><path d="M12 4v12" stroke="#94a3b8" stroke-width="2"/></svg>`;
}
function saveFavs() {
  localStorage.setItem("bestlist:favs", JSON.stringify([...state.favorites]));
}

/* -------- TAGS -------- */
function renderTags() {
  if (!tagsRow) return;
  tagsRow.innerHTML = "";
  TAGS.forEach((t) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.textContent = t;
    if (state.tagFilter.has(t)) b.classList.add("active");
    b.onclick = () => {
      state.tagFilter.has(t)
        ? state.tagFilter.delete(t)
        : state.tagFilter.add(t);
      state.pageRecent = 1;
      renderAll();
    };
    tagsRow.appendChild(b);
  });
}

/* -------- CARD -------- */
function cardEl(item) {
  const wrap = document.createElement("div");
  wrap.className = "card";

  const badges = document.createElement("div");
  badges.className = "card-badges";
  if (item.trending) {
    const r = document.createElement("span");
    r.className = "ribbon";
    r.textContent = "TRENDING";
    badges.appendChild(r);
  }
  if (item.elite) {
    const r2 = document.createElement("span");
    r2.className = "ribbon green";
    r2.textContent = "ELITE";
    badges.appendChild(r2);
  }
  wrap.appendChild(badges);

  const media = document.createElement("div");
  media.className = "card-media";
  const overlay = item.elite ? "rgba(193,59,93,.10)" : "rgba(193,59,93,.08)";
  media.style.background = `linear-gradient(0deg, ${overlay}, ${overlay}), url(${item.thumb}) center / cover no-repeat`;
  wrap.appendChild(media);

  const body = document.createElement("div");
  body.className = "card-body";
  const h = document.createElement("h3");
  h.className = "title";
  h.textContent = item.name;
  const d = document.createElement("div");
  d.className = "desc";
  d.textContent = item.desc || "";
  body.appendChild(h);
  body.appendChild(d);

  const tagRow = document.createElement("div");
  tagRow.className = "tag-row";
  (item.tags || []).slice(0, 3).forEach((t) => {
    const s = document.createElement("span");
    s.className = "mini-chip";
    s.textContent = `#${t}`;
    tagRow.appendChild(s);
  });
  body.appendChild(tagRow);
  wrap.appendChild(body);

  const foot = document.createElement("div");
  foot.className = "card-foot";
  const stats = document.createElement("div");
  stats.className = "stats";
  stats.innerHTML = `<span>${icon("eye")} ${fmt(item.views)}</span>`;
  const actions = document.createElement("div");
  actions.className = "actions";

  const favBtn = document.createElement("button");
  favBtn.className = "icon-btn";
  if (state.favorites.has(item.id)) favBtn.setAttribute("aria-pressed", "true");
  favBtn.innerHTML = state.favorites.has(item.id)
    ? icon("heartFill")
    : icon("heart");
  favBtn.onclick = () => {
    state.favorites.has(item.id)
      ? state.favorites.delete(item.id)
      : state.favorites.add(item.id);
    saveFavs();
    favBtn.innerHTML = state.favorites.has(item.id)
      ? icon("heartFill")
      : icon("heart");
  };

  const shareBtn = document.createElement("button");
  shareBtn.className = "icon-btn";
  shareBtn.innerHTML = icon("share");
  shareBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(item.url);
      shareBtn.style.borderColor = "var(--brand-300)";
      setTimeout(() => (shareBtn.style.borderColor = "var(--bd)"), 900);
    } catch {
      alert("Copy failed");
    }
  };

  const visit = document.createElement("a");
  visit.className = "btn ghost mini";
  visit.href = item.url;
  visit.target = "_blank";
  visit.rel = "noopener";
  visit.textContent = "Visit";
  actions.appendChild(favBtn);
  actions.appendChild(shareBtn);
  actions.appendChild(visit);
  foot.appendChild(stats);
  foot.appendChild(actions);
  wrap.appendChild(foot);

  return wrap;
}

/* -------- FILTER / SORT -------- */
function applyFilters(list) {
  let arr = list.slice();
  if (state.q) {
    const k = state.q.toLowerCase();
    arr = arr.filter(
      (x) =>
        (x.name || "").toLowerCase().includes(k) ||
        (x.desc || "").toLowerCase().includes(k) ||
        (x.tags || []).join(" ").toLowerCase().includes(k)
    );
  }
  if (state.tagFilter.size) {
    arr = arr.filter((x) =>
      [...state.tagFilter].every((t) => (x.tags || []).includes(t))
    );
  }
  if (state.pricing.size) {
    arr = arr.filter((x) => state.pricing.has(x.pricing));
  }
  if (state.sort === "new")
    arr.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  if (state.sort === "used") arr.sort((a, b) => (b.used || 0) - (a.used || 0));
  if (state.sort === "fav")
    arr.sort((a, b) => (b.favCount || 0) - (a.favCount || 0));
  return arr;
}

/* -------- API WRAPPER (fetch + fallback) -------- */
const api = {
  _cache: {},
  async _get(url) {
    if (this._cache[url]) return this._cache[url];
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error("Fetch fail");
    const j = await r.json();
    this._cache[url] = j;
    return j;
  },
  async getEliteFeatured() {
    try {
      const data = await this._get(API_PATHS.elite);
      const items = (data || [])
        .slice(0, 8)
        .map((x) => ({ ...x, elite: true }));
      state._eliteCache = items;
      return { items, from: "json" };
    } catch {
      state._eliteCache = ELITE_FALLBACK.slice();
      return { items: state._eliteCache, from: "fallback" };
    }
  },
  async getJustLaunch() {
    try {
      const arr = await this._get(API_PATHS.recent);
      state._recentCache = arr.slice();
      return { items: arr, from: "json" };
    } catch {
      state._recentCache = RECENT_FALLBACK.slice();
      return { items: state._recentCache, from: "fallback" };
    }
  },
};

/* -------- RENDER HELPERS -------- */
function skeletons(grid, count = SKELETON_COUNT) {
  grid.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const d = document.createElement("div");
    d.className = "skeleton";
    grid.appendChild(d);
  }
}
function reveal(selector) {
  const nodes = document.querySelectorAll(selector);
  nodes.forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(20px)";
    setTimeout(() => {
      el.style.transition = "all .6s cubic-bezier(.22,.61,.36,1)";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, i * 40);
  });
}

/* -------- CORE RENDER (tôn trọng state.view) -------- */
async function renderAll() {
  renderTags();

  // Lấy dữ liệu nếu chưa có cache
  if (!state._eliteCache) {
    skeletons(eliteGrid, 8);
    await api.getEliteFeatured();
  }
  if (!state._recentCache) {
    skeletons(recentGrid, 8);
    await api.getJustLaunch();
  }

  // Áp bộ lọc + sắp xếp cho recent
  const recentFiltered = applyFilters(state._recentCache);

  // Quyết định hiển thị theo view
  if (state.view === "home") {
    // hiện elite + recent (new)
    if (eliteSection) eliteSection.style.display = "block";

    // Elite (8 thẻ)
    eliteGrid.innerHTML = "";
    applyFilters(state._eliteCache.slice())
      .slice(0, 8)
      .forEach((it) => eliteGrid.appendChild(cardEl(it)));

    // Recent phân trang
    const page = state.pageRecent,
      limit = state.limitRecent;
    const start = (page - 1) * limit,
      items = recentFiltered.slice(start, start + limit);
    recentGrid.innerHTML = "";
    items.forEach((it) => recentGrid.appendChild(cardEl(it)));
    if (loadMore)
      loadMore.style.display =
        start + limit < recentFiltered.length ? "inline-flex" : "none";
  } else {
    // Ẩn ELITE khi view used/fav
    if (eliteSection) eliteSection.style.display = "none";

    // Sort theo state.sort đã set ở các nút (used/fav)
    // Phân trang tương tự
    const page = state.pageRecent,
      limit = state.limitRecent;
    const start = (page - 1) * limit,
      items = recentFiltered.slice(start, start + limit);
    recentGrid.innerHTML = "";
    items.forEach((it) => recentGrid.appendChild(cardEl(it)));
    if (loadMore)
      loadMore.style.display =
        start + limit < recentFiltered.length ? "inline-flex" : "none";
  }

  reveal("#eliteGrid .card");
  reveal("#recentGrid .card");
}

/* -------- EVENTS (3 chế độ) -------- */
if (qInput)
  qInput.addEventListener(
    "input",
    debounce((e) => {
      state.q = e.target.value.trim();
      state.pageRecent = 1;
      renderAll();
    }, 220)
  );

// Just Launched (home)
if (btnNew)
  btnNew.onclick = () => {
    state.sort = "new";
    state.view = "home"; // hiện lại Elite
    state.pageRecent = 1;
    renderAll();
  };

// Most Used
if (btnUsed)
  btnUsed.onclick = () => {
    state.sort = "used";
    state.view = "used"; // ẩn Elite
    state.pageRecent = 1;
    renderAll();
  };

// Most Favored
if (btnFav)
  btnFav.onclick = () => {
    state.sort = "fav";
    state.view = "fav"; // ẩn Elite
    state.pageRecent = 1;
    renderAll();
  };

// Load more chỉ áp dụng cho danh sách đang hiển thị
if (loadMore)
  loadMore.onclick = () => {
    state.pageRecent++;
    renderAll();
  };

// Favorites quick view (tùy chọn)
if (favNav)
  favNav.onclick = (e) => {
    e.preventDefault();
    const ids = new Set(state.favorites);
    const pool = [...(state._recentCache || []), ...(state._eliteCache || [])];
    const list = (
      pool.length ? pool : [...RECENT_FALLBACK, ...ELITE_FALLBACK]
    ).filter((x) => ids.has(x.id));
    if (eliteSection) eliteSection.style.display = "none";
    recentGrid.innerHTML = "";
    if (!list.length) {
      const d = document.createElement("div");
      d.className = "card";
      d.style.padding = "20px";
      d.innerHTML =
        '<strong>No favorites yet</strong><div class="muted">Click the ♥ on any card.</div>';
      recentGrid.appendChild(d);
    } else {
      applyFilters(list).forEach((x) => recentGrid.appendChild(cardEl(x)));
    }
    if (loadMore) loadMore.style.display = "none";
    reveal("#recentGrid .card");
  };

/* -------- INIT -------- */
(function init() {
  skeletons(eliteGrid, 8);
  skeletons(recentGrid, 8);
  // nạp dữ liệu 1 lần, sau đó renderAll dựa trên state.view
  Promise.all([api.getEliteFeatured(), api.getJustLaunch()]).then(() =>
    renderAll()
  );
})();
