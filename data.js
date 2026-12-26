/* ============================================================
   CAPTN – TOUT LE CONTENU DU SITE EST ICI.
   Pour modifier le site, change simplement les textes ci-dessous.
   ============================================================ */
window.CAPTN = {
  name: "CAPTN",
  tagline: "On commente les tournois esport en direct sur Twitch.",
  intro: "CAPTN est une équipe de casteurs. On diffuse des tournois en live avec nos propres graphismes, et on met les rediffusions sur YouTube.",

  // Image de fond de l’accueil (optionnel) : mets une photo dans assets/ et écris son nom, ex: "hero.jpg". Laisse "" sinon.
  heroImage: "",

  // Chiffres clés de l’accueil. Vide la liste pour masquer la bande.
  stats: [
    { value: "1", label: "cast réalisé" },
    { value: "5", label: "personnes dans l’équipe" }
  ],

  links: {
    twitch: "https://www.twitch.tv/captn_rl",
    youtube: "https://www.youtube.com/channel/UCeRL-oTBzykwa0rn1ZO0bHg",
    discord: "https://discord.gg/GnRSG4Ex94",
    x: "https://x.com/captnrl",
    tiktok: "https://www.tiktok.com/@captnlive",
    email: ""   // ajoute ton adresse mail ici pour l’afficher sur la page Contact
  },

  // Équipe : photo = nom d'un fichier dans le dossier assets (ex: "alex.jpg"), ou "" pour afficher le logo
  team: [
    { name: "Astozz", role: "Directeur", bio: "", photo: "" },
    { name: "Ney", role: "Graphiste", bio: "", photo: "" },
    { name: "Batoub", role: "Casteur", bio: "", photo: "" },
    { name: "LewanYoshi", role: "Casteur", bio: "", photo: "" },
    { name: "Vityx", role: "Casteur", bio: "", photo: "" }
  ],

  // Planning : ajoute un cast ici, il apparaîtra sur l’accueil et sur la page Planning.
  // Exemple : { date: "2027-01-16T18:00:00+01:00", title: "Finale du tournoi", game: "Nom du jeu", link: "https://www.twitch.tv/captn_rl" }
  // (+01:00 en hiver, +02:00 en été). Les casts passés disparaissent tout seuls.
  planning: [],

  // Replays : ajoute une vidéo ici. youtubeId = la fin du lien YouTube après "v=".
  // Exemple : { title: "Finale du tournoi", game: "Nom du jeu", date: "2027-01-17", youtubeId: "XXXXXXXXXXX" }
  vods: [],

  // Postes ouverts. Les candidatures se font uniquement sur le Discord.
  roles: [
    { name: "Casteur", desc: "Tu commentes les matchs en direct et tu fais vivre l’action." },
    { name: "Co-casteur / Analyste", desc: "Tu expliques les stratégies et tu analyses le jeu." },
    { name: "Technique", desc: "Tu gères le stream : OBS, scènes, overlays." }
  ]
};
