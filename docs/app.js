const phrases = [
  "Building ecosystem...",
  "Code • Build • Innovate • Together",
  "Secure & innovative systems",
  "Together for a greater tech future"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;
const typingEl = document.getElementById("typing");

function type() {
  const current = phrases[phraseIndex];
  typingEl.textContent = deleting ? current.substring(0, charIndex - 1) : current.substring(0, charIndex + 1);
  deleting ? charIndex-- : charIndex++;

  let speed = deleting ? 45 : 90;
  if (!deleting && charIndex === current.length) {
    speed = 1800;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }
  setTimeout(type, speed);
}
type();

// Mobile nav
const navLinks = document.getElementById("nav-links");
const menuToggle = document.getElementById("menu-toggle");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  })
);

// i18n
const translations = {
  en: {
    nav_home: "Home", nav_about: "About", nav_domains: "Domains", nav_projects: "Projects", nav_team: "Team", nav_join: "Join",
    hero_subtitle: "Together for a greater tech future",
    hero_btn_projects: "View our projects", hero_btn_join: "Join the Clan",
    about_title: "Who are we?",
    about_desc: "NovaLabsClan is a collective of tech enthusiasts united around one vision: build, learn and innovate together.",
    val1_title: "Innovation", val1_desc: "Exploring new technologies and pushing boundaries.",
    val2_title: "Quality", val2_desc: "Clean, documented and maintainable code.",
    val3_title: "Mutual Aid", val3_desc: "Sharing knowledge and growing together.",
    val4_title: "Openness", val4_desc: "Promoting open-source and community contribution.",
    domains_title: "Our domains",
    dom1_title: "Development", dom1_desc: "Web and mobile apps, tools and libraries.",
    dom2_title: "Cybersecurity", dom2_desc: "Offensive and defensive security, penetration testing.",
    dom3_title: "Networks & Systems", dom3_desc: "Network architecture, systems and administration.",
    dom4_title: "Team spirit", dom4_desc: "Collaboration, hackathons, workshops and mentorship.",
    projects_title: "Our projects",
    proj1_desc: "Open-source platform and community for developers and students.",
    proj2_desc: "Hands-on labs in network security, Linux and pentesting.",
    proj3_desc: "Infrastructure, system administration and networking projects.",
    badge_active: "Active", badge_progress: "In progress", badge_progress2: "In progress",
    team_title: "Our Team",
    team_desc: "The people behind NovaLabsClan. (Edit names, roles, and bios in this file.)",
    team_role_placeholder: "Role / Position",
    team_role_placeholder2: "Role / Position",
    team_role_placeholder3: "Role / Position",
    team_links_soon: "Links to add",
    team_links_soon2: "Links to add",
    team_links_soon3: "Links to add",
    join_title: "Join the Clan",
    join_desc: "Are you a developer, student, cybersecurity or networking enthusiast? There is a place for you at NovaLabsClan.",
    form_btn: "Send", form_sending: "Sending...", form_error: "Something went wrong. Please try again.",
    form_required: "Please fill in all fields.",
    form_success: "Thanks, your message was received. We'll get back to you soon.",
    contact_note: "You can also reach us through our socials (links coming soon).",
    socials_soon: "Social links coming soon",
    footer_text: "Built by the NovaLabsClan team."
  },
  fr: {
    nav_home: "Accueil", nav_about: "À propos", nav_domains: "Domaines", nav_projects: "Projets", nav_team: "Équipe", nav_join: "Rejoindre",
    hero_subtitle: "Together for a greater tech future",
    hero_btn_projects: "Voir nos projets", hero_btn_join: "Rejoindre le Clan",
    about_title: "Qui sommes-nous ?",
    about_desc: "NovaLabsClan est un collectif de passionnés de technologie réunis autour d'une vision : construire, apprendre et innover ensemble.",
    val1_title: "Innovation", val1_desc: "Explorer de nouvelles technologies et repousser les limites.",
    val2_title: "Qualité", val2_desc: "Un code propre, documenté et maintenable.",
    val3_title: "Entraide", val3_desc: "Partager les connaissances et progresser ensemble.",
    val4_title: "Ouverture", val4_desc: "Favoriser l'open-source et la contribution communautaire.",
    domains_title: "Nos domaines",
    dom1_title: "Développement", dom1_desc: "Applications web, mobiles, outils et bibliothèques.",
    dom2_title: "Cybersécurité", dom2_desc: "Sécurité offensive, défensive et tests d'intrusion.",
    dom3_title: "Réseaux & Systèmes", dom3_desc: "Architectures réseau, systèmes et administration.",
    dom4_title: "Esprit d'équipe", dom4_desc: "Collaboration, hackathons, workshops et mentorat.",
    projects_title: "Nos projets",
    proj1_desc: "Plateforme et communauté open-source pour développeurs et étudiants.",
    proj2_desc: "Labs pratiques en sécurité réseau, Linux et pentesting.",
    proj3_desc: "Infrastructure, administration système et projets réseau.",
    badge_active: "Actif", badge_progress: "En cours", badge_progress2: "En cours",
    team_title: "Notre équipe",
    team_desc: "Les personnes qui font vivre NovaLabsClan. (Modifie les noms, rôles et bios dans ce fichier.)",
    team_role_placeholder: "Rôle / Poste",
    team_role_placeholder2: "Rôle / Poste",
    team_role_placeholder3: "Rôle / Poste",
    team_links_soon: "Liens à ajouter",
    team_links_soon2: "Liens à ajouter",
    team_links_soon3: "Liens à ajouter",
    join_title: "Rejoindre le Clan",
    join_desc: "Tu es développeur, étudiant, passionné de cybersécurité ou de réseaux ? Il y a une place pour toi chez NovaLabsClan.",
    form_btn: "Envoyer", form_sending: "Envoi...", form_error: "Une erreur est survenue. Réessaie.",
    form_required: "Merci de remplir tous les champs.",
    form_success: "Merci, ton message a bien été reçu. On te répond vite.",
    contact_note: "Tu peux aussi nous contacter via nos réseaux (liens à venir).",
    socials_soon: "Liens sociaux à venir",
    footer_text: "Fait par l'équipe NovaLabsClan."
  }
};

