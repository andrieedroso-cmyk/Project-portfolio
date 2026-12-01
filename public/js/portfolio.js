"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
 

function fallbackAvatar(name, hue = 200) {
  const initials = String(name || "?")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <defs>
      <radialGradient id="g" cx="50%" cy="35%" r="80%">
        <stop offset="0%" stop-color="hsl(${hue} 75% 38%)"/>
        <stop offset="100%" stop-color="hsl(${(hue + 35) % 360} 70% 10%)"/>
      </radialGradient>
    </defs>
    <rect width="200" height="200" fill="url(#g)"/>
    <circle cx="100" cy="100" r="78" fill="none" stroke="hsl(${hue} 100% 75%)" stroke-opacity="0.45" stroke-width="2"/>
    <text x="100" y="116" text-anchor="middle" font-family="Cinzel, serif" font-size="54" font-weight="700" fill="#fff">${esc(initials)}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function fallbackScene(label, hue = 200) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="hsl(${(hue + 220) % 360} 65% 10%)"/>
        <stop offset="65%" stop-color="hsl(${hue} 70% 28%)"/>
        <stop offset="100%" stop-color="hsl(${(hue + 30) % 360} 85% 50%)"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#sky)"/>
    <circle cx="620" cy="140" r="46" fill="hsl(${hue} 100% 90%)" opacity="0.85"/>
    <polygon points="0,600 180,320 360,460 560,270 800,450 800,600" fill="hsl(${hue} 55% 16%)"/>
    <text x="40" y="555" font-family="Outfit, sans-serif" font-size="24" fill="rgba(255,255,255,0.85)">${esc(label)}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const MEMBERS = (window.GUILD_MEMBERS || []).map((m, idx) => ({
  ...m,
  idx,
  resolvedAvatar: m.avatar ? window.ASSET_BASE + m.avatar.replace(/^\/+/, "") : fallbackAvatar(m.name, m.hue),
  resolvedGallery: (m.gallery || []).map((g, k) => ({
    ...g,
    resolvedSrc: g.src
      ? window.ASSET_BASE + g.src.replace(/^\/+/, "")
      : fallbackScene(`${m.nick} — ${g.caption}`, ((m.hue || 200) + k * 25) % 360),
  })),
}));

// Attach clean SVG fallbacks if local image files haven't been uploaded to public/images/members/ yet
$$("img[data-avatar]").forEach((img) => {
  const m = MEMBERS[+img.dataset.avatar];
  if (!m) return;
  img.addEventListener("error", () => {
    img.src = fallbackAvatar(m.name, m.hue);
  }, { once: true });
});

$$("img[data-scene]").forEach((img) => {
  const [mi, gi] = img.dataset.scene.split("-").map(Number);
  const m = MEMBERS[mi];
  const item = m?.gallery?.[gi];
  if (!m || !item) return;
  img.addEventListener("error", () => {
    img.src = fallbackScene(`${m.nick} — ${item.caption}`, ((m.hue || 200) + gi * 25) % 360);
  }, { once: true });
});

let currentMember = 0;
let currentTab = "status";
let toastTimer = null;

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

const TABS = [
  ["status", "Status Window"],
  ["about", "About Me"],
  ["hobbies", "Hobbies"],
  ["exp", "Experiences"],
  ["gallery", "Gallery"],
  ["goals", "Goals & Dreams"],
  ["fav", "Favorites"],
];

function openProfile(index) {
  if (!MEMBERS[index]) return;
  currentMember = index;
  currentTab = "status";
  $("#siteView").hidden = true;
  $("#profileView").hidden = false;

  const total = MEMBERS.length;
  const m = MEMBERS[index];
  const prevIdx = (index + total - 1) % total;
  const nextIdx = (index + 1) % total;

  $("#profileView").innerHTML = `
    <div class="pf" style="--h:${m.hue || 200}">
      <div class="pf-nav">
        <div class="grp"><button class="btn ghost sm" type="button" data-go="members">&larr; All Members</button></div>
        <div class="grp">
          <button class="btn ghost sm" type="button" data-go="member-${prevIdx + 1}">&lsaquo; ${esc(MEMBERS[prevIdx].nick)}</button>
          <button class="btn ghost sm" type="button" data-go="member-${nextIdx + 1}">${esc(MEMBERS[nextIdx].nick)} &rsaquo;</button>
        </div>
      </div>

      <div class="panel pf-hero">
        <div class="avatar"><img id="pfAvatarImg" src="${esc(m.resolvedAvatar)}" alt="${esc(m.name)}"></div>
        <div>
          <div class="tags">
            <span class="tag gold">${esc(m.title)}</span>
            <span class="tag">${esc(m.rank)}</span>
          </div>
          <h1>${esc(m.name)}</h1>
          <div class="muted">“${esc(m.nick)}” &middot; ${esc(m.course)} &middot; Age ${esc(m.age)}</div>
          <p class="motto">${esc(m.motto)}</p>
        </div>
      </div>

      <div class="tabs" role="tablist">
        ${TABS.map(([key, label]) => `
          <button class="tab${currentTab === key ? " on" : ""}" type="button" role="tab" data-act="tab" data-t="${key}">${label}</button>`).join("")}
      </div>

      <div id="tabBody"></div>
    </div>`;

  const pfImg = $("#pfAvatarImg");
  pfImg.addEventListener("error", () => {
    pfImg.src = fallbackAvatar(m.name, m.hue);
  }, { once: true });

  renderProfileTab();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderProfileTab() {
  const m = MEMBERS[currentMember];
  $$(".tab", $("#profileView")).forEach((b) => b.classList.toggle("on", b.dataset.t === currentTab));

  const bar = (name, level) => `
    <div class="bar-row">
      <span>${esc(name)}</span>
      <div class="meter"><i style="width:${level}%"></i></div>
      <b>${level}</b>
    </div>`;

  const pills = (arr) => `<div class="pill-list">${(arr || []).map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div>`;

  const views = {
    status: `
      <div class="grid2">
        <div class="win">
          <h3>Character Info</h3>
          <dl class="kv">
            <dt>Name</dt><dd>${esc(m.name)}</dd>
            <dt>Nickname</dt><dd>${esc(m.nick)}</dd>
            <dt>Course</dt><dd>${esc(m.course)}</dd>
            <dt>Title</dt><dd>${esc(m.title)}</dd>
            <dt>Email</dt><dd>${esc(m.email)}</dd>
          </dl>
        </div>
        <div class="win">
          <h3>Core Skills</h3>
          ${(m.skills || []).map((s) => bar(s.n, s.l)).join("")}
        </div>
      </div>
      <div class="win" style="margin-top:1.1rem">
        <h3>Biography</h3>
        <p>${esc(m.bio)}</p>
      </div>`,
    about: `
      <div class="grid2">
        <div class="win"><h3>Personality</h3><p>${esc(m.personality)}</p></div>
        <div class="win"><h3>Strengths</h3>${pills(m.strengths)}</div>
        <div class="win"><h3>Interests</h3>${pills(m.interests)}</div>
        <div class="win"><h3>Future Direction</h3><p>${esc(m.future)}</p></div>
      </div>`,
    hobbies: `
      <div class="grid2">
        ${(m.hobbies || []).map((h) => `
          <div class="win">
            <h3>${esc(h.name)}</h3>
            <p>${esc(h.desc)}</p>
            <p class="muted small" style="margin-top:0.5rem">Caption: ${esc(h.caption)}</p>
          </div>`).join("")}
      </div>`,
    exp: `
      <div class="grid2">
        ${(m.exps || []).map((e) => `
          <div class="win">
            <div class="muted small">${esc(e.cat)} &middot; ${esc(e.date)}</div>
            <h3 style="margin-top:0.25rem">${esc(e.title)}</h3>
            <p>${esc(e.desc)}</p>
          </div>`).join("")}
      </div>`,
    gallery: `
      <div class="masonry">
        ${m.resolvedGallery.map((g, gi) => `
          <button class="tile" type="button" data-act="gopen" data-mi="${currentMember}" data-gi="${gi}">
            <img src="${esc(g.resolvedSrc)}" alt="${esc(g.caption)}" onerror="this.src='${fallbackScene(`${m.nick} — ${g.caption}`, ((m.hue || 200) + gi * 25) % 360)}'">
            <span class="cap">${esc(g.caption)}</span>
          </button>`).join("")}
      </div>`,
    goals: `
      <div class="grid2">
        <div class="win"><h3>Ambitions</h3><p>${esc(m.goals?.ambitions)}</p></div>
        <div class="win"><h3>Career Goals</h3><p>${esc(m.goals?.career)}</p></div>
        <div class="win"><h3>Dreams</h3><p>${esc(m.goals?.dreams)}</p></div>
      </div>`,
    fav: `
      <div class="grid2">
        <div class="win"><h3>Favorite Food</h3>${pills(m.fav?.food)}</div>
        <div class="win"><h3>Favorite Music</h3>${pills(m.fav?.music)}</div>
        <div class="win"><h3>Favorite Shows</h3>${pills(m.fav?.watch)}</div>
        <div class="win"><h3>Favorite Places</h3>${pills(m.fav?.places)}</div>
      </div>
      <div class="win" style="margin-top:1.1rem">
        <h3>Favorite Quotes</h3>
        ${(m.fav?.quotes || []).map((q) => `<div class="quote">“${esc(q)}”</div>`).join("")}
      </div>`,
  };

  $("#tabBody").innerHTML = views[currentTab] || views.status;
}

function openLightbox(src, caption, by) {
  const el = document.createElement("div");
  el.className = "lb";
  el.innerHTML = `
    <div class="lb-top">
      <span>${esc(by)}</span>
      <button class="icon-btn" type="button" id="lbClose" aria-label="Close">&times;</button>
    </div>
    <div class="lb-stage"><img src="${esc(src)}" alt="${esc(caption)}"></div>
    <div class="lb-foot">${esc(caption)}</div>`;
  el.addEventListener("click", (e) => {
    if (e.target === el || e.target.closest("#lbClose")) el.remove();
  });
  $("#overlay").appendChild(el);
}

function go(target) {
  $("#navlinks").classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
  if (location.hash === "#" + target) route();
  else location.hash = target;
}

function route() {
  const hash = location.hash.slice(1) || "home";
  const match = /^member-(\d+)$/.exec(hash);
  if (match) {
    const idx = +match[1] - 1;
    if (MEMBERS[idx]) return openProfile(idx);
  }

  $("#profileView").hidden = true;
  $("#siteView").hidden = false;
  const sectionId = ["home", "members", "about", "gallery", "contact"].includes(hash) ? hash : "home";
  $$("#navlinks a").forEach((a) => a.classList.toggle("on", a.dataset.go === sectionId));
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.addEventListener("click", async (e) => {
  const goBtn = e.target.closest("[data-go]");
  if (goBtn) {
    e.preventDefault();
    return go(goBtn.dataset.go);
  }
  const actBtn = e.target.closest("[data-act]");
  if (!actBtn) return;

  const act = actBtn.dataset.act;
  if (act === "tab") {
    currentTab = actBtn.dataset.t;
    renderProfileTab();
  } else if (act === "gfilter") {
    const filter = actBtn.dataset.f;
    $$("#gchips .chip").forEach((c) => c.classList.toggle("on", c.dataset.f === filter));
    $$("#ggrid .tile").forEach((tile) => {
      tile.hidden = filter !== "all" && tile.dataset.mi !== filter;
    });
  } else if (act === "gopen") {
    const tileImg = actBtn.querySelector("img");
    const m = MEMBERS[+actBtn.dataset.mi];
    const g = m?.gallery?.[+actBtn.dataset.gi];
    if (tileImg && m && g) openLightbox(tileImg.src, g.caption, m.name);
  } else if (act === "copy") {
    try {
      await navigator.clipboard.writeText(actBtn.dataset.t);
      toast("Copied: " + actBtn.dataset.t);
    } catch {
      toast(actBtn.dataset.t);
    }
  }
});

$("#burger").addEventListener("click", () => {
  const open = $("#navlinks").classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", String(open));
});

window.addEventListener("hashchange", route);

(() => {
  const canvas = $("#fx");
  const ctx = canvas.getContext("2d");
  let stars = [];
  const resize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    stars = Array.from({ length: Math.min(70, Math.floor(innerWidth / 18)) }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.5,
      v: Math.random() * 0.25 + 0.08,
    }));
  };
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(160, 225, 255, 0.55)";
    for (const s of stars) {
      s.y -= s.v;
      if (s.y < 0) s.y = canvas.height;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  };
  resize();
  addEventListener("resize", resize);
  tick();
})();

route();