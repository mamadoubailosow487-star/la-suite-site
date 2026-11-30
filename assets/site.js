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

  const revealTargets = [...document.querySelectorAll(".section-head, .card-grid > *, .feature-grid > *, .route-map > *, .bridge-list > *, .source-box, .comparison-section")];
  if (revealTargets.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach((target, index) => {
      target.classList.add("reveal-on-scroll");
      target.style.setProperty("--reveal-delay", (Math.min(index % 5, 4) * 55) + "ms");
      revealObserver.observe(target);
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

  const network = document.querySelector("[data-study-network]");
  const networkLines = network && network.querySelector("[data-network-lines]");
  const networkDialog = document.querySelector("[data-network-dialog]");
  if (network && networkLines && networkDialog) {
    const nodeInfo = {
      bac: { title: "Bac général", family: "Point de départ", text: "Plusieurs familles de formations sont accessibles après le bac général. Les attendus, modalités d’accès et diplômes dépendent de chaque cursus.", link: "formations/index.html", label: "Comparer les grandes voies", route: "all" },
      licence: { title: "Licence", family: "Université · généralement 3 ans", text: "La licence approfondit une discipline et associe cours, travaux dirigés et travail personnel. Elle peut permettre de candidater en master ou dans d’autres cursus selon les critères et les places disponibles.", link: "formations/universite.html#licence", label: "Comprendre la licence", route: "university" },
      master: { title: "Master", family: "Université · généralement 2 ans après la licence", text: "Le master permet une spécialisation après la licence. L’entrée dans une mention dépend d’une candidature et des critères publiés par la formation.", link: "formations/universite.html#master-doctorat", label: "Voir master et doctorat", route: "university" },
      doctorat: { title: "Doctorat", family: "Après un master · durée variable", text: "Le doctorat est une formation par la recherche. Sa durée et son organisation dépendent du domaine, du projet et de l’école doctorale.", link: "formations/universite.html#master-doctorat", label: "Voir master et doctorat", route: "university" },
      sante: { title: "Études de santé", family: "Université · accès selon la rentrée", text: "Les voies d’accès aux études de santé évoluent selon les cohortes et les règles de la rentrée. Consulte les informations officielles à jour.", link: "formations/universite.html#sante", label: "Comprendre les études de santé", route: "university" },
      bts: { title: "BTS et BTSA", family: "Lycée ou CFA · généralement 2 ans", text: "Ces diplômes nationaux préparent à un domaine professionnel précis, avec un cadre souvent soutenu et des stages. La poursuite dépend du cursus, du dossier et des conditions d’admission.", link: "formations/cursus-courts.html#bts", label: "Découvrir BTS et BTSA", route: "professional" },
      "licence-pro": { title: "Licence professionnelle", family: "Durée liée au niveau d’entrée", text: "Elle prépare à une spécialisation professionnelle. Sa durée varie selon le niveau d’entrée et le parcours défini avec la formation. L’admission n’est pas automatique après un bac + 2.", link: "formations/cursus-courts.html#licence-pro", label: "Comprendre la licence professionnelle", route: "professional" },
      but: { title: "BUT", family: "IUT · généralement 3 ans", text: "Le bachelor universitaire de technologie est un diplôme national préparé en IUT. Il associe cours, projets et mises en situation professionnelle, et confère le grade de licence.", link: "formations/cursus-courts.html#but", label: "Découvrir le BUT", route: "professional" },
      poursuite: { title: "Poursuivre après un BUT", family: "Candidature après un diplôme de niveau bac + 3", text: "Une candidature en master ou en école peut être envisagée. Le grade de licence n’entraîne pas une admission automatique : chaque formation examine les dossiers selon ses critères.", link: "formations/cursus-courts.html#but", label: "Comprendre le BUT", route: "professional" },
      cpge: { title: "CPGE", family: "Lycée · généralement 2 ans", text: "La classe préparatoire apporte une formation pluridisciplinaire et prépare à des concours. Des poursuites à l’université peuvent exister selon les crédits validés et les conventions.", link: "formations/prepas.html#cpge", label: "Découvrir les CPGE", route: "preparatory" },
      concours: { title: "Concours", family: "Après la préparation · selon la filière", text: "Les concours donnent accès à certaines écoles selon leurs épreuves, leur classement et leur nombre de places. Les règles varient selon les concours.", link: "formations/prepas.html#cpge", label: "Voir les classes préparatoires", route: "preparatory" },
      "grande-ecole": { title: "Grandes écoles", family: "Après concours ou admission · durée variable", text: "Les écoles d’ingénieurs, de commerce et d’autres grandes écoles recrutent à différents niveaux. Vérifie la voie d’accès, le diplôme délivré et sa reconnaissance.", link: "formations/ecoles.html", label: "Voir les écoles spécialisées", route: "preparatory" },
      "ecoles-specialisees": { title: "Écoles spécialisées", family: "Accès, diplômes et durées variables", text: "Certaines écoles recrutent après le bac, d’autres après un premier cursus. Le statut de l’établissement et la nature du diplôme varient : vérifie-les pour chaque formation.", link: "formations/ecoles.html", label: "Voir le panorama des écoles", route: "schools" },
      domaines: { title: "Des écoles par domaine", family: "Ingénierie, commerce, santé, art et autres secteurs", text: "Un domaine peut réunir plusieurs types d’écoles et de diplômes. Compare les programmes, la voie d’accès et la reconnaissance du diplôme.", link: "formations/ecoles.html", label: "Explorer les domaines", route: "schools" }
    };
    const edges = [["bac","licence"],["bac","sante"],["bac","bts"],["bac","but"],["bac","cpge"],["bac","ecoles-specialisees"],["licence","master"],["master","doctorat"],["bts","licence-pro"],["but","poursuite"],["cpge","concours"],["concours","grande-ecole"],["ecoles-specialisees","domaines"],["cpge","licence","bridge"]];
    const nodeButtons = [...network.querySelectorAll("[data-network-node]")];
    const nodeByKey = new Map(nodeButtons.map((node) => [node.dataset.node,node]));
    const filterButtons = [...document.querySelectorAll("[data-network-filter]")];
    const svgNs = "http://www.w3.org/2000/svg";
    let drawnEdges = []; let activeFilter = "all"; let selectedNode = null;
    const allowed = (key) => { const route = nodeByKey.get(key)?.dataset.route; return activeFilter === "all" || route === activeFilter || route === "all"; };
    const applyState = () => {
      nodeButtons.forEach((node) => { const visible = allowed(node.dataset.node); node.classList.toggle("is-dimmed",!visible); node.classList.toggle("is-connected",visible && activeFilter !== "all"); });
      drawnEdges.forEach((edge) => {
        const fromRoute = nodeByKey.get(edge.dataset.from)?.dataset.route;
        const toRoute = nodeByKey.get(edge.dataset.to)?.dataset.route;
        const onFilter = (allowed(edge.dataset.from) && allowed(edge.dataset.to)) ||
          (edge.dataset.kind === "bridge" && (fromRoute === activeFilter || toRoute === activeFilter));
        edge.classList.toggle("is-dimmed",!onFilter);
        edge.classList.toggle("is-active",onFilter && (activeFilter !== "all" || edge.dataset.from === selectedNode || edge.dataset.to === selectedNode));
      });
    };
    const setFilter = (filter) => { activeFilter = filter; filterButtons.forEach((button) => button.setAttribute("aria-pressed",String(button.dataset.networkFilter === filter))); applyState(); };
    const drawEdges = () => {
      const board = network.getBoundingClientRect(); if (!board.width || !board.height) return;
      networkLines.setAttribute("viewBox","0 0 " + board.width + " " + board.height); networkLines.replaceChildren(); drawnEdges = [];
      const rects = new Map([...nodeByKey].map(([key,node]) => [key,node.getBoundingClientRect()]));
      const center = (rect) => ({x:rect.left-board.left+rect.width/2,y:rect.top-board.top+rect.height/2});
      const boundary = (point,rect,ux,uy,inset) => { const rx=Math.max(2,rect.width/2-inset), ry=Math.max(2,rect.height/2-inset); const scale=Math.min(rx/Math.max(Math.abs(ux),.001),ry/Math.max(Math.abs(uy),.001)); return {x:point.x+ux*scale,y:point.y+uy*scale}; };
      edges.forEach((edge,index) => {
        const a=rects.get(edge[0]), b=rects.get(edge[1]); if (!a || !b) return;
        const ca=center(a), cb=center(b), dx=cb.x-ca.x, dy=cb.y-ca.y, length=Math.max(1,Math.hypot(dx,dy)), ux=dx/length, uy=dy/length;
        const p1=boundary(ca,a,ux,uy,0), p2=boundary(cb,b,-ux,-uy,8), curve=Math.min(110,length*.34);
        const path=document.createElementNS(svgNs,"path");
        path.setAttribute("d","M "+p1.x+" "+p1.y+" C "+(p1.x+ux*curve)+" "+(p1.y+uy*curve)+", "+(p2.x-ux*curve)+" "+(p2.y-uy*curve)+", "+p2.x+" "+p2.y);
        path.setAttribute("class","network-edge"); path.dataset.from=edge[0]; path.dataset.to=edge[1];
        if (edge[2]) path.dataset.kind=edge[2];
        path.style.animationDelay=(index*45)+"ms"; networkLines.append(path); drawnEdges.push(path);
      });
      applyState();
    };
    const fillDialog = (key) => {
      const item=nodeInfo[key]; if (!item) return;
      networkDialog.querySelector("[data-network-family]").textContent=item.family;
      networkDialog.querySelector("[data-network-title]").textContent=item.title;
      networkDialog.querySelector("[data-network-text]").textContent=item.text;
      const link=networkDialog.querySelector("[data-network-link]"); link.href=item.link; link.textContent=item.label+" →";
    };
    nodeButtons.forEach((button,index) => {
      button.setAttribute("aria-controls","network-dialog"); button.style.animationDelay=(Math.min(index*28,168))+"ms"; button.classList.add("is-in-view");
      button.addEventListener("click",() => {
        const key=button.dataset.node, item=nodeInfo[key]; if (!item) return;
        selectedNode=key; nodeButtons.forEach((node) => { const selected=node===button; node.classList.toggle("is-selected",selected); node.setAttribute("aria-pressed",String(selected)); });
        setFilter(item.route==="all" ? "all" : item.route); fillDialog(key);
        if (typeof networkDialog.showModal==="function") networkDialog.showModal(); else networkDialog.setAttribute("open","");
      });
    });
    const closeDialog = () => { if (typeof networkDialog.close==="function" && networkDialog.open) networkDialog.close(); else networkDialog.removeAttribute("open"); };
    networkDialog.querySelector("[data-network-close]").addEventListener("click",closeDialog);
    networkDialog.addEventListener("click",(event) => { if (event.target===networkDialog) closeDialog(); });
    const reset=document.querySelector("[data-network-reset]");
    if (reset) reset.addEventListener("click",() => { selectedNode=null; nodeButtons.forEach((node) => { node.classList.remove("is-selected"); node.setAttribute("aria-pressed","false"); }); setFilter("all"); closeDialog(); });
    filterButtons.forEach((button) => button.addEventListener("click",() => { selectedNode=null; nodeButtons.forEach((node) => { node.classList.remove("is-selected"); node.setAttribute("aria-pressed","false"); }); setFilter(button.dataset.networkFilter); }));
    if ("ResizeObserver" in window) new ResizeObserver(drawEdges).observe(network); else window.addEventListener("resize",drawEdges,{passive:true});
    requestAnimationFrame(drawEdges);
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
      intro.textContent = selected.length ? "Les premières pistes sont classées selon les spécialités que tu as choisies. Les autres domaines restent visibles : une spécialité ne résume pas tes possibilités." : "Choisis une ou plusieurs spécialités pour faire apparaître des pistes. Tu peux aussi explorer tous les domaines sans sélectionner de spécialité.";
    };
    for (const input of premiere.querySelectorAll('input[type="checkbox"]')) input.addEventListener("change", syncStages);
    for (const input of terminale.querySelectorAll('input[type="checkbox"]')) input.addEventListener("change", syncStages);
    if (resetButton) resetButton.addEventListener("click", () => { for (const input of document.querySelectorAll('.specialty-options input[type="checkbox"]')) input.checked = false; syncStages(); premiere.querySelector("input").focus(); });
    syncStages();
  }
})();