let lang = "fr";
const langBtn = document.getElementById("lang-btn");

function applyTranslations() {
  document.documentElement.lang = lang;
  langBtn.textContent = lang === "fr" ? "🇬🇧 EN" : "🇫🇷 FR";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = translations[lang][key];
    if (value) el.textContent = value;
  });
}

langBtn.addEventListener("click", () => {
  lang = lang === "fr" ? "en" : "fr";
  applyTranslations();
});

// Contact form
document.getElementById("contact-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const status = document.getElementById("form-status");
  const btn = document.getElementById("submit-btn");

  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim(),
    website: document.getElementById("website").value.trim() // honeypot
  };

  status.className = "form-status";
  if (!data.name || !data.email || !data.message) {
    status.textContent = translations[lang].form_required;
    status.classList.add("error");
    return;
  }

  btn.disabled = true;
  btn.textContent = translations[lang].form_sending;
  status.textContent = "";

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(result.message || "Request failed");
    status.textContent = translations[lang].form_success;
    status.classList.add("success");
    e.target.reset();
  } catch (err) {
    status.textContent = err.message || translations[lang].form_error;
    status.classList.add("error");
  } finally {
    btn.disabled = false;
    btn.textContent = translations[lang].form_btn;
  }
});

// Mark JS-enabled (for reveal styles)
document.documentElement.classList.add('js');

// Scroll reveal
const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
revealItems.forEach((el) => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((el) => revealObs.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('visible'));
}

// Active nav link on scroll
const sectionIds = ['home', 'about', 'domains', 'projects', 'team', 'join'];
const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
const navAnchors = Array.from(document.querySelectorAll('nav a[href^="#"]'));

function setActiveNav() {
  let current = 'home';
  const offset = 120;
  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= offset && rect.bottom > offset) current = sec.id;
  });
  navAnchors.forEach((a) => {
    const match = a.getAttribute('href') === `#${current}`;
    a.classList.toggle('active', match);
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });
window.addEventListener('load', setActiveNav);
setActiveNav();

// Back to top
const backToTop = document.getElementById('back-to-top');
function toggleBackToTop() {
  backToTop.classList.toggle('show', window.scrollY > 500);
}
window.addEventListener('scroll', toggleBackToTop, { passive: true });
toggleBackToTop();
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
