const D = window.CAPTN;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = d => new Date(d).toLocaleString("fr-FR", {weekday:"long", day:"numeric", month:"long", hour:"2-digit", minute:"2-digit", timeZone:"Europe/Paris"}).replace(":", "h");
const $ = id => document.getElementById(id);
const pages = [["index.html","Accueil"],["equipe.html","Équipe"],["planning.html","Planning"],["vod.html","VOD / Replays"],["recrutement.html","Recrutement"],["contact.html","Contact"]];
const cur = location.pathname.split("/").pop() || "index.html";

$("site-header").innerHTML = `<div class="wrap bar"><a class="logo" href="index.html">${esc(D.name)}</a>
<nav aria-label="Navigation principale">${pages.map(([h,t]) => `<a href="${h}"${h===cur?' aria-current="page"':''}>${t}</a>`).join("")}</nav></div>`;
$("site-footer").innerHTML = `<div class="wrap foot"><span>© ${new Date().getFullYear()} ${esc(D.name)}</span>
<span><a href="${esc(D.links.twitch)}">Twitch</a> <a href="${esc(D.links.youtube)}">YouTube</a> <a href="${esc(D.links.discord)}">Discord</a> <a href="${esc(D.links.x)}">X</a></span></div>`;

const upcoming = D.planning.filter(e => new Date(e.date) > Date.now()).sort((a,b) => new Date(a.date) - new Date(b.date));
const castHTML = e => `<article class="cast"><div class="when">${fmt(e.date)}</div><div><h3>${esc(e.title)}</h3><p>${esc(e.game)}</p></div><a class="btn" href="${esc(e.link)}">Voir le stream</a></article>`;
const empty = `<p class="empty">Aucun cast programmé pour le moment. Rejoins le Discord pour être prévenu du prochain.</p>`;
const vodHTML = v => `<a class="vod" href="https://www.youtube.com/watch?v=${esc(v.youtubeId)}"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${esc(v.youtubeId)}/hqdefault.jpg"><h3>${esc(v.title)}</h3><p>${esc(v.game)}</p></a>`;

if ($("next")) $("next").innerHTML = upcoming[0] ? `<p class="onair">Prochain cast</p>${castHTML(upcoming[0])}` : `<p class="onair">Prochain cast</p>${empty}`;
if ($("latest")) $("latest").innerHTML = D.vods.slice(0,3).map(vodHTML).join("");
if ($("planning")) $("planning").innerHTML = upcoming.length ? upcoming.map(castHTML).join("") : empty;
if ($("vods")) $("vods").innerHTML = D.vods.length ? D.vods.map(vodHTML).join("") : `<p class="empty">Les replays arrivent bientôt.</p>`;
if ($("team")) $("team").innerHTML = D.team.map(m => `<article class="member">${m.photo ? `<img alt="${esc(m.name)}" src="assets/${esc(m.photo)}">` : `<div class="initials" aria-hidden="true">${esc(m.name.slice(0,2))}</div>`}<h3>${esc(m.name)}</h3><p class="role">${esc(m.role)}</p><p>${esc(m.bio)}</p></article>`).join("");
if ($("roles")) $("roles").innerHTML = D.roles.map(r => `<article class="role-card"><h3>${esc(r.name)}</h3><p>${esc(r.desc)}</p></article>`).join("");
if ($("apply")) $("apply").href = D.links.formRecrutement;
if ($("mail")) { $("mail").href = "mailto:" + D.links.email; $("mail").textContent = D.links.email; }
document.querySelectorAll("[data-link]").forEach(a => a.href = D.links[a.dataset.link]);
