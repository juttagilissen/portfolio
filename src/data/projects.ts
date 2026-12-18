export type ProjectCategory =
  | 'Development'
  | 'UX/UI'
  | 'Research'
  | 'Game development'
  | 'Data visualization'
  | 'Interactive technology'
  | 'Networking & systems'

export type ProjectType =
  | "Master's thesis"
  | "Bachelor's thesis"
  | 'Academic project'
  | 'Professional project'
  | 'Personal project'
  | 'Hackathon'

export interface Project {
  id: string
  title: string
  type: ProjectType
  period: string
  description: string
  categories: ProjectCategory[]
  technologies: string[]
  icon: string
  featured?: boolean
  image?: string
  githubUrl?: string
  demoUrl?: string
}

export const projects: Project[] = [
  {
    id: 'adaptive-assembly-guidance',
    title: 'Adaptive Assembly Guidance',
    type: "Master's thesis",
    period: '2026 – 2027',
    description:
      'Research and development of adaptive digital assistance for manual assembly tasks, combining wearable technology, computer vision and user-state-aware interaction to provide personalized guidance.',
    categories: [
      'Development',
      'Research',
      'UX/UI',
      'Interactive technology'
    ],
    technologies: [
      'Android',
      'Wear OS',
      'Vue.js',
      'YOLO',
      'Computer Vision',
      'HCI',
      'Smart Glasses'
    ],
    icon: 'Glasses',
    featured: true
  },
  {
    id: 'physiolytix',
    title: 'PhysioLytix',
    type: "Bachelor's thesis",
    period: '2024 – 2025',
    description:
      'A web-based platform for managing and analyzing physical performance data, featuring participant management, interactive visualizations, advanced filtering and comparative analysis of walking and sit-to-stand assessments.',
    categories: [
      'Development',
      'Research',
      'UX/UI',
      'Data visualization'
    ],
    technologies: [
      'C#',
      'Blazor WebAssembly',
      '.NET 8',
      'ASP.NET Core',
      'Chart.js',
      'JavaScript',
      'CSS'
    ],
    icon: 'ChartNoAxesCombined',
    featured: true
  },
  {
    id: 'skilledworkforce',
    title: 'SkilledWorkforce',
    type: 'Professional project',
    period: 'Summer 2026',
    description:
      'Improvement of an existing industrial workforce management dashboard at the Digital Future Lab, focusing on visual consistency, scheduling interfaces, competency visualization and usability.',
    categories: [
      'Development',
      'UX/UI',
      'Data visualization'
    ],
    technologies: [
      'Vue.js',
      'JavaScript',
      'PrimeVue',
      'Tailwind CSS',
      'Chart.js'
    ],
    icon: 'LayoutDashboard',
    featured: true
  },
  {
    id: 'wellficiency-surveys',
    title: 'WellFiciency Surveys',
    type: 'Professional project',
    period: 'Summer 2025',
    description:
      'Contributed to a workplace wellbeing monitoring platform at the Digital Future Lab, featuring web-based questionnaire creation, survey management, employee dashboards and smartwatch-based notifications and questionnaire completion.',
    categories: [
      'Development',
      'UX/UI',
      'Research',
      'Interactive technology'
    ],
    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'Firebase',
      'Firestore',
      'Kotlin',
      'Wear OS'
    ],
    icon: 'ClipboardList',
    featured: true
  },
  {
    id: 'funko-collection',
    title: 'Funko Collection App',
    type: 'Personal project',
    period: '2026',
    description:
      'A cross-platform collection management application designed for organizing and managing a shared Funko Pop collection, with mobile and web support.',
    categories: [
      'Development',
      'UX/UI'
    ],
    technologies: [
      'React Native',
      'Expo',
      'TypeScript',
      'Firebase',
      'Expo Router',
      'Expo Camera'
    ],
    icon: 'Boxes',
    featured: true
  },
  {
    id: 'trialconnect',
    title: 'TrialConnect',
    type: 'Academic project',
    period: '2026',
    description:
      'Human-centered design of a clinical trial support platform for participants and researchers, featuring appointment scheduling, study information, progress tracking and communication.',
    categories: [
      'UX/UI',
      'Research'
    ],
    technologies: [
      'Figma',
      'Interactive Prototyping',
      'HCI',
      'User-centered Design',
      'Usability Evaluation'
    ],
    icon: 'HeartPulse',
    featured: true
  },
  {
    id: 'ankleguard',
    title: 'AnkleGuard',
    type: 'Academic project',
    period: '2026',
    description:
      'A sensor-based monitoring system designed to support ankle injury prevention, featuring a dashboard for real-time sensor measurements, landing detection, session history and movement analysis.',
    categories: [
      'Development',
      'UX/UI',
      'Data visualization',
      'Interactive technology'
    ],
    technologies: [
      'Vue.js',
      'JavaScript',
      'Pinia',
      'ECharts',
      'IMU Sensors',
      'Pressure Sensors'
    ],
    icon: 'Activity',
    featured: true
  },
  {
    id: 'ter-heide',
    title: 'Ter Heide Communication Platform',
    type: 'Academic project',
    period: '2024 – 2025',
    description:
      'A collaborative healthcare communication platform featuring role-specific interfaces, digital observation forms, account management and integrated webshop functionality.',
    categories: [
      'Development',
      'UX/UI'
    ],
    technologies: [
      'C#',
      'Blazor',
      'ASP.NET Core',
      'Entity Framework Core',
      'SQL',
      'CSS',
      'UML'
    ],
    icon: 'MessagesSquare',
    featured: true
  },
  {
    id: 'papermatch',
    title: 'PaperMatch',
    type: 'Academic project',
    period: '2026',
    description:
      'A scientific conference management platform supporting paper submissions, peer review and intelligent reviewer matching using knowledge graphs, semantic reasoning and RESTful web services.',
    categories: [
      'Development'
    ],
    technologies: [
      'TypeScript',
      'NestJS',
      'Vue.js',
      'SQLite',
      'RDF',
      'SPARQL',
      'RDFS/OWL',
      'GraphDB',
      'REST API',
      'Docker'
    ],
    icon: 'Network'
  },
  {
    id: 'olympic-data-visualization',
    title: 'Olympic Data Visualization',
    type: 'Academic project',
    period: '2026',
    description:
      'An interactive information visualization platform exploring Olympic Games data through geographic maps, medal statistics, athlete comparisons, network graphs and historical trends.',
    categories: [
      'Development',
      'UX/UI',
      'Data visualization'
    ],
    technologies: [
      'React',
      'JavaScript',
      'Vite',
      'Interactive Charts',
      'Geographic Visualization',
      'Data Visualization'
    ],
    icon: 'Trophy'
  },
  {
    id: 'smart-bunny-monitor',
    title: 'Smart Bunny Monitor',
    type: 'Academic project',
    period: '2024',
    description:
      'An IoT-based monitoring and control system for a rabbit enclosure, featuring temperature monitoring, remotely controlled lighting, servo-based food dispensing and treat-time logging through a cloud-connected interface.',
    categories: [
      'Development',
      'Interactive technology'
    ],
    technologies: [
      'C++',
      'Arduino',
      'ESP32',
      'Adafruit IO',
      'KiCad',
      'IoT',
      'Sensors'
    ],
    icon: 'Rabbit'
  },
  {
    id: 'nobu',
    title: 'Nobu',
    type: 'Academic project',
    period: '2023 – 2024',
    description:
      'A high-fidelity mobile application prototype for a luxury hospitality experience, featuring restaurant reservations, activity planning, limousine services, favorites and personalized guest interactions.',
    categories: [
      'Development',
      'UX/UI'
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Mobile Development',
      'Prototyping',
      'UI Design'
    ],
    icon: 'Smartphone'
  },
  {
    id: '3d-printing-slicer',
    title: '3D Printing Slicer',
    type: 'Academic project',
    period: '2025',
    description:
      'A desktop application for preparing 3D models for printing, featuring model transformations, layer visualization, configurable slicing parameters and G-code generation.',
    categories: [
      'Development',
      'UX/UI',
      'Data visualization'
    ],
    technologies: [
      'C#',
      '.NET 8',
      'WPF',
      'HelixToolkit',
      'Clipper2',
      'G-code',
      'Computational Geometry'
    ],
    icon: 'Printer'
  },
  {
    id: 'kinect-gesture-game',
    title: 'Kinect Gesture Game',
    type: 'Academic project',
    period: '2026',
    description:
      'An interactive game controlled through physical gestures, using Microsoft Kinect for body tracking and gesture recognition to enable controller-free interaction.',
    categories: [
      'Development',
      'Game development',
      'Interactive technology'
    ],
    technologies: [
      'C#',
      'WPF',
      '.NET Framework',
      'Microsoft Kinect',
      'Emgu CV',
      'Gesture Recognition'
    ],
    icon: 'PersonStanding'
  },
  {
    id: 'graph-editor',
    title: 'Graph Editor',
    type: 'Academic project',
    period: '2023 – 2024',
    description:
      'An interactive graph editing application supporting node and edge manipulation, GraphML import, graph visualization and shortest-path analysis using Dijkstra’s algorithm.',
    categories: [
      'Development',
      'Data visualization'
    ],
    technologies: [
      'C#',
      '.NET',
      'GraphML',
      'Graph Algorithms',
      'Dijkstra’s Algorithm'
    ],
    icon: 'Workflow'
  },
  {
    id: 'computer-graphics',
    title: '3D Open World',
    type: 'Academic project',
    period: '2024',
    description:
      'A 3D computer graphics project featuring terrain rendering, shaders, textured environments and interactive objects, with contributions to vegetation, animal models and scene interaction.',
    categories: [
      'Development',
      'Game development'
    ],
    technologies: [
      'C++',
      'OpenGL',
      'GLSL',
      '3D Rendering',
      'Computer Graphics'
    ],
    icon: 'Mountain'
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    type: 'Academic project',
    period: '2026',
    description:
      'A cross-platform mobile application for personal expense tracking, developed using Flutter and Dart.',
    categories: [
      'Development',
      'UX/UI'
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Mobile Development'
    ],
    icon: 'Wallet'
  },
  {
    id: 'compilers-project',
    title: 'Programming Language Interpreter',
    type: 'Academic project',
    period: '2025 – 2026',
    description:
      'An interpreter for a custom programming language, implementing lexical analysis, parsing, abstract syntax trees, expressions, control flow, arrays, dictionaries, tuples and optional types.',
    categories: [
      'Development',
      'Networking & systems'
    ],
    technologies: [
      'C++',
      'Flex',
      'Bison',
      'Lexical Analysis',
      'Parsing',
      'Abstract Syntax Trees'
    ],
    icon: 'Terminal'
  },
  {
    id: 'big-data-mining',
    title: 'Frequent Pattern Mining',
    type: 'Academic project',
    period: '2025',
    description:
      'A data mining project exploring frequent itemset discovery through the implementation and improvement of the Apriori algorithm and comparison with a naive approach.',
    categories: [
      'Development'
    ],
    technologies: [
      'Python',
      'Data Mining',
      'Apriori Algorithm',
      'Data Exploration'
    ],
    icon: 'Database'
  },
  {
    id: 'computer-networking',
    title: 'Computer Networking Projects',
    type: 'Academic project',
    period: '2024 – 2025',
    description:
      'A collection of networking applications including a multiplayer 2D game, DNS ad blocker, HTTP web server, interactive information server and UDP-based client-server communication.',
    categories: [
      'Development',
      'Networking & systems',
      'Game development'
    ],
    technologies: [
      'Python',
      'TCP/IP',
      'UDP',
      'HTTP',
      'DNS',
      'Socket Programming',
      'Multithreading'
    ],
    icon: 'Server'
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    type: 'Personal project',
    period: '2026',
    description:
      'A responsive personal portfolio designed and developed to showcase my academic, professional and personal projects, featuring animated backgrounds, interactive project filtering, smooth transitions and light and dark themes.',
    categories: [
      'Development',
      'UX/UI'
    ],
    technologies: [
      'Vue.js',
      'TypeScript',
      'Vite',
      'GSAP',
      'HTML',
      'CSS',
      'Lucide'
    ],
    icon: 'CodeXml',
    githubUrl: 'https://github.com/juttagilissen/portfolio'
  }
]