import type { Locale } from "./LanguageProvider";

export type Dictionary = {
  nav: {
    experience: string;
    projects: string;
    competitions: string;
    technologies: string;
    about: string;
  };
  intro: {
    greetingStart: string;
    greetingEnd: string;
    description: string;
    descriptionMobile: string;
    github: string;
    linkedin: string;
    email: string;
    copied: string;
    copyEmail: string;
    basedInMadrid: string;
  };
  sections: {
    experience: string;
    projects: string;
    competitions: string;
    skills: string;
    about: string;
  };
  ui: {
    recentProjects: string;
    openMenu: string;
    closeMenu: string;
    expand: string;
    collapse: string;
    expandDetails: string;
    visit: string;
    toggleTheme: string;
    language: string;
  };
  skills: {
    languages: string;
    web: string;
    backend: string;
    ml: string;
    tools: string;
    computerVision: string;
    reinforcementLearning: string;
  };
  about: {
    text: string;
    imageAlts: string[];
  };
  freelance: {
    alts: string[];
  };
  experience: Record<
    string,
    { role: string; date: string; description: string[] }
  >;
  projects: Record<
    string,
    { title: string; description: string[]; alts: string[] }
  >;
  competitions: Record<
    string,
    { place: string; title: string; description: string; date: string }
  >;
};

