import { useEffect, useState } from "react";

export default function PortfolioSite() {
  const [active, setActive] = useState("A PROPOS DE MOI");
  const [openCompetence, setOpenCompetence] = useState("Python");
  const [openSoftSkill, setOpenSoftSkill] = useState("Esprit d’équipe");
  const [selectedProjectCategory, setSelectedProjectCategory] = useState<keyof typeof projectDetails | null>(null);
  const [selectedProjectImage, setSelectedProjectImage] = useState<string | null>(null);

  const competences = [
    {
      title: "Python",
      text: "J’utilise Python et la bibliothèque pandas pour nettoyer, manipuler et explorer des ensembles de données. Cela me permet de préparer les données avant analyse par exemple en filtrant des valeurs, en regroupant des informations ou en réalisant des jointures entre différentes sources de données. De plus, j’utilise d’autres bibliothèques telles que numpy pour réaliser des calculs statistiques et pyplot pour la mise en place des résultats.",
    },
    {
      title: "Excel",
      text: "Je maîtrise les principaux outils d’analyse sur Excel comme les tableaux croisés dynamiques, Power Query ou encore les formules avancées. Ces outils me permettent de nettoyer, structurer et synthétiser des données avant leur analyse. Par exemple, j’ai réalisé un projet consistant à nettoyer une base de données sur les formations suivies par tous les étudiants du campus, à créer des filtres et des jointures spécifiques puis à concevoir un tableau de bord interactif permettant de visualiser et d’explorer les informations plus facilement.",
    },
    {
      title: "Enquête statistique et analyse de données",
      text: "Je suis capable de concevoir et d’analyser une enquête statistique depuis la construction d’un questionnaire jusqu’à l’interprétation des résultats. Cela inclut la collecte et le nettoyage des données, l’analyse statistique descriptive mais aussi des estimations de proportions et d’intervalles de confiance. Ces analyses permettent d’identifier des tendances, d’interpréter les résultats et de formuler des conclusions à partir des données recueillies. Je sais estimer des informations sur un échantillon pour connaître toute une population.",
    },
    {
      title: "Statistiques",
      text: "Je mobilise des méthodes statistiques descriptives, prévisionnelles et inférentielles pour comprendre et interpréter une base donnée. J’utilise par exemple des indicateurs comme la moyenne, la variance ou les tests statistiques comme Fisher ou Student afin d’identifier des tendances et tirer des conclusions fiables en retirant les biais.",
    },
    {
      title: "Tableau (Data Visualization)",
      text: "J’utilise Tableau pour créer des visualisations interactives afin d’explorer et de présenter les données. Je réalise des champs calculés pour produire de nouveaux indicateurs et j’utilise des expressions LOD pour analyser les données à différents niveaux de détail. J’intègre également des paramètres afin de rendre les tableaux de bord plus interactifs et permettre d’explorer les données selon différents critères.",
    },
    {
      title: "SQL",
      text: "Je maîtrise les bases de la gestion de bases de données relationnelles avec SQL. Je sais concevoir un modèle entité-association puis le transformer en schéma relationnel. Je suis ensuite capable de créer et peupler des tables, puis d’interroger la base de données à l’aide de requêtes SQL afin d’extraire, organiser et analyser les informations nécessaires.",
    },
  ];

  const softSkills = [
    {
      title: "Esprit d’équipe",
      text: "J’apprécie travailler en équipe et échanger avec les autres pour avancer sur un projet. J’aime notamment comprendre la vision des autres et la manière dont chacun interprète un problème car cela permet d’avoir des points de vue différents et d’enrichir l’analyse. Lors des projets réalisés en groupe pendant ma formation, nous partageons nos idées et nos méthodes afin d’aboutir à des résultats plus complets et cohérents.",
    },
    {
      title: "Curiosité",
      text: "Je suis naturellement curieux et j’aime découvrir de nouveaux outils ou méthodes pour améliorer mes analyses. En dehors des cours, je m’intéresse au trading et j’explore des données financières afin de mieux comprendre le fonctionnement des marchés et les tendances économiques.",
    },
    {
      title: "Esprit analytique",
      text: "Face à un problème, j’aime prendre du recul et le décomposer en plusieurs étapes afin de mieux comprendre les relations entre les données. Cette approche me permet d’identifier les variables importantes et d’appliquer les méthodes statistiques les plus adaptées pour tirer des conclusions pertinentes.",
    },
    {
      title: "Rigueur",
      text: "Je veille toujours à organiser les données de manière structurée et à vérifier mes résultats à chaque étape pour éviter les erreurs. Lors de mes projets d’analyse de données, je prends par exemple le temps de contrôler mes traitements et mes calculs afin de garantir la fiabilité des résultats.",
    },
  ];

  const leftCompetences = competences.filter((_, index) => index % 2 === 0);
  const rightCompetences = competences.filter((_, index) => index % 2 !== 0);

  const menuItems = [
    "A PROPOS DE MOI",
    "FORMATION",
    "COMPETENCES",
    "PROJETS",
    "OBJECTIFS",
  ];

  const projectCategories = [
    { key: "traiter", label: "TRAITER" },
    { key: "analyser", label: "ANALYSER" },
    { key: "valoriser", label: "VALORISER" },
    { key: "modeliser", label: "MODELISER" },
  ];

  const projectDetails = {
    traiter: {
      title: "Traiter:",
      projects: [
        "SAÉ 101 - Reporting à partir d’une base de données relationnelle",
        "SAÉ 201 - Conception et implémentation d'une base de données",
        "SAÉ 204 - Dataviz",
        "SAÉ 206 - Analyse de données, reporting et datavisualisation",
        "SAÉ 302 - Intégration de données dans un datawarehouse",
        "SAÉ 304 - Conformité réglementaire pour analyser des données",
        "SAÉ 402 - Reporting d'une analyse multivariée",
      ],
    },
    analyser: {
      title: "Analyser:",
      projects: [
        "SAÉ 103 - Préparation et synthèse d'un tableau de donnée en vue d'une analyse exploratoire",
        "SAÉ 107 - Mise en oeuvre d'une enquête",
        "SAÉ 202 - Estimation par sondage simple",
        "SAÉ 203 - Régression sur données réelles",
        "SAÉ 204 - Dataviz",
        "SAÉ 206 - Analyse de données, reporting et datavisualisation",
        "SAÉ 303 - Description et prévision de données temporelles",
        "SAÉ 304 - Conformité réglementaire pour analyser des données",
        "SAÉ 401 - Expliquer ou prédire une variable quantitative à partir de plusieurs facteurs",
        "SAÉ 402 - Reporting d'une analyse multivariée",
      ],
    },
    valoriser: {
      title: "Valoriser:",
      projects: [
        "SAÉ 104 - Apprendre en situation la production de données en entreprise ",
        "SAÉ 105 - Présentation en anglais d'un territoire économique et culturel ",
        "SAÉ 106 - Mise en oeuvre d'une enquête",
        "SAÉ 204 - Dataviz",
        "SAÉ 205 - Construction et présentation d'indicateurs de performance ",
        "SAÉ 302 - Intégration de données dans un datawarehouse",
        "SAÉ 304 - Conformité réglementaire pour analyser des données",
        "SAÉ 401 - Expliquer ou prédire une variable quantitative à partir de plusieurs facteurs",
        "SAÉ 402 - Reporting d'une analyse multivariée",
        "SAÉ 403 - Outils de traitement de la donnée",
      ],
    },
    modeliser: {
      title: "Modeliser:",
      projects: [
        "SAÉ 301 - Recueil et analyse de données par échantillonnage ou plan d'expérience",
        "SAÉ 401 - Expliquer ou prédire une variable quantitative à partir de plusieurs facteurs",
        "SAÉ 403 - Outils de traitement de la donnée",
      ],
    },
  };

  useEffect(() => {
    const sectionToMenu = {
      "a-propos-de-moi": "A PROPOS DE MOI",
      formation: "FORMATION",
      competences: "COMPETENCES",
      projets: "PROJETS",
      objectifs: "OBJECTIFS",
    };

    const sections = document.querySelectorAll(".portfolio-section");

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          const currentId = visibleSections[0].target.id;
          setActive(sectionToMenu[currentId as keyof typeof sectionToMenu]);
        }
      },
      {
        threshold: [0.2, 0.35, 0.5, 0.65],
        rootMargin: "-18% 0px -45% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, Helvetica, sans-serif;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background: #efece6;
        }

        .portfolio-page {
          min-height: 100vh;
          background-color: #efece6;
          color: #111;
        }

        .portfolio-header {
          background-color: #a50009;
          padding: 26px 22px;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .portfolio-nav {
          max-width: 1300px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 24px;
        }

        .portfolio-links {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          align-items: center;
        }

        .portfolio-links a {
          text-decoration: none;
          background-color: #a88360;
          color: white;
          padding: 14px 24px;
          border-radius: 999px;
          font-size: 17px;
          font-weight: 700;
          display: inline-block;
          position: relative;
          transition: transform 0.2s ease;
        }

        .portfolio-links a::after {
          content: "";
          position: absolute;
          left: 20%;
          bottom: 8px;
          width: 60%;
          height: 3px;
          background: white;
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .portfolio-links a:hover {
          transform: scale(1.04);
        }

        .portfolio-links a:hover::after,
        .portfolio-links a.active::after {
          transform: scaleX(1);
        }

        .portfolio-logo {
          color: white;
          font-size: 74px;
          font-weight: 800;
          text-shadow: 0 0 18px rgba(255, 255, 255, 0.95);
          line-height: 1;
        }

        .portfolio-container {
          max-width: 1300px;
          margin: 0 auto;
          padding: 48px 22px 70px;
        }

        .portfolio-section {
          scroll-margin-top: 140px;
        }

        .portfolio-hero {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: start;
          gap: 56px;
        }

        .portfolio-text {
          max-width: 760px;
        }

        .portfolio-name {
          font-size: 82px;
          color: #ff3333;
          font-weight: 900;
          text-transform: uppercase;
          text-shadow: 0 0 16px rgba(255, 0, 0, 0.75);
          margin-bottom: 28px;
          line-height: 0.95;
        }

        .portfolio-text p {
          font-size: 18px;
          line-height: 1.45;
          font-weight: 700;
          margin-bottom: 24px;
          text-align: justify;
        }

        .portfolio-image {
          width: 100%;
          max-width: 430px;
          justify-self: end;
          align-self: start;
          margin-top: 150px;
          background-color: #b4967d;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
        }

        .portfolio-image img {
          width: 100%;
          height: 420px;
          display: block;
          object-fit: cover;
          object-position: center top;
        }

        .formation-section {
          margin-top: 90px;
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 56px;
          align-items: center;
        }

        .section-title {
          font-size: 82px;
          color: #ff3333;
          font-weight: 900;
          text-transform: uppercase;
          text-shadow: 0 0 16px rgba(255, 0, 0, 0.75);
          line-height: 0.95;
          margin-bottom: 26px;
        }

        .formation-subtitle {
          font-family: "Georgia", "Times New Roman", serif;
          font-size: 44px;
          font-weight: 400;
          margin-bottom: 22px;
        }

        .formation-text p {
          font-size: 18px;
          line-height: 1.45;
          margin-bottom: 0;
          text-align: justify;
        }

        .formation-illustration {
          width: 100%;
          max-width: 560px;
          justify-self: center;
          margin-top: 80px;
        }

        .formation-illustration img {
          width: 100%;
          display: block;
        }

        .competences-section {
          margin-top: 90px;
        }

        .competences-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          margin-top: 26px;
          align-items: start;
        }

        .competences-column {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .competence-card {
          background: linear-gradient(145deg, #d2ccbf, #c9c3b5);
          border-radius: 28px;
          padding: 0;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.06);
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.35);
        }

        .competence-button {
          width: 100%;
          border: none;
          background: transparent;
          padding: 22px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          font-size: 22px;
          font-weight: 800;
          color: #111;
          text-align: left;
          transition: background 0.25s ease;
        }

        .competence-button:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        .competence-button span:last-child {
          font-size: 34px;
          line-height: 1;
          transition: transform 0.25s ease;
          flex-shrink: 0;
          margin-left: 16px;
        }

        .competence-card.open .competence-button span:last-child {
          transform: rotate(45deg);
        }

        .competence-content {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, padding 0.35s ease;
          padding: 0 24px;
        }

        .competence-card.open .competence-content {
          max-height: 520px;
          padding: 0 24px 24px;
        }

        .competence-content p {
          font-size: 16px;
          line-height: 1.6;
          text-align: justify;
        }

        .softskills-section {
          margin-top: 70px;
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 36px;
          align-items: center;
        }

        .softskills-title {
          font-size: 74px;
          color: #ff3333;
          font-weight: 900;
          text-transform: uppercase;
          text-shadow: 0 0 16px rgba(255, 0, 0, 0.75);
          line-height: 0.95;
          text-align: center;
        }

        .softskills-list {
          display: grid;
          gap: 16px;
        }

        .softskill-card {
          background: linear-gradient(135deg, rgba(155,145,145,0.96), rgba(185,175,175,0.96));
          border-radius: 30px;
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(255,255,255,0.22);
          overflow: hidden;
          backdrop-filter: blur(6px);
        }

        .softskill-button {
          width: 100%;
          border: none;
          background: transparent;
          padding: 18px 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          color: #111;
          text-align: left;
          font-size: 20px;
          font-weight: 800;
          transition: background 0.25s ease;
        }

        .softskill-button:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .softskill-button span:last-child {
          font-size: 30px;
          line-height: 1;
          transition: transform 0.25s ease;
          margin-left: 16px;
          flex-shrink: 0;
        }

        .softskill-card.open .softskill-button span:last-child {
          transform: rotate(45deg);
        }

        .softskill-content {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, padding 0.35s ease;
          padding: 0 22px;
        }

        .softskill-card.open .softskill-content {
          max-height: 260px;
          padding: 0 22px 18px;
        }

        .softskill-content p {
          font-size: 16px;
          line-height: 1.55;
          text-align: justify;
        }

        .projects-section {
          margin-top: 90px;
        }

        .projects-home-title,
        .projects-detail-title {
          font-size: 82px;
          color: #ff3333;
          font-weight: 900;
          text-shadow: 0 0 16px rgba(255, 0, 0, 0.75);
          line-height: 0.95;
          margin-bottom: 38px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 34px;
          align-items: center;
        }

        .project-category-card {
          border: none;
          cursor: pointer;
          min-height: 230px;
          border-radius: 34px;
          background: #cfc9bc;
          color: white;
          font-size: 28px;
          font-weight: 800;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.06);
        }

        .project-category-card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 16px 30px rgba(0, 0, 0, 0.1);
        }

        .projects-detail-header {
          position: relative;
          margin-bottom: 38px;
          min-height: 70px;
        }

        .projects-back-button {
          position: absolute;
          top: 0;
          left: 0;
          border: none;
          background: #cfc9bc;
          color: #111;
          padding: 14px 22px;
          border-radius: 999px;
          font-size: 18px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.08);
          transition: transform 0.2s ease;
        }

        .projects-back-button:hover {
          transform: translateY(-2px);
        }

        .projects-detail-title {
          text-align: center;
          text-decoration: underline;
          text-underline-offset: 10px;
        }

        .projects-detail-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 34px;
        }

        .project-detail-card {
          min-height: 108px;
          background: #cfc9bc;
          border-radius: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          text-align: center;
          color: white;
          font-size: 18px;
          font-weight: 800;
          line-height: 1.35;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.06);
        }

        .placeholder-section {
          margin-top: 90px;
        }

        .placeholder-card {
          background: rgba(255, 255, 255, 0.35);
          border-radius: 24px;
          padding: 28px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);
        }

        .placeholder-card p {
          font-size: 20px;
          font-weight: 700;
        }

        .objectifs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-top: 26px;
        }
        
        .objectif-card {
          background: #cfc9bc;
          border-radius: 30px;
          padding: 28px 26px;
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.06);
        }
        
        .objectif-card p {
          font-size: 16px;
          line-height: 1.55;
          text-align: justify;
        }

        .objectifs-section {
          margin-top: 100px;
        }

        .objectif-card p {
          text-align: left;
        }

        .objectif-card {
          padding: 34px 30px;
          border-radius: 34px;
        }

        .objectif-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        
        .objectif-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 30px rgba(0, 0, 0, 0.1);

        }

        .objectif-card h3 {
          font-size: 26px;
          margin-bottom: 18px;
          color: #111;
        }

        .project-image-view {
          margin-bottom: 40px;
          text-align: center;
        }
        
        .project-image-view img {
          width: 100%;
          max-width: 1100px;
          border-radius: 24px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
        }

        .project-image-view {
          position: relative;
          padding-top: 70px;
        }

        .project-detail-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        
        .project-detail-card:hover {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.18);
          background: #bfb8aa;
        }

        .project-detail-card:hover {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.18);
          background: #bfb8aa;
          color: white;
        }

        .contact-section {
          min-height: 80vh;
          padding: 120px 20px 80px;
          text-align: center;
        }
        
        .contact-title {
          font-size: 92px;
          color: #ff3333;
          font-weight: 900;
          text-transform: uppercase;
          text-shadow: 0 0 18px rgba(255, 0, 0, 0.75);
          margin-bottom: 28px;
        }
        
        .contact-line {
          width: 420px;
          height: 3px;
          background: #111;
          margin: 0 auto 48px;
        }
        
        .contact-links {
          display: flex;
          justify-content: center;
          gap: 130px;
          align-items: center;
          flex-wrap: wrap;
        }
        
        .contact-item {
          text-decoration: none;
          color: #111;
          text-align: center;
        }
        
        .contact-icon {
          font-size: 76px;
          font-weight: 900;
          line-height: 1;
          margin-bottom: 12px;
        }
        
        .contact-item p {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
        }

        .contact-item {
          text-decoration: none;
          color: #111;
          text-align: center;
          transition: transform 0.25s ease, text-shadow 0.25s ease;
        }
        
        .contact-icon {
          font-size: 76px;
          font-weight: 900;
          line-height: 1;
          margin-bottom: 12px;
          transition: transform 0.25s ease;
        }
        
        .contact-item:hover {
          transform: translateY(-8px) scale(1.06);
          text-shadow: 0 0 10px rgba(255, 51, 51, 0.45);
        }
        
        .contact-item:hover .contact-icon {
          transform: rotate(-4deg) scale(1.12);
        }

        .competence-card,
