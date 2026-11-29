(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector("[data-theme-toggle]");
  if (themeButton) {
    const setTheme = (theme) => {
      root.dataset.theme = theme;
      themeButton.textContent = theme === "dark" ? "☼ Clair" : "◐ Sombre";
      themeButton.setAttribute("aria-pressed", String(theme === "dark"));
      themeButton.setAttribute("aria-label", theme === "dark" ? "Passer au thème clair" : "Passer au thème sombre");
      const themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) themeColor.setAttribute("content", theme === "dark" ? "#101b1e" : "#f4f7f6");
    };

    setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    themeButton.addEventListener("click", () => {
      const current = root.dataset.theme;
      const next = current === "dark" ? "light" : "dark";
      setTheme(next);
      try { window.localStorage.setItem("la-suite-theme-manual", next); } catch (_) { /* Le thème reste actif pour cette page. */ }
    });
  }

  const toc = document.querySelector(".toc-list");
  if (toc && "IntersectionObserver" in window) {
    const sections = [...toc.querySelectorAll('a[href^="#"]')]
      .map((link) => ({ link, section: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
      .filter((item) => item.section);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const currentId = visible[0].target.id;
      for (const { link, section } of sections) {
        if (section.id === currentId) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }, { rootMargin: "-18% 0px -68% 0px" });
    for (const { section } of sections) observer.observe(section);
  }

  const menuButton = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-main-nav]");
  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      menuButton.querySelector("[data-menu-label]").textContent = open ? "Fermer" : "Menu";
    });
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Ouvrir le menu");
        menuButton.querySelector("[data-menu-label]").textContent = "Menu";
      }
    });
  }

  const search = document.querySelector("[data-glossary-search]");
  if (search) {
    const items = [...document.querySelectorAll("[data-glossary-item]")];
    const noResults = document.querySelector("[data-no-results]");
    search.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase("fr");
      let visible = 0;
      for (const item of items) {
        const match = item.textContent.toLocaleLowerCase("fr").includes(query);
        item.hidden = !match;
        if (match) visible++;
      }
      noResults.classList.toggle("visible", visible === 0);
      search.setAttribute("aria-description", `${visible} définition${visible > 1 ? "s" : ""} affichée${visible > 1 ? "s" : ""}`);
    });
  }

  const timeline = document.querySelector("[data-parcoursup-timeline]");
  const timelineStatus = document.querySelector("[data-parcoursup-status]");
  if (timeline && timelineStatus) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const date = (value) => { const [year, month, day] = value.split("-").map(Number); return new Date(year, month - 1, day); };
    const checkpoints = [
      ["prep", "2026-12-17", "2027-01-17", "La carte Parcoursup 2027 est ouverte : tu peux explorer les formations."],
      ["voeux", "2027-01-18", "2027-03-11", "La saisie des vœux est ouverte jusqu’au 11 mars 2027."],
      ["dossier", "2027-03-12", "2027-04-01", "La saisie est terminée : complète et confirme ton dossier avant le 1er avril."],
      ["attente", "2027-04-02", "2027-05-31", "La phase de candidatures est terminée. Prépare tes préférences avant les réponses."],
      ["admission", "2027-06-01", "2027-09-09", "Les réponses et les phases d’admission sont en cours : consulte ton dossier et ses délais."],
      ["termine", "2027-09-10", "2027-12-31", "La procédure 2027 est terminée. Consulte Parcoursup pour les prochaines dates officielles."]
    ];
    const current = checkpoints.find(([, start, end]) => today >= date(start) && today <= date(end));
    if (current) {
      timelineStatus.textContent = current[3];
      timelineStatus.dataset.state = current[0];
    } else if (today < date("2026-12-17")) {
      timelineStatus.textContent = "La carte des formations Parcoursup 2027 ouvrira le 17 décembre 2026.";
      timelineStatus.dataset.state = "before";
    } else {
      timelineStatus.textContent = "Vérifie le calendrier officiel pour connaître les dates de la prochaine procédure.";
    }
  }

  const map = document.querySelector("[data-study-map]");
  const mapDetail = document.querySelector("[data-map-detail]");
  if (map && mapDetail) {
    const nodes = {
      licence: { title: "Licence", family: "Université · généralement 3 ans", text: "Un cursus universitaire qui approfondit une discipline. Il combine des cours en amphithéâtre, des travaux dirigés et du travail personnel. La licence peut ouvrir vers un master, une école ou une poursuite professionnalisante, selon le dossier et les admissions.", link: "formations/universite.html#licence", label: "Comprendre la licence" },
      deust: { title: "DEUST", family: "Université · généralement 2 ans", text: "Le diplôme d’études universitaires scientifiques et techniques est un diplôme national à visée professionnelle, préparé à l’université. Les spécialités et poursuites varient selon les universités.", link: "formations/universite.html#deust", label: "Voir la fiche DEUST" },
      sante: { title: "Licence portail santé (LPS)", family: "Université · nouvelle voie pour la rentrée 2027", text: "À partir de la rentrée 2027, la LPS remplace PASS/LAS pour commencer les études de médecine, maïeutique, odontologie et pharmacie. Elle associe des enseignements de santé et une autre discipline universitaire. Pour une candidature Parcoursup 2027, un vœu LPS peut comporter des sous-vœux correspondant aux disciplines proposées.", link: "formations/universite.html#sante", label: "Comprendre la voie santé 2027" },
      lpe: { title: "Licence professorat des écoles (LPE)", family: "Université · 3 ans à partir de la rentrée 2026", text: "Une licence qui prépare au professorat des écoles tout en donnant un diplôme de niveau bac + 3. La suite comprend un concours et une formation complémentaire selon les règles applicables à la cohorte.", link: "formations/universite.html#enseignement", label: "Voir les parcours vers l’enseignement" },
      cupge: { title: "CUPGE et licences renforcées", family: "Université · souvent intégrés à une licence", text: "Ces cursus associent une licence à des enseignements ou un accompagnement renforcés, parfois pour préparer des concours ou une poursuite en école. Le nom, le rythme et les équivalences dépendent de l’université.", link: "formations/universite.html#renforce", label: "Explorer les parcours renforcés" },
      bts: { title: "BTS et BTSA", family: "Lycée ou CFA · généralement 2 ans", text: "Le brevet de technicien supérieur et sa déclinaison agricole forment à un domaine professionnel précis. Les cours sont organisés et comprennent souvent des stages. Une poursuite d’études peut être envisagée selon le dossier et le cursus.", link: "formations/cursus-courts.html#bts", label: "Découvrir BTS et BTSA" },
      but: { title: "BUT", family: "IUT · généralement 3 ans", text: "Le bachelor universitaire de technologie est un diplôme national préparé dans un institut universitaire de technologie. Il associe enseignements, projets et mises en situation professionnelle, et confère le grade de licence.", link: "formations/cursus-courts.html#but", label: "Découvrir le BUT" },
      dnmade: { title: "DN MADE", family: "Lycée ou école · 3 ans", text: "Le diplôme national des métiers d’art et du design associe création, culture, techniques et projets. Les mentions couvrent différents domaines du design et des métiers d’art.", link: "formations/cursus-courts.html#dnmade", label: "Voir la fiche DN MADE" },
      dcg: { title: "DCG", family: "Lycée ou école · 3 ans", text: "Le diplôme de comptabilité et de gestion est un diplôme national qui prépare aux métiers et poursuites d’études en comptabilité, gestion et finance. Il demande régularité et intérêt pour les matières de gestion.", link: "formations/cursus-courts.html#dcg", label: "Voir la fiche DCG" },
      lp: { title: "Licence professionnelle", family: "Université · 1 à 3 ans selon le niveau d’entrée", text: "Elle prépare à une spécialisation professionnelle. Elle peut se suivre en trois ans après le bac, en deux ans après un bac + 1 ou en un an après un bac + 2 ; l’accès dépend du diplôme et des admissions de la formation.", link: "formations/cursus-courts.html#licence-pro", label: "Comprendre la licence professionnelle" },
      cpge: { title: "CPGE", family: "Lycée · généralement 2 ans", text: "La classe préparatoire aux grandes écoles apporte un rythme soutenu et prépare principalement aux concours d’écoles. Certaines équivalences universitaires peuvent exister selon les résultats et conventions.", link: "formations/prepas.html#cpge", label: "Découvrir les CPGE" },
      cpes: { title: "CPES", family: "Parcours pluridisciplinaire · organisation variable", text: "Le sigle CPES peut désigner un cycle pluridisciplinaire d’études supérieures. Il existe aussi des classes préparatoires aux études supérieures qui portent le même sigle : regarde toujours l’intitulé complet.", link: "formations/prepas.html#cpes", label: "Distinguer les CPES" },
      pareo: { title: "PaRéO", family: "Université · généralement 1 an", text: "Un parcours pour découvrir plusieurs domaines, développer des méthodes et préciser son projet avant de poursuivre. PaRéO est un diplôme d’université, pas un diplôme national : le contenu varie d’un établissement à l’autre.", link: "formations/prepas.html#pareo", label: "Découvrir PaRéO" },
      ingenieur: { title: "Écoles d’ingénieurs", family: "Souvent 5 ans après le bac, ou 3 ans après une prépa", text: "Certaines écoles recrutent après le bac avec un cycle préparatoire intégré ; d’autres recrutent après une CPGE ou un autre cursus supérieur. Vérifie l’habilitation du diplôme d’ingénieur et les modalités d’admission.", link: "formations/ecoles-ingenierie-commerce.html#ingenieur", label: "Comprendre les études d’ingénieur" },
      commerce: { title: "Commerce et management", family: "Durée et diplôme selon le cursus", text: "Les formations vont de cursus universitaires et BUT à des écoles post-bac ou après prépa. Le mot « bachelor » ne suffit pas à connaître le statut : vérifie le diplôme, la reconnaissance, le visa ou le grade.", link: "formations/ecoles-ingenierie-commerce.html#commerce", label: "Comparer les types de diplômes" },
      "sante-social": { title: "Santé, paramédical et travail social", family: "Durées variables selon le métier", text: "Chaque métier a son diplôme, ses stages et parfois des règles d’exercice. Les études peuvent se faire en institut, à l’université ou dans des écoles spécialisées.", link: "formations/ecoles-sante-social.html#paramedical", label: "Explorer santé et social" },
      arts: { title: "Art, design et architecture", family: "Parcours variés · souvent 3 à 5 ans", text: "Les cursus peuvent mener à des diplômes nationaux ou d’établissement. En art, le DNA dure 3 ans ; en architecture, le premier cycle mène au DEEA en 3 ans. Les admissions, portfolios et statuts varient.", link: "formations/ecoles-arts-architecture.html#art", label: "Explorer art et architecture" },
      iep: { title: "Instituts d’études politiques (IEP)", family: "Cursus pluridisciplinaires · durée variable", text: "Les IEP proposent des formations en sciences humaines et sociales, droit, économie ou relations internationales. Les admissions peuvent se faire par concours ou dossier selon l’établissement.", link: "formations/ecoles-autres-domaines.html#iep", label: "Découvrir les IEP" },
      "autres-ecoles": { title: "Vétérinaire, sport et autres écoles", family: "Durée et accès selon la spécialité", text: "Ces domaines regroupent des parcours très différents, avec leurs propres diplômes, tests ou concours. Une fiche dédiée aide à repérer les voies principales et leurs conditions.", link: "formations/ecoles-autres-domaines.html#veterinaire", label: "Explorer les autres écoles" }
    };
    const showNode = (key, button) => {
      const item = nodes[key];
      if (!item) return;
      for (const node of map.querySelectorAll("[data-node]")) {
        node.classList.toggle("selected", node === button);
        node.setAttribute("aria-pressed", String(node === button));
      }
      mapDetail.replaceChildren();
      const label = document.createElement("span"); label.className = "eyebrow"; label.textContent = item.family;
      const title = document.createElement("h3"); title.textContent = item.title;
      const text = document.createElement("p"); text.textContent = item.text;
      const link = document.createElement("a"); link.className = "button secondary"; link.href = item.link; link.textContent = `${item.label} →`;
      mapDetail.append(label, title, text, link);
    };
    for (const button of map.querySelectorAll("[data-node]")) {
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => showNode(button.dataset.node, button));
    }
    const firstNode = map.querySelector("[data-node]");
    if (firstNode) showNode(firstNode.dataset.node, firstNode);
  }

  const specialtyResults = document.querySelector("[data-specialty-results]");
  if (specialtyResults) {
    const premiere = document.querySelector('[data-specialty-stage="premiere"]');
    const terminale = document.querySelector('[data-specialty-stage="terminale"]');
    const summary = document.querySelector("[data-specialty-summary]");
    const intro = document.querySelector("[data-specialty-intro]");
    const resetButton = document.querySelector("[data-specialty-reset]");
    const allSpecialties = {
      arts: "Arts", "bio-eco": "Biologie-écologie", hggsp: "HGGSP", hlp: "HLP", llcer: "LLCER", maths: "Mathématiques", nsi: "NSI", pc: "Physique-chimie", svt: "SVT", ses: "SES", si: "Sciences de l’ingénieur", eps: "EPPCS", llca: "LLCA"
    };
    const pathways = [
      { title: "Sciences, mathématiques et recherche", tags: ["maths", "pc", "svt"], detail: "Licences scientifiques, formations d’ingénierie et cursus de recherche : observe les matières dominantes et le niveau de mathématiques attendu.", links: [["Licence et parcours renforcés", "formations/universite.html#licence"], ["Cursus d’ingénierie", "formations/ecoles-ingenierie-commerce.html#ingenieur"]] },
      { title: "Santé, biologie et paramédical", tags: ["svt", "pc", "maths", "bio-eco"], detail: "Études de santé, licences scientifiques et formations paramédicales sont des voies distinctes. Les modalités d’accès et les contenus varient selon le métier et l’année.", links: [["Accès aux études de santé", "formations/universite.html#sante"], ["Formations paramédicales", "formations/ecoles-sante-social.html#paramedical"]] },
      { title: "Numérique et informatique", tags: ["nsi", "maths", "si", "pc"], detail: "L’informatique se découvre à l’université, en BUT, en BTS ou en école. Regarde les langages, projets, maths et pratiques techniques enseignés.", links: [["BUT et BTS", "formations/cursus-courts.html#but"], ["Université", "formations/universite.html#licence"], ["Écoles d’ingénieurs", "formations/ecoles-ingenierie-commerce.html#ingenieur"]] },
      { title: "Ingénierie et sciences appliquées", tags: ["maths", "pc", "si", "nsi"], detail: "Les cursus associent à des degrés divers mathématiques, sciences, conception et projets. Les écoles n’ont pas toutes les mêmes voies d’entrée.", links: [["Études d’ingénieur", "formations/ecoles-ingenierie-commerce.html#ingenieur"], ["BUT et BTS", "formations/cursus-courts.html#but"], ["Prépas", "formations/prepas.html#cpge"]] },
      { title: "Économie, gestion et commerce", tags: ["ses", "maths", "hggsp", "llcer"], detail: "Économie et gestion existent en licence, BUT, BTS, DCG ou école. Les programmes et la place des maths sont différents : lis les cours et attendus de chaque fiche.", links: [["DCG et cursus courts", "formations/cursus-courts.html#dcg"], ["Écoles de commerce", "formations/ecoles-ingenierie-commerce.html#commerce"], ["Université", "formations/universite.html#licence"]] },
      { title: "Droit, politique et relations internationales", tags: ["hggsp", "ses", "hlp", "llcer", "llca"], detail: "Le droit, la science politique et les relations internationales se découvrent en licence, en IEP ou dans d’autres cursus. La lecture, l’argumentation et l’expression sont importantes dans de nombreuses formations.", links: [["Licences universitaires", "formations/universite.html#licence"], ["Instituts d’études politiques", "formations/ecoles-autres-domaines.html#iep"]] },
      { title: "Lettres, langues et sciences humaines", tags: ["hlp", "llcer", "llca", "hggsp", "ses"], detail: "Les universités proposent de nombreuses disciplines : lettres, langues, histoire, géographie, philosophie, sociologie et autres sciences humaines. Les parcours changent selon les établissements.", links: [["Licences à l’université", "formations/universite.html#licence"], ["Écoles et autres domaines", "formations/ecoles.html"]] },
      { title: "Arts, design, création et architecture", tags: ["arts", "hlp", "si", "maths", "llcer"], detail: "Création et conception s’étudient en DN MADE, en école d’art ou en architecture. Certains dossiers demandent un portfolio, un entretien ou des travaux personnels.", links: [["DN MADE", "formations/cursus-courts.html#dnmade"], ["Écoles d’art et architecture", "formations/ecoles-arts-architecture.html#art"]] },
      { title: "Environnement, vivant et agronomie", tags: ["svt", "bio-eco", "pc", "maths", "ses", "hggsp"], detail: "Le vivant, l’environnement et l’agriculture se rencontrent dans des formations scientifiques, universitaires et agricoles, avec des approches parfois très différentes.", links: [["Université et sciences", "formations/universite.html#licence"], ["Cursus agricoles", "formations/cursus-courts.html#agro"]] },
      { title: "Sport et activité physique", tags: ["eps", "svt", "maths", "ses"], detail: "Les études liées au sport peuvent porter sur l’entraînement, la santé, l’enseignement, la gestion ou la performance. Vérifie le contenu concret et les éventuelles aptitudes demandées.", links: [["Formations du sport", "formations/ecoles-autres-domaines.html#sport"], ["Université", "formations/universite.html#licence"]] },
      { title: "Enseignement et transmission", tags: ["hlp", "maths", "svt", "hggsp", "llcer", "llca", "pc", "ses", "arts"], detail: "La matière que tu aimerais transmettre peut guider tes recherches. Les parcours de formation et les concours évoluent : vérifie les règles de la rentrée visée.", links: [["Licence professorat des écoles", "formations/universite.html#enseignement"], ["Repères sur les cursus", "organiser.html#reconnaissance"]] },
      { title: "Santé sociale, accompagnement et éducation", tags: ["svt", "ses", "hlp", "hggsp", "llcer", "bio-eco"], detail: "Le soin, le social et l’accompagnement éducatif correspondent à des métiers et diplômes distincts. Les stages et les contacts avec les publics ont souvent une place importante.", links: [["Paramédical et travail social", "formations/ecoles-sante-social.html#social"], ["Université", "formations/universite.html#sante"]] },
      { title: "Tourisme, communication et médias", tags: ["llcer", "ses", "hggsp", "arts", "hlp", "nsi"], detail: "Ces domaines croisent plusieurs disciplines et se trouvent dans des BTS, BUT, licences et écoles. Vérifie le contenu professionnel, les stages et le statut du diplôme.", links: [["BTS et BUT", "formations/cursus-courts.html#bts"], ["Écoles des médias", "formations/ecoles-arts-architecture.html#medias"]] }
    ];
    const checkedValues = (container) => [...container.querySelectorAll('input[type="checkbox"]:checked')].map((input) => input.value);
    const enforceLimit = (container, max) => {
      const inputs = [...container.querySelectorAll('input[type="checkbox"]')];
      const selected = inputs.filter((input) => input.checked);
      for (const input of inputs) {
        input.disabled = !input.checked && selected.length >= max;
        input.closest("label").classList.toggle("unavailable", input.disabled);
      }
    };
    const syncStages = () => {
      const first = checkedValues(premiere);
      const secondInputs = [...terminale.querySelectorAll('input[type="checkbox"]')];
      for (const input of secondInputs) {
        const allowed = first.length === 0 || first.includes(input.value);
        if (!allowed) input.checked = false;
        input.disabled = !allowed || (!input.checked && checkedValues(terminale).length >= 2);
        input.closest("label").hidden = first.length > 0 && !allowed;
        input.closest("label").classList.toggle("unavailable", input.disabled);
      }
      enforceLimit(premiere, 3);
      const chosenFirst = checkedValues(premiere);
      const chosenSecond = checkedValues(terminale);
      const labelList = [...chosenFirst, ...chosenSecond].map((value) => allSpecialties[value]);
      summary.textContent = labelList.length ? `${labelList.length} spécialité${labelList.length > 1 ? "s" : ""} sélectionnée${labelList.length > 1 ? "s" : ""} : ${labelList.join(", ")}.` : "Aucune spécialité sélectionnée pour le moment.";
      renderResults([...new Set([...chosenFirst, ...chosenSecond])]);
    };
    const renderResults = (selected) => {
      const ranked = pathways.map((path) => ({ ...path, matches: path.tags.filter((tag) => selected.includes(tag)) }));
      ranked.sort((a, b) => b.matches.length - a.matches.length);
      specialtyResults.replaceChildren();
      for (const path of ranked) {
        const card = document.createElement("article"); card.className = "specialty-result-card";
        const kicker = document.createElement("span"); kicker.className = "feature-kicker";
        kicker.textContent = selected.length ? (path.matches.length ? `${path.matches.length} spécialité${path.matches.length > 1 ? "s" : ""} en lien` : "Autre piste à explorer") : "Domaine après le bac";
        const title = document.createElement("h3"); title.textContent = path.title;
        const detail = document.createElement("p"); detail.textContent = path.detail;
        const chips = document.createElement("div"); chips.className = "match-chips";
        const relevant = selected.length ? path.matches : path.tags.slice(0, 3);
        for (const tag of relevant) { const chip = document.createElement("span"); chip.textContent = allSpecialties[tag]; chips.append(chip); }
        if (selected.length && path.matches.length === 0) { const chip = document.createElement("span"); chip.textContent = "À découvrir aussi"; chips.append(chip); }
        const links = document.createElement("div"); links.className = "result-links";
        for (const [label, href] of path.links) { const link = document.createElement("a"); link.href = href; link.textContent = `${label} →`; links.append(link); }
        card.append(kicker, title, detail, chips, links); specialtyResults.append(card);
      }
      intro.textContent = selected.length ? "Les premières pistes sont classées selon les spécialités que tu as choisies. Les autres domaines restent visibles : une spécialité ne résume pas tes possibilités." : "Choisis une ou plusieurs spécialités pour faire apparaître des pistes. Tu peux aussi parcourir toute la carte sans sélectionner de spécialité.";
    };
    for (const input of premiere.querySelectorAll('input[type="checkbox"]')) input.addEventListener("change", syncStages);
    for (const input of terminale.querySelectorAll('input[type="checkbox"]')) input.addEventListener("change", syncStages);
    if (resetButton) resetButton.addEventListener("click", () => { for (const input of document.querySelectorAll('.specialty-options input[type="checkbox"]')) input.checked = false; syncStages(); premiere.querySelector("input").focus(); });
    syncStages();
  }
})();