const en: Dictionary = {
  nav: {
    experience: "Experience",
    projects: "Projects",
    competitions: "Competitions",
    technologies: "Skills",
    about: "About Me",
  },
  intro: {
    greetingStart: "Hi, I am ",
    greetingEnd: "!",
    description:
      "Welcome to my portfolio website. I am a Computer Science and Artificial Intelligence student with an insatiable curiosity and a true passion for learning. I have hands-on experience in web and app development as well as machine learning models. I also have some background in the startup industry with several prizes in entrepreneurial competitions. I am especially interested in robotics and exploring the intersection between the virtual and physical world. I am open to new opportunities!",
    descriptionMobile:
      "I'm a CompSci & AI student passionate about web/app development, ML, and robotics. Experienced in startups and eager for new opportunities.",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    copied: "Copied!",
    copyEmail: "Copy email to clipboard",
    basedInMadrid: "Based in Madrid",
  },
  sections: {
    experience: "Experience",
    projects: "Projects",
    competitions: "Competitions and awards",
    skills: "Skills and technologies",
    about: "About Me",
  },
  ui: {
    recentProjects: " Recent projects include:",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    expand: "Expand {name}",
    collapse: "Collapse {name}",
    expandDetails: "Expand {name} details",
    visit: "Visit {name}",
    toggleTheme: "toggle color theme",
    language: "language",
  },
  skills: {
    languages: "Languages",
    web: "Web & App Development",
    backend: "Backend & Databases",
    ml: "Machine Learning & AI",
    tools: "Tools",
    computerVision: "Computer Vision",
    reinforcementLearning: "Reinforcement Learning",
  },
  about: {
    text: "I'm a very curious and active person, always looking to get out of my comfort zone, try new things and meet new people. Besides from coding and academics, I love doing adrenaline-rushing sports. Currently I really enjoy climbing, padel and horseriding.",
    imageAlts: [
      "Horse Jumping",
      "Scuba Diving",
      "Surfskate",
      "Wing Foiling",
      "Horseback Riding",
      "Surfing",
      "Playing Piano",
      "Horse",
      "Surfing",
    ],
  },
  freelance: {
    alts: [
      "Vulpix AI landing page",
      "The Governance Post landing page",
      "Arte en Papel landing page",
    ],
  },
  experience: {
    "ie-cyphy": {
      role: "Research Assistant",
      date: "Sep 2025 – Present",
      description: [
        "Working on simulation models to evaluate the scalability and efficiency of a human-robot interaction system with cryptocurrency-based task rewards.",
      ],
    },
    innovis: {
      role: "Head of Ventures",
      date: "January 2026 – Present",
      description: [
        "Leading the quality assurance and strategic direction of startup sourcing activities: ensuring alignment with investment criteria, assessing sourced opportunities, providing pitch feedback, and advancing high-potential opportunities for partner VC firms.",
      ],
    },
    vulpix: {
      role: "Software Engineering Intern",
      date: "June – July 2026",
      description: [
        "Developed and trained a Convolutional Neural Network (CNN) to analyze ECG data into 5 distinct diagnostic categories.",
        "Redesigned the company website (full-stack) using Next.js and integrated forms with Resend.",
      ],
    },
    huuh: {
      role: "Software Engineering Intern",
      date: "June – July 2025",
      description: [
        "Helped implement multimodal RAG capabilities and image processing pipelines across both backend and frontend, as well as other feature implementations.",
      ],
    },
    rentee: {
      role: "Software Engineering Intern",
      date: "June – July 2025",
      description: [
        "Built the company's second platform from scratch, Rentee Manager Suite, to help property managers organize and analyze their clients' financial data. Responsible for the backend architecture, database design, and frontend user experience.",
      ],
    },
    frontier: {
      role: "Frontend App Developer",
      date: "June 2025",
      description: [
        "Developed a mobile application for Frontier Diagnostics, a breast cancer diagnostics company specializing in personalized treatments. The app keeps patients informed with key updates like appointments and signing documents, and offers an anonymous social space for support and connection during treatment.",
      ],
    },
    freelance: {
      role: "Freelance Web Developer",
      date: "March 2025 – Present",
      description: [
        "Offering freelance web design and development services for clients seeking high-end, custom websites. I specialize in React and Next.js to build visually compelling, high-converting websites.",
      ],
    },
  },
  projects: {
    pianogo: {
      title: "PianoGo - Sheet Music Reader for Beginner Pianists",
      description: [
        "Built a web app that labels every note in uploaded sheet music (MusicXML or PDF) with letter names or solfège.",
        "Practise measure by measure on two on-screen keyboards, one per hand, linked to the score; scanned PDFs and photos are read with optical music recognition (Audiveris).",
        "Split into two Node.js + TypeScript services with their own SQL Server databases, deployed to Azure Container Apps through GitHub Actions.",
      ],
      alts: ["PianoGo demo video"],
    },
    pokerface: {
      title: "Pokerface - Face-to-Face Online Poker",
      description: [
        "Online Texas Hold'em played over webcams: every player's camera sits around one table, and you act with hand signals instead of buttons.",
        "Gestures are recognised in the browser with MediaPipe and video goes peer to peer over WebRTC, so it never reaches the server.",
        "Team project of six; I designed and built the UI in React and was Product Owner for the first sprint.",
      ],
      alts: ["Pokerface create player screen", "Pokerface lobby with leaderboard"],
    },
    climbr: {
      title: "Climbr - Social Media App for Climbers",
      description: [
        "Developed the frontend and backend for a social media application tailored for climbers.",
        "Features include post sharing, user profiles, workout tracking, and following other climbers.",
        "Currently deployed to the Play Store for internal testing, with a full public release planned soon.",
      ],
      alts: [
        "Climbr login screen",
        "Climbr app screen",
        "Climbr app screen",
        "Climbr app screen",
        "Climbr app screen",
        "Climbr app screen",
        "Climbr app screen",
      ],
    },
    population: {
      title: "Population Calculator - Travel Time Demographics",
      description: [
        "Built a web application that calculates population within travel time isochrones for any location in Europe.",
        "Interactive map interface with support for walking, cycling, and driving modes with adjustable travel times (5-60 minutes).",
        "Integrated Eurostat census data (2021) with OpenRouteService API for real-time isochrone generation and spatial analysis.",
      ],
      alts: ["Population Calculator Application"],
    },
    mappy: {
      title: "Mappy - Travel Planning Platform",
      description: [
        "Designed and implemented the UI/UX for a travel planning web application using React and JavaScript.",
        "Developed the backend infrastructure utilizing TypeScript, Supabase, and integrated Amadeus and OpenAI APIs for enhanced functionality.",
      ],
      alts: ["Mappy Travel Planning Platform"],
    },
    robopreneur: {
      title: "Robopreneur - Human & Robot Simulation",
      description: [
        "Built an agent-based simulation to study human–robot interaction with cryptocurrency-based task rewards.",
        "Mesa powers the simulation backend; a Solara web interface exposes live controls, wealth trends, battery levels, inequality metrics, and time allocation charts.",
      ],
      alts: ["Robopreneur human and robot simulation dashboard"],
    },
    "film-revenue": {
      title: "Film Revenue Prediction - Multimodal ML Pipeline",
      description: [
        "Built a multimodal pipeline to predict film revenue by combining poster embeddings, synopsis embeddings, and structured metadata to train gradient boosting models.",
        "The largest performance gains came from richer feature engineering, not from model selection.",
      ],
      alts: [],
    },
    clothing: {
      title: "Clothing Recognition Website",
      description: [
        "Trained a YOLOv8 computer vision model on the Fashionpedia dataset in Google Colab for real-time clothing item identification.",
        "Integrated the model into a functional website.",
        "Currently developing a mobile application version.",
      ],
      alts: [],
    },
  },
  competitions: {
    "gdg-rl": {
      place: "1st",
      title: "Google Developers Group RL Hackathon",
      description: "Built RL agent to play top-down shooter game",
      date: "April 2025",
    },
    "ie-venture-lab": {
      place: "Top 12 of 145",
      title: "IE Venture Lab",
      description: "IE University startup accelerator for student ventures",
      date: "March 2026",
    },
    hacked: {
      place: "1st",
      title: "IE HackEd Hackathon",
      description: "Built a learning platform for ADHD students",
      date: "March 2025",
    },
    "tv-mappy": {
      place: "Top 5 of 20",
      title: "2025 Tech Venture Bootcamp",
      description: "Startup intensive: built Mappy, a travel planning platform",
      date: "March 2025",
    },
    ntt: {
      place: "7th",
      title: "NTT Hackathon",
      description: "ML model for wind and solar energy production prediction",
      date: "February 2025",
    },
    "tv-carlink": {
      place: "3rd",
      title: "2024 Tech Venture Bootcamp",
      description: "Startup intensive: built Carlink, carsharing platform",
      date: "October 2024",
    },
    top1: {
      place: "Top 1",
      title: "Class ranking",
      description: "Out of 81 CS & AI students",
      date: "First and second year",
    },
  },
};