.softskill-card {
  transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
}

.competence-card:hover,
.softskill-card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 16px 30px rgba(0, 0, 0, 0.14);
}

.competence-card:hover .competence-button span:first-child,
.softskill-card:hover .softskill-button span:first-child {
  text-shadow: 0 0 8px rgba(255, 51, 51, 0.35);
}

.competence-button span:last-child,
.softskill-button span:last-child {
  transition: transform 0.25s ease;
}

.competence-card:hover .competence-button span:last-child,
.softskill-card:hover .softskill-button span:last-child {
  transform: scale(1.18);
}

.stage-card {
  margin: 38px auto 0;
  background: #cfc9bc;
  border-radius: 34px;
  padding: 35px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 35px;
  align-items: center;
  max-width: 1100px;
}

.stage-image {
  width: 100%;
  max-width: 480px;
  height: 260px;
  object-fit: cover;
  border-radius: 12px;
  justify-self: center;
}

.stage-showcase {
  margin: 40px auto 0;
  max-width: 1200px;
}

.stage-hero {
  background: #cfc9bc;
  border-radius: 34px;
  padding: 38px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  align-items: center;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
}

.stage-hero-text h3 {
  font-size: 46px;
  color: #ff3333;
  font-weight: 900;
  text-shadow: 0 0 12px rgba(255, 0, 0, 0.6);
  margin: 16px 0;
}

