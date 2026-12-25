const D = window.CAPTN;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $ = id => document.getElementById(id);
const parts = d => { const x = new Date(d), o = {timeZone:"Europe/Paris"}, f = (k,v) => x.toLocaleString("fr-FR", {...o, [k]:v});
  return { day:f("day","numeric"), mon:f("month","short").replace(".",""), wd:f("weekday","long"), t:x.toLocaleString("fr-FR",{...o,hour:"2-digit",minute:"2-digit"}).replace(":","h") }; };
const pages = [["index.html","Accueil"],["equipe.html","Équipe"],["planning.html","Planning"],["vod.html","VOD / Replays"],["recrutement.html","Recrutement"],["contact.html","Contact"]];
const cur = location.pathname.split("/").pop() || "index.html";

$("site-header").innerHTML = `<div class="wrap bar"><a class="logo" href="index.html">${esc(D.name)}</a>
<nav aria-label="Navigation principale">${pages.map(([h,t]) => `<a href="${h}"${h===cur?' aria-current="page"':''}>${t}</a>`).join("")}</nav>
<a class="btn" href="${esc(D.links.twitch)}">En direct</a></div>`;
$("site-footer").innerHTML = `<div class="wrap"><p class="foot-mark logo">${esc(D.name)}</p><div class="foot"><span>© ${new Date().getFullYear()} ${esc(D.name)}</span>
<span><a href="${esc(D.links.twitch)}">Twitch</a><a href="${esc(D.links.youtube)}">YouTube</a><a href="${esc(D.links.discord)}">Discord</a><a href="${esc(D.links.x)}">X</a><a href="${esc(D.links.tiktok)}">TikTok</a></span></div></div>`;

const upcoming = D.planning.filter(e => new Date(e.date) > Date.now()).sort((a,b) => new Date(a.date) - new Date(b.date));
const castHTML = e => { const p = parts(e.date); return `<article class="cast"><div class="date"><b>${p.day}</b><span>${p.mon}</span></div><div><h3>${esc(e.title)}</h3><p class="when">${p.wd} à ${p.t}</p><p>${esc(e.game)}</p></div><a class="btn" href="${esc(e.link)}">Voir le stream</a></article>`; };
const empty = `<p class="empty">Aucun cast programmé pour le moment. Rejoins le Discord pour être prévenu du prochain.</p>`;
const vodHTML = v => `<a class="vod" href="https://www.youtube.com/watch?v=${esc(v.youtubeId)}"><span class="ph"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${esc(v.youtubeId)}/hqdefault.jpg"></span><h3>${esc(v.title)}</h3><p>${esc(v.game)}</p></a>`;

const hero = $("hero");
if (hero && D.heroImage) { hero.classList.add("img"); hero.style.setProperty("--hero", `url("assets/${D.heroImage}")`); }
if ($("next")) $("next").innerHTML = `<p class="onair">Prochain cast</p>${upcoming[0] ? castHTML(upcoming[0]) : empty}`;
if ($("stats")) { const s = D.stats || []; if (s.length) $("stats").innerHTML = s.map(x => `<div><div class="num">${esc(x.value)}</div><p>${esc(x.label)}</p></div>`).join(""); else $("stats-band").remove(); }
if ($("latest")) $("latest").innerHTML = D.vods.slice(0,3).map(vodHTML).join("");
if ($("planning")) $("planning").innerHTML = upcoming.length ? upcoming.map(castHTML).join("") : empty;
if ($("vods")) $("vods").innerHTML = D.vods.length ? D.vods.map(vodHTML).join("") : `<p class="empty">Les replays arrivent bientôt.</p>`;
if ($("team")) $("team").innerHTML = D.team.map(m => `<article class="member">${m.photo ? `<img alt="${esc(m.name)}" src="assets/${esc(m.photo)}">` : `<div class="initials" aria-hidden="true">${esc(m.name.slice(0,2))}</div>`}<div class="body"><h3>${esc(m.name)}</h3><p class="role">${esc(m.role)}</p>${m.bio ? `<p>${esc(m.bio)}</p>` : ""}</div></article>`).join("");
if ($("roles")) $("roles").innerHTML = D.roles.map(r => `<article class="role-card"><h3>${esc(r.name)}</h3><p>${esc(r.desc)}</p></article>`).join("");
if ($("apply")) $("apply").href = D.links.formRecrutement;
if ($("mail")) { $("mail").href = "mailto:" + D.links.email; $("mail").textContent = D.links.email; }
document.querySelectorAll("[data-link]").forEach(a => a.href = D.links[a.dataset.link]);