const es: Dictionary = {
  nav: {
    experience: "Experiencia",
    projects: "Proyectos",
    competitions: "Competiciones",
    technologies: "Habilidades",
    about: "Sobre mí",
  },
  intro: {
    greetingStart: "¡Hola, soy ",
    greetingEnd: "!",
    description:
      "Bienvenido a mi web. Soy estudiante de Computer Science e Inteligencia Artificial, con una curiosidad insaciable y una verdadera pasión por aprender. Tengo experiencia práctica en desarrollo web y de apps, y también en modelos de machine learning. Además, he estado vinculada al mundo startup y he ganado varios premios en competiciones de emprendimiento. Me interesa especialmente la robótica y explorar la intersección entre el mundo virtual y el físico. Estoy abierta a nuevas oportunidades!",
    descriptionMobile:
      "Soy estudiante de CompSci e IA, apasionada por el desarrollo web y de apps, el ML y la robótica. Experiencia en startups y con ganas de nuevas oportunidades.",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    copied: "¡Copiado!",
    copyEmail: "Copiar email",
    basedInMadrid: "Ubicada en Madrid",
  },
  sections: {
    experience: "Experiencia",
    projects: "Proyectos",
    competitions: "Competiciones y premios",
    skills: "Habilidades y tecnologías",
    about: "Sobre mí",
  },
  ui: {
    recentProjects: " Proyectos recientes:",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    expand: "Expandir {name}",
    collapse: "Contraer {name}",
    expandDetails: "Expandir detalles de {name}",
    visit: "Visitar {name}",
    toggleTheme: "cambiar el tema",
    language: "idioma",
  },
  skills: {
    languages: "Lenguajes",
    web: "Desarrollo web y apps",
    backend: "Backend y bases de datos",
    ml: "Machine learning e IA",
    tools: "Herramientas",
    computerVision: "Visión por ordenador",
    reinforcementLearning: "Aprendizaje por refuerzo",
  },
  about: {
    text: "Soy una persona muy curiosa y activa, siempre buscando salir de mi zona de confort, probar cosas nuevas y conocer gente. Además de programar y de los estudios, me encantan los deportes de adrenalina. Ahora mismo disfruto especialmente de la escalada, el pádel y la equitación.",
    imageAlts: [
      "Salto a caballo",
      "Buceo",
      "Surfskate",
      "Wing foil",
      "Equitación",
      "Surf",
      "Tocando el piano",
      "Caballo",
      "Surf",
    ],
  },
  freelance: {
    alts: [
      "Landing de Vulpix AI",
      "Landing de The Governance Post",
      "Landing de Arte en Papel",
    ],
  },
  experience: {
    "ie-cyphy": {
      role: "Asistente de investigación",
      date: "sep. 2025 – actualidad",
      description: [
        "Trabajo en modelos de simulación para evaluar la escalabilidad y eficiencia de un sistema de interacción humano-robot con recompensas de tareas en criptomoneda.",
      ],
    },
    innovis: {
      role: "Head of Ventures",
      date: "enero 2026 – actualidad",
      description: [
        "Dirijo la calidad y la dirección estratégica del sourcing de startups: alineación con los criterios de inversión, evaluación de oportunidades, feedback de pitches y avance de las más prometedoras hacia las gestoras de venture capital socias.",
      ],
    },
    vulpix: {
      role: "Becaria de ingeniería de software",
      date: "junio – julio 2026",
      description: [
        "Desarrollé y entrené una red neuronal convolucional (CNN) para clasificar datos de ECG en 5 categorías diagnósticas.",
        "Rediseñé la web de la empresa (full-stack) con Next.js e integré los formularios con Resend.",
      ],
    },
    huuh: {
      role: "Becaria de ingeniería de software",
      date: "junio – julio 2025",
      description: [
        "Ayudé a implementar capacidades de RAG multimodal y pipelines de procesamiento de imágenes en backend y frontend, además de otras funcionalidades.",
      ],
    },
    rentee: {
      role: "Becaria de ingeniería de software",
      date: "junio – julio 2025",
      description: [
        "Construí desde cero la segunda plataforma de la empresa, Rentee Manager Suite, para que los property managers organicen y analicen los datos financieros de sus clientes. Me encargué de la arquitectura del backend, el diseño de la base de datos y la experiencia de usuario del frontend.",
      ],
    },
    frontier: {
      role: "Desarrolladora de apps frontend",
      date: "junio 2025",
      description: [
        "Desarrollé una app móvil para Frontier Diagnostics, una empresa de diagnóstico de cáncer de mama especializada en tratamientos personalizados. La app mantiene a las pacientes informadas con citas y firma de documentos, y ofrece un espacio social anónimo de apoyo durante el tratamiento.",
      ],
    },
    freelance: {
      role: "Desarrolladora web freelance",
      date: "marzo 2025 – actualidad",
      description: [
        "Ofrezco diseño y desarrollo web freelance para clientes que buscan webs a medida de alto nivel. Me especializo en React y Next.js para crear sitios visualmente potentes y pensados para convertir.",
      ],
    },
  },
  projects: {
    pianogo: {
      title: "PianoGo - Lector de partituras para pianistas principiantes",
      description: [
        "Creé una web que etiqueta cada nota de una partitura subida (MusicXML o PDF) con su nombre en letras o en solfeo.",
        "Se practica compás a compás en dos teclados en pantalla, uno por mano, vinculados a la partitura; los PDF escaneados y las fotos se leen con reconocimiento óptico de música (Audiveris).",
        "Dividida en dos servicios Node.js + TypeScript, cada uno con su base de datos SQL Server, desplegados en Azure Container Apps con GitHub Actions.",
      ],
      alts: ["Vídeo de demostración de PianoGo"],
    },
    pokerface: {
      title: "Pokerface - Póker online cara a cara",
      description: [
        "Texas Hold'em online jugado por webcam: la cámara de cada jugador rodea la mesa y se juega con gestos de la mano en lugar de botones.",
        "Los gestos se reconocen en el navegador con MediaPipe y el vídeo va de un jugador a otro por WebRTC, sin pasar por el servidor.",
        "Proyecto en equipo de seis; diseñé y desarrollé la interfaz en React y fui Product Owner en el primer sprint.",
      ],
      alts: ["Pantalla de creación de jugador de Pokerface", "Lobby de Pokerface con la clasificación"],
    },
    climbr: {
      title: "Climbr - Red social para escaladores",
      description: [
        "Desarrollé el frontend y el backend de una red social pensada para escaladores.",
        "Incluye publicación de posts, perfiles de usuario, seguimiento de entrenamientos y seguir a otros escaladores.",
        "Ahora mismo está en pruebas internas en Play Store; el lanzamiento público está previsto para pronto.",
      ],
      alts: [
        "Pantalla de login de Climbr",
        "Pantalla de la app Climbr",
        "Pantalla de la app Climbr",
        "Pantalla de la app Climbr",
        "Pantalla de la app Climbr",
        "Pantalla de la app Climbr",
        "Pantalla de la app Climbr",
      ],
    },
    population: {
      title: "Population Calculator - Demografía por tiempo de viaje",
      description: [
        "Creé una web que calcula la población dentro de isocronas de tiempo de viaje para cualquier ubicación en Europa.",
        "Mapa interactivo con modos a pie, en bici y en coche, y tiempos de viaje ajustables (5-60 minutos).",
        "Integré los datos censales de Eurostat (2021) con la API de OpenRouteService para generar isocronas y analizar el espacio en tiempo real.",
      ],
      alts: ["Aplicación Population Calculator"],
    },
    mappy: {
      title: "Mappy - Plataforma de planificación de viajes",
      description: [
        "Diseñé e implementé la UI/UX de una web de planificación de viajes con React y JavaScript.",
        "Desarrollé el backend con TypeScript y Supabase, e integré las APIs de Amadeus y OpenAI.",
      ],
      alts: ["Plataforma de planificación de viajes Mappy"],
    },
    robopreneur: {
      title: "Robopreneur - Simulación humano-robot",
      description: [
        "Construí una simulación basada en agentes para estudiar la interacción humano-robot con recompensas de tareas en criptomoneda.",
        "Mesa ejecuta la simulación; una interfaz web en Solara muestra controles en vivo, evolución de la riqueza, niveles de batería, métricas de desigualdad y gráficos de uso del tiempo.",
      ],
      alts: ["Dashboard de la simulación humano-robot Robopreneur"],
    },
    "film-revenue": {
      title: "Predicción de ingresos de cine - Pipeline multimodal de ML",
      description: [
        "Construí un pipeline multimodal para predecir los ingresos de películas combinando embeddings de pósters y sinopsis con metadatos estructurados para entrenar modelos de gradient boosting.",
        "La mayor mejora de rendimiento vino de un mejor feature engineering, no de la elección del modelo.",
      ],
      alts: [],
    },
    clothing: {
      title: "Web de reconocimiento de ropa",
      description: [
        "Entrené un modelo de visión por ordenador YOLOv8 con el dataset Fashionpedia en Google Colab para identificar prendas en tiempo real.",
        "Integré el modelo en una web funcional.",
        "Ahora estoy desarrollando la versión para móvil.",
      ],
      alts: [],
    },
  },
  competitions: {
    "gdg-rl": {
      place: "1º",
      title: "Google Developers Group RL Hackathon",
      description: "Entrené un agente de RL para jugar a un shooter con vista cenital",
      date: "abril 2025",
    },
    "ie-venture-lab": {
      place: "Top 12 de 145",
      title: "IE Venture Lab",
      description: "Aceleradora de startups de IE University para proyectos de estudiantes",
      date: "marzo 2026",
    },
    hacked: {
      place: "1º",
      title: "IE HackEd Hackathon",
      description: "Construí una plataforma de aprendizaje para estudiantes con TDAH",
      date: "marzo 2025",
    },
    "tv-mappy": {
      place: "Top 5 de 20",
      title: "2025 Tech Venture Bootcamp",
      description: "Intensive de startups: construí Mappy, una plataforma de planificación de viajes",
      date: "marzo 2025",
    },
    ntt: {
      place: "7º",
      title: "NTT Hackathon",
      description: "Modelo de ML para predecir la producción de energía eólica y solar",
      date: "febrero 2025",
    },
    "tv-carlink": {
      place: "3º",
      title: "2024 Tech Venture Bootcamp",
      description: "Intensive de startups: construí Carlink, una plataforma de carsharing",
      date: "octubre 2024",
    },
    top1: {
      place: "Top 1",
      title: "Ranking de la promoción",
      description: "De 81 estudiantes de CS e IA",
      date: "Primer y segundo año",
    },
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, es };

export function label(template: string, name: string) {
  return template.replace("{name}", name);
}
