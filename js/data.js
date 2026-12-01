

const CV = {
  nom: "Amine Aouici",
  titre: "Étudiant en Systèmes & Réseaux",
  recherche: "Recherche d’un stage de 2 mois dès que possible ou d’une alternance (3 semaines entreprise / 1 semaine école)",
  photo: "img/Amine.jpg", 
  contact: [
    { type: "lieu", texte: "Paris, Île-de-France" },
    { type: "mail", texte: "aouici.amine17@gmail.com", lien: "mailto:aouici.amine17@gmail.com" },
    { type: "github", texte: "github.com/Amine11171", lien: "https://github.com/Amine11171" },
    { type: "permis", texte: "Permis B, véhiculé" },
  ],

  competences: [
    { titre: "Support & maintenance", items: ["Assistance utilisateur (N1)", "Installation de postes", "Résolution d’incidents", "GLPI", "ITIL"] },
    { titre: "Systèmes", items: ["Windows Server", "Active Directory", "GPO", "RODC", "Linux Ubuntu", "RAID", "bind9", "nginx", "DHCP", "VMware", "VirtualBox"] },
    { titre: "Réseaux & sécurité", items: ["VLAN", "OSPF", "OpenVPN", "WireGuard", "IPsec over GRE", "OPNsense / pfSense HA", "DMZ", "ufw", "SSL", "Durcissement", "OSINT", "EVE-NG", "Packet Tracer"] },
    { titre: "Supervision & automatisation", items: ["Prometheus", "Node Exporter", "Netdata", "Bash", "cron", "Sauvegardes planifiées"] },
    { titre: "Cloud & conteneurs", items: ["Docker", "Docker Compose", "AWS EC2", "AWS RDS", "AWS IAM", "AWS S3"] },
    { titre: "Développement & data", items: ["PHP", "JavaScript", "SQL / MySQL", "Python", "Flask", "pandas", "scikit-learn", "Go", "Java", "C"] },
    { titre: "Gestion de projet & outils", items: ["Cahier des charges", "Gantt", "Trello", "Devis", "UML", "Git / GitHub", "Excel (VBA)"] },
  ],

  certifications: {
    organisme: "Cisco Networking Academy (2026)",
    items: ["Networking Devices and Initial Configuration", "Network Defense", "Ethical Hacker", "Linux 1", "Python Essentials 2"],
  },

  langues: [
    { langue: "Anglais", niveau: "B2", pourcentage: 70 },
    { langue: "Espagnol", niveau: "B1", pourcentage: 50 },
  ],

  savoirEtre: ["Relation client", "Travail en équipe", "Autonomie", "Rigueur"],

  interets: [
    { titre: "Voyages", texte: "Algérie, Grèce, Allemagne, Italie, Espagne, Suisse, Belgique, Croatie, Angleterre" },
    { titre: "Sport", texte: "Boxe, jiu-jitsu, musculation et cardio" },
  ],

  formations: [
    {
      titre: "Bachelor Systèmes & Réseaux",
      lieu: "ESGI, Paris",
      dates: "Janvier 2025 – 2027",
      details: [
        "Administration Linux et Windows Server, Active Directory, GPO",
        "Services réseaux (DNS, DHCP), VLAN, routage, switching, EVE-NG, Packet Tracer",
        "Virtualisation, cloud AWS, Docker, supervision et gestion de parc (GLPI, ITIL)",
        "Sécurité informatique, OSINT, développement (Go, Java, C), data mining et IA",
      ],
    },
    { titre: "Diplôme de Comptabilité et de Gestion (DCG)", lieu: "Candidat libre", dates: "2025 – en cours", details: [] },
    { titre: "Licence Gestion", lieu: "Université Panthéon-Sorbonne, Paris", dates: "Septembre 2022 – juin 2024", details: [] },
    { titre: "Baccalauréat général", lieu: "Lycée Maurice Ravel, Paris", dates: "Juin 2021", details: [] },
  ],

  projets: [
    {
      titre: "Projet annuel – UpcycleConnect",
      cadre: "ESGI",
      dates: "2025 – 2026",
      tags: ["Réseau", "Sécurité", "Windows Server"],
      details: [
        "Infrastructure de 6 sites sous EVE-NG : VLAN, cluster HA OPNsense / pfSense, DMZ, VPN site-à-site et nomade, OSPF, IPsec over GRE, AD / GPO, GLPI",
        "Redondance et PRA : DHCP et DNS Linux, sauvegardes planifiées, RODC",
        "Application web (JavaScript, PHP, API Go, Stripe) déployée en conteneurs Docker",
        "Cahier des charges, Gantt, devis et documentation technique",
      ],
    },
    {
      titre: "Infrastructure Linux – TechNova",
      cadre: "ESGI",
      dates: "2026",
      tags: ["Linux", "Automatisation"],
      details: [
        "RAID 1 reconstruit après panne simulée, DNS bind9, nginx HTTPS, ufw, SSH sans root",
        "Sauvegarde quotidienne automatisée (Bash + cron), supervision Netdata",
      ],
    },
    {
      titre: "Application full stack conteneurisée",
      cadre: "ESGI",
      dates: "2026",
      tags: ["Docker", "API"],
      details: ["Déploiement en une commande : nginx, API REST Flask, MySQL (Docker Compose)"],
    },
    {
      titre: "Cloud AWS",
      cadre: "ESGI",
      dates: "2026",
      tags: ["Cloud"],
      details: ["EC2 + Apache, RDS MySQL, compte IAM en lecture seule S3, purge S3 automatique"],
    },
    {
      titre: "Jeu en C – Babyfoot Miniature",
      cadre: "ESGI",
      dates: "2026",
      tags: ["C"],
      details: ["Jeu dans le terminal : saisie clavier en temps réel (termios), affichage ANSI, IA du boss"],
    },
    {
      titre: "Fight World Arena – site web de A à Z",
      cadre: "Projet annuel ESGI",
      dates: "2025",
      tags: ["Web", "Déploiement"],
      details: [
        "Site et back-office PHP / JS / MySQL : rôles, captcha, newsletter, export PDF",
        "Site mis en production sur OVH (SSL, .htaccess, SMTP), plus de 145 h de travail",
      ],
    },
    {
      titre: "Machine learning – prix des smartphones",
      cadre: "ESGI",
      dates: "2026",
      tags: ["Python", "Data"],
      details: ["Random Forest optimisé (GridSearch), évaluation MAE / RMSE / R²"],
    },
  ],

  experiences: [
    { titre: "Employé polyvalent", lieu: "Monoprix, Paris La Fourche (CDD étudiant)", dates: "Mai – juin 2026", details: ["Mise en rayon, réassort et contrôle des dates de péremption"] },
    { titre: "Équipier polyvalent", lieu: "CRIT, Paris", dates: "Depuis mai 2025", details: ["Vente en buvette et vente ambulante : encaissement, service rapide, relation client"] },
    { titre: "Hôte d’accueil et manutention", lieu: "Mahola, Paris", dates: "Depuis mars 2024", details: ["Accueil des visiteurs et montage de salons, principalement à l’Accor Arena"] },
    { titre: "Garde d’enfants et aide aux devoirs", lieu: "Particulier et Association Socrate, Paris", dates: "2020 – 2026", details: ["Garde régulière d’enfants, accompagnement scolaire et aide aux devoirs"] },
  ],
};
