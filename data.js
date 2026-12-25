/* ============================================================
   CAPTN – TOUT LE CONTENU DU SITE EST ICI.
   Pour modifier le site, change simplement les textes ci-dessous.
   (Les exemples marqués "EXEMPLE" sont à remplacer.)
   ============================================================ */
window.CAPTN = {
  name: "CAPTN",
  tagline: "On commente les tournois esport en direct sur Twitch.",
  intro: "CAPTN est une équipe de casters. On diffuse des tournois en live avec notre propre habillage, et on met les rediffusions sur YouTube.",

  // Image de fond de l’accueil (optionnel) : mets une photo dans assets/ et écris son nom, ex: "hero.jpg". Laisse "" sinon.
  heroImage: "",

  // Chiffres clés de l’accueil. EXEMPLE : remplace par tes vrais chiffres, ou vide la liste pour la masquer.
  stats: [
    { value: "10+", label: "casts réalisés" },
    { value: "3", label: "casteurs dans l’équipe" },
    { value: "100 %", label: "en français" }
  ],

  // Remplace les "#" par tes vrais liens quand tu les as
  links: {
    twitch: "https://www.twitch.tv/captn_rl",
    youtube: "https://www.youtube.com/channel/UCeRL-oTBzykwa0rn1ZO0bHg",
    discord: "#",
    x: "https://x.com/captnrl",
    tiktok: "https://www.tiktok.com/@captnlive",
    email: "contact@exemple.com",
    formRecrutement: "#"   // lien de ton Google Form (gratuit)
  },

  // Équipe : photo = nom d'un fichier dans le dossier assets (ex: "alex.jpg"), ou "" pour des initiales
  team: [
    { name: "Astozz", role: "Directeur", bio: "", photo: "" },
    { name: "Ney", role: "Graphiste", bio: "", photo: "" },
    { name: "Batoub", role: "Casteur", bio: "", photo: "" },
    { name: "LewanYoshi", role: "Casteur", bio: "", photo: "" },
    { name: "Vityx", role: "Casteur", bio: "", photo: "" }
  ],

  // Planning : date au format AAAA-MM-JJTHH:MM:00+01:00 (+01:00 en hiver, +02:00 en été)
  // Les casts passés disparaissent tout seuls.
  planning: [
    { date: "2027-01-16T18:00:00+01:00", title: "EXEMPLE – Finale du tournoi", game: "Nom du jeu", link: "#" },
    { date: "2027-01-23T20:00:00+01:00", title: "EXEMPLE – Qualifications", game: "Nom du jeu", link: "#" }
  ],

  // VOD : youtubeId = la fin du lien YouTube (youtube.com/watch?v=XXXXXXXXXXX)
  vods: [
    { title: "EXEMPLE – Cast de la finale", game: "Nom du jeu", date: "2026-12-12", youtubeId: "dQw4w9WgXcQ" }
  ],

  // Postes ouverts au recrutement
  roles: [
    { name: "Caster", desc: "Tu commentes les matchs en direct et tu fais vivre l'action." },
    { name: "Co-caster / Analyste", desc: "Tu expliques les stratégies et tu analyses le jeu." },
    { name: "Réalisateur·rice / Technique", desc: "Tu gères le stream : OBS, scènes, overlays." }
  ]
};
