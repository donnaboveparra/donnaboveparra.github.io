/* =====================================================================
   projects.js  ·  AQUÍ EDITAS TODO (no hace falta tocar index.html)
   Guarda este archivo junto a index.html (en la misma carpeta).
   Usa siempre comillas rectas "así" y no borres las comas ni las llaves.
   ===================================================================== */


/* ---------- 1. TUS DATOS ---------- */
var SITE = {
  name: "Donnatella Bove Parra",

  /* Enlaces del pie de página. Para añadir otro, copia una línea.
     Ejemplo de correo:  { label: "Email", url: "mailto:tu@correo.com" }  */
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/donnatella-bove-parra/" },
    { label: "GitHub",   url: "https://github.com/donnaboveparra" }
  ],

  /* Qué introducción mostrar: 1, 2 o 3 (están más abajo) */
  introChoice: 1
};

/* Línea bajo tu nombre */
var ROLE = {
  en: "Policy analysis and data visualisation",
  it: "Analisi di policy e visualizzazione dei dati",
  es: "Análisis de políticas públicas y visualización de datos"
};

/* ---------- 2. INTRODUCCIONES (elige con introChoice) ---------- */
var INTROS = [
  { /* 1 · Descriptiva */
    en: "Interactive projects built on public data about tourism, energy and territory. MPA (Social Impact), London School of Economics.",
    it: "Progetti interattivi basati su dati pubblici su turismo, energia e territorio. MPA (Social Impact), London School of Economics.",
    es: "Proyectos interactivos basados en datos públicos sobre turismo, energía y territorio. MPA (Social Impact), London School of Economics."
  },
  { /* 2 · En primera persona */
    en: "I turn public data into maps and charts that make places and policies easier to understand, with a focus on energy, climate and urban change.",
    it: "Trasformo dati pubblici in mappe e grafici che rendono più chiari territori e politiche pubbliche, con un focus su energia, clima e trasformazione urbana.",
    es: "Convierto datos públicos en mapas y gráficos que hacen más claros los territorios y las políticas públicas, con foco en energía, clima y transformación urbana."
  },
  { /* 3 · Corta y directa */
    en: "Open data, clearly drawn. Projects on tourism, energy and cities, made while studying public administration at the London School of Economics.",
    it: "Dati aperti, disegnati con chiarezza. Progetti su turismo, energia e città, realizzati durante il Master in Public Administration alla London School of Economics.",
    es: "Datos abiertos, dibujados con claridad. Proyectos sobre turismo, energía y ciudades, realizados durante la maestría en administración pública en la London School of Economics."
  }
];


/* ---------- 3. TUS PROYECTOS ----------
   PARA AÑADIR UN PROYECTO: copia un bloque completo (de { a },) y pégalo
   donde quieras que aparezca. El orden de aquí es el orden en la página.

   url           Dirección completa. Si todavía no existe, déjala "".
                 Si el proyecto tiene versiones por idioma, usa un grupo:
                 url: { en: "https://...", es: "https://..." }
   en / it / es  Título y descripción en cada idioma. Si falta un idioma,
                 se muestra el inglés, así que puedes empezar solo con "en".
   data / tools  Fuentes de datos y herramientas (opcional: déjalos "").
   pageLanguage  Idioma de la página enlazada: "en", "it", "es", o varios:
                 ["en", "es"]. Con "" no se muestra.

   VISTA PREVIA (opcional, elige una):
   image         Captura de pantalla guardada en tu repositorio, por ejemplo
                 "img/oro-negro.jpg". Es lo más rápido y fiable.
                 (Si este index.html está en una carpeta, y la imagen en la
                 raíz del repositorio, escribe "../nombre.jpg".)
   live          true = muestra la propia página en miniatura (sin capturas).
                 Es más pesado; úsalo solo si funciona bien en tu móvil.
*/
var PROJECTS = [
  {
    url: "https://donnaboveparra.github.io/italy-tourism-dashboard.html",
    en: { title: "Destinazione Italia: the Italian tourism dashboard",
          desc:  "Where tourism concentrates in Italy, how heavily it weighs on local populations, and how it has changed since 2014. Explore regions and provinces on a map linked to the charts." },
    it: { title: "Destinazione Italia: la dashboard sul turismo in Italia",
          desc:  "Dove si concentra il turismo in Italia, quanto pesa sulle popolazioni locali e come è cambiato dal 2014. Regioni e province su una mappa collegata ai grafici." },
    es: { title: "Destinazione Italia: el dashboard del turismo en Italia",
          desc:  "Dónde se concentra el turismo en Italia, cuánto pesa sobre la población local y cómo ha cambiado desde 2014. Regiones y provincias en un mapa conectado a los gráficos." },
    data: "Eurostat",
    tools: "Python, pandas, GeoPandas, D3.js",
    pageLanguage: "en",
    image: "italy-tourism-wide.jpg"
  },
  {
    url: { en: "https://donnaboveparra.github.io/", es: "https://donnaboveparra.github.io/index-es.html" },
    en: { title: "Oro Negro: mapping the geography of Venezuela's oil",
          desc:  "Where Venezuela's oil is, how it is refined, and whether the electricity grid can support the industry, told through interactive maps and charts." },
    it: { title: "Oro Negro: la geografia del petrolio venezuelano",
          desc:  "Dove si trova il petrolio venezuelano, come viene raffinato e se la rete elettrica può sostenere il settore, raccontato con mappe e grafici interattivi." },
    es: { title: "Oro Negro: la geografía del petróleo de Venezuela",
          desc:  "Dónde está el petróleo de Venezuela, cómo se refina y si la red eléctrica puede sostener la industria, contado con mapas y gráficos interactivos." },
    data: "Global Energy Monitor, OPEC, EIA, IEA, NASA",
    tools: "Python (pandas, GeoPandas, Rasterio), Altair, Vega-Lite",
    pageLanguage: ["en", "es"],
    image: "oro-negro.jpg"
  },
  {
    url: "https://donnaboveparra.github.io/portfolio",
    en: { title: "Data visualisation portfolio (PP434, LSE)",
          desc:  "Coding challenges from the PP434 course: hosting charts, APIs and web scraping, replicating a Financial Times chart, maps, big data and interactive charts." },
    it: { title: "Portfolio di data visualization (PP434, LSE)",
          desc:  "Coding challenge del corso PP434: hosting di grafici, API e web scraping, replica di un grafico del Financial Times, mappe, big data e grafici interattivi." },
    es: { title: "Portafolio de visualización de datos (PP434, LSE)",
          desc:  "Retos de programación del curso PP434: publicación de gráficos, APIs y web scraping, réplica de un gráfico del Financial Times, mapas, big data y gráficos interactivos." },
    data: "",
    tools: "Python, Vega-Lite",
    pageLanguage: "en",
    image: "portfolio.jpg"
  }
];