.stage-hero-text p {
  font-size: 19px;
  line-height: 1.45;
  font-weight: 700;
}

.stage-badge {
  display: inline-block;
  background: #a88360;
  color: white;
  padding: 10px 22px;
  border-radius: 999px;
  font-size: 17px;
  font-weight: 800;
}

.stage-hero img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 18px;
}

.stage-skills-grid {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.stage-skill-card,
.stage-bilan-card {
  background: #cfc9bc;
  border-radius: 28px;
  padding: 28px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.06);
}

.stage-skill-card h4,
.stage-bilan-card h4 {
  font-size: 28px;
  color: #ff3333;
  font-weight: 900;
  margin-bottom: 12px;
}

.stage-skill-card p,
.stage-bilan-card p {
  font-size: 16px;
  line-height: 1.55;
  font-weight: 700;
  text-align: justify;
}

.stage-bilan-card {
  margin-top: 24px;
}
.stage-hero,
.stage-skill-card,
.stage-bilan-card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.stage-hero:hover,
.stage-skill-card:hover,
.stage-bilan-card:hover {
  transform: translateY(-8px) scale(1.015);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.16);
}

.stage-skill-card:hover h4,
.stage-bilan-card:hover h4 {
  text-shadow: 0 0 10px rgba(255, 51, 51, 0.45);
}

