

const ICONES = {
  lieu: '<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3l-8 4.9zM5.2 7l6.8 4.2L18.8 7H5.2z"/>',
  github: '<path d="M8.7 16.3 4.4 12l4.3-4.3 1.4 1.4L7.2 12l2.9 2.9-1.4 1.4zm6.6 0-1.4-1.4 2.9-2.9-2.9-2.9 1.4-1.4 4.3 4.3-4.3 4.3z"/>',
  permis: '<path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11v7h-2v-2H7v2H5v-7zm2.2 0h9.6l-1-3H8.2l-1 3zM7.5 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>',
};

const $ = (sel) => document.querySelector(sel);

function el(tag, attrs = {}, ...enfants) {
  const node = document.createElement(tag);
  for (const [cle, valeur] of Object.entries(attrs)) {
    if (cle === "class") node.className = valeur;
    else if (cle === "html") node.innerHTML = valeur;
    else node.setAttribute(cle, valeur);
  }
  for (const enfant of enfants.flat()) {
    if (enfant == null) continue;
    node.append(enfant instanceof Node ? enfant : document.createTextNode(enfant));
  }
  return node;
}

function icone(type) {
  const conteneur = document.createElement("span");
  conteneur.innerHTML = `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true">${ICONES[type] || ""}</svg>`;
  return conteneur.firstElementChild;
}

function initiales(nom) {
  return nom.split(" ").map((m) => m[0]).join("").slice(0, 2).toUpperCase();
}
function renderEntete() {
  document.title = `${CV.nom} – CV ${CV.titre}`;
  $("#nom").textContent = CV.nom;
  $("#titre").textContent = CV.titre;
  $("#recherche").textContent = CV.recherche;

  const photo = $("#photo");
  if (CV.photo) {
    photo.append(el("img", { src: CV.photo, alt: `Photo de ${CV.nom}` }));
  } else {
    photo.append(el("span", {}, initiales(CV.nom)));
  }
}

function renderContact() {
  const liste = $("#contact");
  CV.contact.forEach((c) => {
    const contenu = c.lien
      ? el("a", { href: c.lien, target: c.lien.startsWith("http") ? "_blank" : "_self", rel: "noopener" }, c.texte)
      : el("span", {}, c.texte);
    liste.append(el("li", {}, icone(c.type), contenu));
  });
}

function renderCompetences() {
  const bloc = $("#competences");
  CV.competences.forEach((groupe) => {
    bloc.append(
      el("div", { class: "groupe" },
        el("h3", {}, groupe.titre),
        el("ul", { class: "puces" }, groupe.items.map((i) => el("li", {}, i)))
      )
    );
  });
}

function renderCertifications() {
  const bloc = $("#certifications");
  bloc.append(
    el("h3", {}, CV.certifications.organisme),
    el("ul", { class: "liste-simple" }, CV.certifications.items.map((i) => el("li", {}, i)))
  );
}

function renderLangues() {
  const bloc = $("#langues");
  CV.langues.forEach((l) => {
    bloc.append(
      el("div", { class: "langue" },
        el("div", { class: "langue-ligne" }, el("span", {}, l.langue), el("strong", {}, l.niveau)),
        el("div", { class: "jauge" }, el("div", { class: "jauge-remplie", style: `--niveau:${l.pourcentage}%` }))
      )
    );
  });
}

function renderSavoirEtre() {
  $("#savoir-etre").append(el("ul", { class: "puces" }, CV.savoirEtre.map((s) => el("li", {}, s))));
}

function renderInterets() {
  const bloc = $("#interets");
  CV.interets.forEach((i) => bloc.append(el("p", {}, el("strong", {}, `${i.titre} : `), i.texte)));
}

function entreeFrise(item, extra = null) {
  return el("article", { class: "entree reveal" },
    el("div", { class: "entree-entete" },
      el("h3", {}, item.titre),
      el("span", { class: "dates" }, item.dates)
    ),
    el("p", { class: "lieu" }, item.lieu || item.cadre),
    extra,
    item.details && item.details.length
      ? el("ul", { class: "details" }, item.details.map((d) => el("li", {}, d)))
      : null
  );
}

function renderFormations() {
  const frise = $("#formations");
  CV.formations.forEach((f) => frise.append(entreeFrise(f)));
}

function renderExperiences() {
  const frise = $("#experiences");
  CV.experiences.forEach((e) => frise.append(entreeFrise(e)));
}

function renderProjets() {
  const frise = $("#projets");
  const filtres = $("#filtres");
  const tags = ["Tous", ...new Set(CV.projets.flatMap((p) => p.tags))];

  const afficher = (tag) => {
    frise.innerHTML = "";
    CV.projets
      .filter((p) => tag === "Tous" || p.tags.includes(tag))
      .forEach((p) => {
        const badges = el("div", { class: "tags" }, p.tags.map((t) => el("span", { class: "tag" }, t)));
        const entree = entreeFrise(p, badges);
        entree.classList.add("visible");
        frise.append(entree);
      });
    filtres.querySelectorAll("button").forEach((b) => b.classList.toggle("actif", b.dataset.tag === tag));
  };

  tags.forEach((tag) => {
    const bouton = el("button", { type: "button", "data-tag": tag }, tag);
    bouton.addEventListener("click", () => afficher(tag));
    filtres.append(bouton);
  });

  afficher("Tous");
}

function initTheme() {
  const racine = document.documentElement;
  let theme = "clair";
  try {
    theme = localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair");
  } catch (e) { /* stockage indisponible */ }
  racine.dataset.theme = theme;

  $("#bouton-theme").addEventListener("click", () => {
    theme = racine.dataset.theme === "sombre" ? "clair" : "sombre";
    racine.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) { /* rien */ }
  });
}

function initAnimations() {
  const elements = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((e) => e.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
        obs.unobserve(entree.target);
      }
    });
  }, { threshold: 0.1 });
  elements.forEach((e) => obs.observe(e));
}

document.addEventListener("DOMContentLoaded", () => {
  renderEntete();
  renderContact();
  renderCompetences();
  renderCertifications();
  renderLangues();
  renderSavoirEtre();
  renderInterets();
  renderFormations();
  renderProjets();
  renderExperiences();
  initTheme();
  initAnimations();

  $("#bouton-imprimer").addEventListener("click", () => window.print());
  $("#annee").textContent = new Date().getFullYear();
});