@media (max-width: 850px) {
  .stage-hero,
  .stage-skills-grid {
    grid-template-columns: 1fr;
  }

  .stage-hero img {
    height: 220px;
  }
  
}

        @media (max-width: 1100px) {
          .projects-grid,
          .projects-detail-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 950px) {
          .portfolio-nav {
            justify-content: center;
          }

          .portfolio-logo {
            width: 100%;
            text-align: center;
            font-size: 54px;
          }

          .portfolio-hero,
          .formation-section,
          .softskills-section {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .competences-grid {
            grid-template-columns: 1fr;
          }

          .softskills-title {
            font-size: 54px;
          }

          .portfolio-image {
            justify-self: center;
            margin-top: 10px;
          }

          .portfolio-name,
          .section-title,
          .projects-home-title,
          .projects-detail-title {
            font-size: 56px;
          }

          .portfolio-text p,
          .formation-text p,
          .competence-content p,
          .softskill-content p {
            font-size: 16px;
          }

          .formation-subtitle {
            font-size: 34px;
          }
        }

        @media (max-width: 700px) {
          .projects-grid,
          .projects-detail-grid {
            grid-template-columns: 1fr;
          }

          .projects-detail-header {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 18px;
          }

          .projects-back-button {
            position: static;
          }
        }

        @media (max-width: 600px) {
          .portfolio-links {
            justify-content: center;
          }

          .portfolio-links a {
            font-size: 14px;
            padding: 12px 18px;
          }

          .portfolio-logo {
            font-size: 42px;
          }

          .portfolio-name,
          .section-title,
          .softskills-title,
          .projects-home-title,
          .projects-detail-title {
            font-size: 42px;
          }

          .formation-subtitle {
            font-size: 28px;
          }

          .portfolio-image img {
            height: auto;
          }

          .competence-button {
            font-size: 18px;
            padding: 18px 20px;
          }

          .softskill-button {
            font-size: 18px;
            padding: 16px 18px;
          }

          @media (max-width: 1000px) {
            .objectifs-grid {
              grid-template-columns: 1fr;
            }
          }
        }
      `}</style>

      <div className="portfolio-page">
        <header className="portfolio-header">
          <div className="portfolio-nav">
            <nav className="portfolio-links">
              {menuItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                  className={active === item ? "active" : ""}
                  onClick={() => setActive(item)}
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="portfolio-logo">Portfolio</div>
          </div>
        </header>

        <main className="portfolio-container">
          <section
            className="portfolio-hero portfolio-section"
            id="a-propos-de-moi"
          >
            <div className="portfolio-text">
              <h1 className="portfolio-name">Farhan Fayaz</h1>

              <p>
                Actuellement étudiant en deuxième année de BUT Sciences des
                Données à l&apos;IUT de Villetaneuse, Université Sorbonne Paris
                Nord. Depuis longtemps, je suis attiré par les chiffres, les
                raisonnements logiques et la manière dont les données peuvent
                aider à comprendre des phénomènes et à orienter la prise de
                décision.
              </p>

              <p>
                Au cours de ma formation, j&apos;ai développé un intérêt
                particulier pour l&apos;analyse de données, la modélisation
                statistique et le machine learning. J&apos;apprécie également
                les projets concrets réalisés pendant le BUT, car ils me
                permettent de relier la théorie à la pratique et de développer
                une véritable démarche d&apos;analyse. Mon projet professionnel
                est de devenir Data Scientist dans le domaine de la finance,
                plus particulièrement dans l&apos;analyse des marchés
                financiers. Ce qui m&apos;attire dans cet univers, c&apos;est
                son caractère dynamique, évolutif et lié à de nombreux facteurs
                économiques, politiques et géopolitiques.
              </p>

              <p>
                En dehors de mes études, je m&apos;intéresse aussi au trading et
                à l&apos;analyse des marchés financiers. J&apos;explore
                différentes stratégies sur des plateformes comme Binance et je
                réalise parfois de petits scripts en Python ainsi que certains
                calculs financiers, comme le Price-Earnings Ratio, afin
                d&apos;analyser des données de marché. J&apos;ai également
                travaillé sur un projet de séries temporelles avec un modèle
                ARIMA, ce qui m&apos;a permis de mieux comprendre la prévision à
                partir de données réelles.
              </p>
            </div>

            <div className="portfolio-image">
              <img src="/photo2.jpg.jpeg" alt="Photo de profil" />
            </div>
          </section>

          <section
            className="formation-section portfolio-section"
            id="formation"
          >
            <div className="formation-text">
              <h2 className="section-title">FORMATION</h2>
              <h3 className="formation-subtitle">
                Pourquoi les Sciences des données ?
              </h3>

              <p>
                Mon intérêt pour les sciences des données vient surtout de mon
                envie de comprendre les informations qui nous entourent.
                Aujourd&apos;hui, nous sommes constamment confrontés à des
                données, que ce soit sur les réseaux sociaux, dans les
                applications, dans l&apos;économie mais aussi dans des
                situations du quotidien, par exemple lorsque nous marchons dans
                la rue, utilisons notre téléphone ou faisons nos courses. On
                produit et on utilise des données presque en permanence. Ce que
                je trouve particulièrement intéressant, c&apos;est la
                possibilité de leur donner du sens afin de mieux comprendre une
                situation et de prendre des décisions.
                <br />
                <br />
                Ce qui m&apos;attire dans ce domaine, c&apos;est aussi le
                mélange entre plusieurs disciplines : les mathématiques, les
                statistiques et l&apos;informatique. Les mathématiques
                permettent d’analyser et d’interpréter les données tandis que
                l’informatique offre les outils nécessaires pour les manipuler
                et les exploiter. Cette combinaison rend le domaine à la fois
                technique, concret et pour moi très intéressant.
                <br />
                <br />
                Dans ma formation, j’apprécie particulièrement les projets où
                nous devons analyser des données réelles et en tirer des
                conclusions. Cela permet de mettre en pratique les notions vues
                en cours et de développer une véritable démarche d’analyse lors
                des projets.
                <br />
                <br />
                Enfin, je me reconnais dans la manière de réfléchir aux sciences
                des données : observer, analyser et essayer de comprendre les
                relations entre différents éléments. C’est cette approche
                logique et basée sur les faits qui me motive à continuer dans
                cette voie. Aujourd’hui, je me sens pleinement épanoui dans ce
                domaine et je suis convaincu d’avoir fait le bon choix en
                m’orientant vers les sciences des données.
              </p>
            </div>

            <div className="formation-illustration">
              <img src="/formation.png" alt="Illustration formation" />
            </div>
          </section>

          <section
            className="competences-section portfolio-section"
            id="competences"
          >
            <h2 className="section-title">COMPETENCES</h2>

            <div className="competences-grid">
              <div className="competences-column">
                {leftCompetences.map((competence) => {
                  const isOpen = openCompetence === competence.title;

                  return (
                    <div
                      key={competence.title}
                      className={`competence-card ${isOpen ? "open" : ""}`}
                    >
                      <button
                        type="button"
                        className="competence-button"
                        onClick={() =>
                          setOpenCompetence(isOpen ? "" : competence.title)
                        }
                      >
                        <span>{competence.title}</span>
                        <span>+</span>
                      </button>

                      <div className="competence-content">
                        <p>{competence.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="competences-column">
                {rightCompetences.map((competence) => {
                  const isOpen = openCompetence === competence.title;

                  return (
                    <div
                      key={competence.title}
                      className={`competence-card ${isOpen ? "open" : ""}`}
                    >
                      <button
                        type="button"
                        className="competence-button"
                        onClick={() =>
                          setOpenCompetence(isOpen ? "" : competence.title)
                        }
                      >
                        <span>{competence.title}</span>
                        <span>+</span>
                      </button>

                      <div className="competence-content">
                        <p>{competence.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="softskills-section">
              <div className="softskills-title">SOFT SKILLS</div>

              <div className="softskills-list">
                {softSkills.map((skill) => {
                  const isOpen = openSoftSkill === skill.title;

                  return (
                    <div
                      key={skill.title}
                      className={`softskill-card ${isOpen ? "open" : ""}`}
                    >
                      <button
                        type="button"
                        className="softskill-button"
                        onClick={() =>
                          setOpenSoftSkill(isOpen ? "" : skill.title)
                        }
                      >
                        <span>{skill.title}</span>
                        <span>+</span>
                      </button>

                      <div className="softskill-content">
                        <p>{skill.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="projects-section portfolio-section" id="projets">
            {!selectedProjectCategory ? (
              <>
                <h2 className="projects-home-title">Projets:</h2>

                <div className="projects-grid">
                  {projectCategories.map((category) => (
                    <button
                      key={category.key}
                      type="button"
                      className="project-category-card"
                      onClick={() => {
                        setSelectedProjectCategory(category.key as keyof typeof projectDetails);
                        setSelectedProjectImage(null);
                      }}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>

                <div className="stage-showcase">
                  <div className="stage-hero">
                    <div className="stage-hero-text">
                      <span className="stage-badge">Stage BUT 2</span>
                      <h3>Stage chez Alstom</h3>
                      <p>
                        Intégré dans une équipe de Data Scientists, j’ai
                        travaillé sur des données industrielles ferroviaires
                        liées à la maintenance prédictive et à l’exploitation
                        des trains.
                      </p>
                    </div>

                    <img src="/stage-alstom.jpg" alt="Stage chez Alstom" />
                  </div>

                  <div className="stage-skills-grid">
                    <div className="stage-skill-card">
                      <h4>Traiter</h4>
                      <p>
                        J’ai travaillé sur un jeu de données industriel
                        contenant plus d’un million de lignes liées au niveau
                        d’huile moteur du métro 8. Cette mission m’a permis de
                        comprendre qu’avant toute analyse ou modélisation, la
                        qualité des données est essentielle. J’ai préparé les
                        données, créé différentes fenêtres temporelles pour
                        construire les jeux train/test, puis vérifié leur
                        cohérence afin d’obtenir une base exploitable. J’ai
                        également découvert les contraintes liées à la
                        manipulation de grands volumes de données dans un
                        contexte industriel réel où la moindre erreur de
                        préparation peut avoir un impact important sur les
                        résultats obtenus.
                      </p>
                    </div>

                    <div className="stage-skill-card">
                      <h4>Analyser</h4>
                      <p>
                        J’ai développé et comparé plusieurs modèles de Machine
                        Learning notamment Random Forest, XGBoost et des réseaux
                        de neurones afin de prédire l’évolution du niveau
                        d’huile moteur. Cette expérience m’a permis de mieux
                        comprendre les forces et les limites de chaque
                        algorithme. J’ai appris qu’obtenir un bon modèle ne
                        consiste pas seulement à lancer un entraînement mais
                        aussi à comparer les performances, analyser les erreurs
                        et justifier les choix effectués. J’ai également réalisé
                        des tests de robustesse en ajoutant du bruit dans les
                        données afin d’évaluer la capacité des modèles à rester
                        performants dans des situations proches de la réalité.
                      </p>
                    </div>

                    <div className="stage-skill-card">
                      <h4>Valoriser</h4>
                      <p>
                        Au-delà des aspects techniques, j’ai dû expliquer les
                        résultats obtenus à des personnes ayant des profils
                        différents. J’ai ainsi compris qu’un modèle performant
                        n’a de valeur que si ses conclusions sont
                        compréhensibles et utilisables. J’ai participé à la
                        documentation des travaux réalisés et à la restitution
                        des résultats auprès de l’équipe. Cette partie du stage
                        m’a permis de développer ma capacité à vulgariser des
                        concepts techniques et à mettre en avant les
                        informations réellement utiles pour la prise de
                        décision.
                      </p>
                    </div>

                    <div className="stage-skill-card">
                      <h4>Modéliser</h4>
                      <p>
                        J’ai également travaillé sur des données ATS (Automatic
                        Train Supervision) provenant de plusieurs réseaux
                        ferroviaires notamment Santiago, Singapour et Lille. Ces
                        données permettent de suivre la circulation des trains,
                        leurs horaires et différents indicateurs d’exploitation.
                        Mon travail a consisté à préparer ces données afin de
                        construire des modèles représentant les circulations
                        ferroviaires et les consommations énergétiques sur des
                        périodes données. Cette mission m’a montré qu’un système
                        réel est souvent beaucoup plus complexe que les exemples
                        étudiés en cours et qu’il est nécessaire de concevoir
                        des modèles capables de représenter fidèlement cette
                        complexité.
                      </p>
                    </div>
                  </div>

                  <div className="stage-bilan-card">
                    <h4>Bilan personnel</h4>
                    <p>
                      Ce stage a constitué ma première immersion au sein d’une
                      véritable équipe de Data Scientists. J’ai découvert le
                      fonctionnement d’un projet data en entreprise, depuis la
                      préparation des données jusqu’à la restitution des
                      résultats. J’ai pu mettre en pratique de nombreuses
                      compétences acquises au cours du BUT tout en découvrant de
                      nouveaux outils et de nouvelles méthodes de travail. Cette
                      expérience m’a également appris à être plus autonome, plus
                      rigoureux et plus critique face aux résultats obtenus.
                      Elle a confirmé mon intérêt pour la Data Science et le
                      Machine Learning appliqués à des problématiques
                      industrielles concrètes où les analyses produites peuvent
                      avoir un réel impact sur l’exploitation et la maintenance
                      des systèmes ferroviaires.
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <>
                {!selectedProjectImage && (
                  <div className="projects-detail-header">
                    <button
                      type="button"
                      className="projects-back-button"
                      onClick={() => {
                        setSelectedProjectCategory(null);
                        setSelectedProjectImage(null);
                      }}
                    >
                      ← Retour
                    </button>

                    <h2 className="projects-detail-title">
                      {projectDetails[selectedProjectCategory].title}
                    </h2>
                  </div>
                )}

                {selectedProjectImage ? (
                  <div className="project-image-view">
                    <button
                      type="button"
                      className="projects-back-button"
                      onClick={() => setSelectedProjectImage(null)}
                    >
                      ← Retour aux SAÉ
                    </button>

                    <img
                      src={selectedProjectImage}
                      alt="Projet"
                      className="project-full-image"
                    />
                  </div>
                ) : (
                  <div className="projects-detail-grid">
                    {projectDetails[selectedProjectCategory].projects.map(
                      (project, index) => {
                        const isSae101 =
                          selectedProjectCategory === "traiter" &&
                          project ===
                            "SAÉ 101 - Reporting à partir d’une base de données relationnelle";

                        const isSae206 =
                          (selectedProjectCategory === "traiter" ||
                            selectedProjectCategory === "analyser") &&
                          project ===
                            "SAÉ 206 - Analyse de données, reporting et datavisualisation";

                        const isSae303 =
                          selectedProjectCategory === "analyser" &&
                          project ===
                            "SAÉ 303 - Description et prévision de données temporelles";

                        const isSae204 =
                          (selectedProjectCategory === "traiter" ||
                            selectedProjectCategory === "analyser" ||
                            selectedProjectCategory === "valoriser") &&
                          project === "SAÉ 204 - Dataviz";

                        const isSae205 =
                          selectedProjectCategory === "valoriser" &&
                          project ===
                            "SAÉ 205 - Construction et présentation d'indicateurs de performance ";

                        const isSae301 =
                          selectedProjectCategory === "modeliser" &&
                          project ===
                            "SAÉ 301 - Recueil et analyse de données par échantillonnage ou plan d'expérience";

                        const isSae103 =
                          selectedProjectCategory === "analyser" &&
                          project ===
                            "SAÉ 103 - Préparation et synthèse d'un tableau de donnée en vue d'une analyse exploratoire";

                        const isSae401 =
                          (selectedProjectCategory === "analyser" ||
                            selectedProjectCategory === "valoriser" ||
                            selectedProjectCategory === "modeliser") &&
                          project ===
                            "SAÉ 401 - Expliquer ou prédire une variable quantitative à partir de plusieurs facteurs";

                        const isSae402 =
                          (selectedProjectCategory === "analyser" ||
                            selectedProjectCategory === "valoriser" ||
                            selectedProjectCategory === "traiter") &&
                          project ===
                            "SAÉ 402 - Reporting d'une analyse multivariée";

                        const isSae403 =
                          (selectedProjectCategory === "valoriser" ||
                            selectedProjectCategory === "modeliser") &&
                          project ===
                            "SAÉ 403 - Outils de traitement de la donnée";

                        const isSae302 =
                          (selectedProjectCategory === "traiter" ||
                            selectedProjectCategory === "valoriser") &&
                          project ===
                            "SAÉ 302 - Intégration de données dans un datawarehouse";

                        const isSae201 =
                          selectedProjectCategory === "traiter" &&
                          project ===
                            "SAÉ 201 - Conception et implémentation d'une base de données";

                        const isSae105 =
                          selectedProjectCategory === "valoriser" &&
                          project ===
                            "SAÉ 105 - Présentation en anglais d'un territoire économique et culturel ";

                        const isSae202 =
                          selectedProjectCategory === "analyser" &&
                          project === "SAÉ 202 - Estimation par sondage simple";

                        const isSae304 =
                          (selectedProjectCategory === "traiter" ||
                            selectedProjectCategory === "analyser" ||
                            selectedProjectCategory === "valoriser") &&
                          project ===
                            "SAÉ 304 - Conformité réglementaire pour analyser des données";

                        const isSae203 =
                          selectedProjectCategory === "analyser" &&
                          project ===
                            "SAÉ 203 - Régression sur données réelles";

                        const isSae104 =
                          selectedProjectCategory === "valoriser" &&
                          project ===
                            "SAÉ 104 - Apprendre en situation la production de données en entreprise ";

                        const isSae106 =
                          selectedProjectCategory === "valoriser" &&
                          project === "SAÉ 106 - Mise en oeuvre d'une enquête";

                        const isSae107 =
                          selectedProjectCategory === "analyser" &&
                          project === "SAÉ 107 - Mise en oeuvre d'une enquête";

                        return (
                          <button
                            key={index}
                            type="button"
                            className="project-detail-card"
                            onClick={() => {
                              if (isSae101) {
                                setSelectedProjectImage("/sae101.png");
                              }

                              if (isSae204) {
                                setSelectedProjectImage("/sae204.png");
                              }

                              if (isSae205) {
                                setSelectedProjectImage("/sae205.png");
                              }

                              if (isSae206) {
                                setSelectedProjectImage("/sae206.png");
                              }

                              if (isSae303) {
                                setSelectedProjectImage("/sae303.png");
                              }

                              if (isSae301) {
                                setSelectedProjectImage("/sae301.png");
                              }

                              if (isSae103) {
                                setSelectedProjectImage("/sae103.png");
                              }

                              if (isSae401) {
                                setSelectedProjectImage("/sae401.402.403.png");
                              }

                              if (isSae402) {
                                setSelectedProjectImage("/sae401.402.403.png");
                              }

                              if (isSae403) {
                                setSelectedProjectImage("/sae401.402.403.png");
                              }

                              if (isSae302) {
                                setSelectedProjectImage("/sae302.png");
                              }

                              if (isSae201) {
                                setSelectedProjectImage("/sae201.png");
                              }

                              if (isSae105) {
                                setSelectedProjectImage("/sae105.png");
                              }

                              if (isSae202) {
                                setSelectedProjectImage("/sae202.png");
                              }

                              if (isSae304) {
                                setSelectedProjectImage("/sae304.png");
                              }

                              if (isSae203) {
                                setSelectedProjectImage("/sae203.png");
                              }

                              if (isSae104) {
                                setSelectedProjectImage("/sae104.png");
                              }

                              if (isSae106) {
                                setSelectedProjectImage("/sae106107.png");
                              }

                              if (isSae107) {
                                setSelectedProjectImage("/sae106107.png");
                              }
                            }}
                          >
                            {project}
                          </button>
                        );
                      }
                    )}
                  </div>
                )}
              </>
            )}
          </section>

          <section
            className="objectifs-section portfolio-section"
            id="objectifs"
          >
            <h2 className="section-title">Objectifs</h2>

            <div className="objectifs-grid">
              <div className="objectif-card">
                <h3>Court terme</h3>
                <p>
                  {" "}
                  Mon objectif est de consolider mes bases et de tirer
                  pleinement profit du stage que j’ai trouvé dans le cadre du
                  BUT 2. Cette expérience représente pour moi une étape
                  importante car elle va me permettre de renforcer mes
                  connaissances théoriques tout en développant mes compétences
                  pratiques dans un environnement professionnel concret. Je
                  souhaite continuer à progresser en Python et en SQL,
                  approfondir mes compétences en analyse de données et mieux
                  maîtriser certains concepts statistiques. Ce stage sera aussi
                  l’occasion de gagner en autonomie, de mieux comprendre les
                  attentes du monde professionnel et d’améliorer ma capacité à
                  présenter clairement mes résultats, à l’écrit comme à l’oral.
                </p>
              </div>

              <div className="objectif-card">
                <h3>Moyen terme </h3>
                <p>
                  Après le BUT, je souhaite poursuivre ma formation dans un
                  domaine lié à la data avec une spécialisation si possible
                  orientée vers la finance. Mon objectif est d’acquérir des
                  compétences plus approfondies en analyse, en modélisation et
                  en exploitation de données, tout en développant une meilleure
                  compréhension des problématiques économiques et financières.
                  J’aimerais ensuite accéder à un premier emploi qui me
                  permettra de mettre en pratique mes acquis, de continuer à
                  apprendre et de construire une première expérience
                  professionnelle solide. Cela sera essentiel pour confirmer mon
                  orientation et préciser davantage mon projet de carrière.
                </p>
              </div>
              <div className="objectif-card">
                <h3>Long terme </h3>
                <p>
                  {" "}
                  Je me projette dans un poste de data scientist ou d’analyste
                  quantitatif, dans un domaine en lien avec l’économie ou les
                  marchés financiers. Ce qui m’attire particulièrement dans cet
                  univers, c’est son intensité et sa dimension instable. J’aime
                  l’idée d’évoluer dans un environnement où rien n’est
                  totalement figé, où les décisions, les données et les
                  résultats dépendent de nombreux facteurs comme économiques,
                  politiques ou géopolitiques et les décisions doivent être
                  fluide pour agir en conséquence. Le fait de travailler sur des
                  enjeux liés à l’argent dans un contexte aussi dynamique,
                  représente pour moi une forme d’adrénaline qui me motive
                  vraiment. C’est un domaine exigeant qui demande de l’analyse,
                  de la rigueur et une capacité d’adaptation en continu et c’est
                  ce défi qui me passionne.
                </p>
              </div>
            </div>
          </section>

          <section className="contact-section">
            <h2 className="contact-title">ME CONTACTER</h2>

            <div className="contact-line"></div>

            <div className="contact-links">
              <a
                href="https://www.linkedin.com/in/farhan-fayaz-ahamed"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-icon">in</div>
                <p>linkedin.com/in/farhan-fayaz-ahamed</p>
              </a>

              <a
                href="mailto:farhanfayaz2106@gmail.com"
                className="contact-item"
              >
                <div className="contact-icon">✉</div>
                <p>farhanfayaz2106@gmail.com</p>
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
