import { SUPPLIED_ASSETS } from './assets';

export const SITE_IDENTITY = {
  name: 'Poojya Rajvanshi',
  positioning: 'A little bit of art, a little bit of logic.',
  narrative: 'An artist at heart, a problem-solver by curiosity, and a builder through technology.',
  introText:
    'I am a Computer Science undergraduate exploring how visual design, UX thinking, and software engineering come together to make digital products clearer and more thoughtful.',
  location: 'Delhi, India',
  heroPortrait: {
    src: SUPPLIED_ASSETS.portraitCourtyardSeated,
    alt: 'Poojya Rajvanshi seated outdoors in a sculpture courtyard wearing a cream knit vest over a white collared shirt',
  },
};

export const ABOUT_DATA = {
  headline: 'Combining careful observation with practical product building.',
  paragraphs: [
    'Before writing code or laying out screens, I start by breaking down how someone actually moves through a task—removing friction, clarifying choices, and keeping interfaces calm.',
    'Currently pursuing a B.Tech in Computer Science and Engineering (Class of 2027), I pair full-stack and UI/UX projects with traditional illustration, 3D studies, and campus cultural design.',
  ],
  photo: {
    src: SUPPLIED_ASSETS.portraitSculptureProfile,
    alt: 'Poojya Rajvanshi observing a stone sculpture in an outdoor courtyard',
  },
  details: [
    {
      label: 'Education',
      title: 'B.Tech in Computer Science & Engineering',
      body: 'IMS Engineering College, Ghaziabad (Oct 2023 – Jun 2027) • CGPA 7.79/10',
      tone: 'lichen',
    },
    {
      label: 'Hackathons & Leadership',
      title: 'Team Problem-Solving & Campus Design',
      body: 'Smart India Hackathon 2025 National Finalist • Code for Bharat Hackathon (Top 15 of 300+ teams) • Creative Club Coordinator for events with 500+ attendees',
      tone: 'ballet',
    },
    {
      label: 'Credentials',
      title: 'Certifications & Virtual Experience',
      body: 'AWS Generative AI Virtual Internship (EduSkills Academy, 2026) • IBM Project Management Fundamentals (2026)',
      tone: 'chiffon',
    },
    {
      label: 'Approach',
      title: 'Clear, Structured & Iterative',
      body: 'I enjoy turning multi-step problems into straightforward workflows—starting with real questions, prototyping early, and keeping interfaces free of noise.',
      tone: 'cream',
    },
  ],
};

export const TOOLKIT_GROUPS = [
  {
    id: 'design',
    title: 'Design & Visual Craft',
    subtitle: 'Product design & visual creation',
    accent: 'camellia',
    items: [
      'Figma',
      'UI / UX Design',
      'Wireframing',
      'Prototyping',
      'Visual Design',
      '3D Modeling & Renders',
    ],
  },
  {
    id: 'technical-skills',
    title: 'Technical Skills',
    subtitle: 'Core languages & web foundations',
    accent: 'lichen',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Python',
      'Java',
      'SQL',
    ],
  },
  {
    id: 'learning',
    title: 'Learning & Exploring',
    subtitle: 'Tools and systems I am actively learning',
    accent: 'chiffon',
    items: [
      'Framer (Learning)',
      'Adobe XD (Learning)',
      'Google Material Design (Learning)',
      'React',
      'Design Systems',
    ],
  },
];

export const CASE_STUDIES = [
  {
    id: 'miora',
    title: 'Miora',
    subtitle: 'AI-Powered Emotional Wellbeing Platform',
    status: 'Working Prototype + UX Research',
    category: 'Product Design & Full-Stack ML',
    summary:
      'A five-module emotional wellbeing web app combining emotion-tagged journaling, mood-trend views, support recommendations, and helpline access—paired with early UX research on privacy clarity and user control.',
    role: 'End-to-End Designer & Developer',
    technologies: ['Python', 'Flask', 'scikit-learn (TF-IDF + Naive Bayes)', 'JavaScript', 'Chart.js'],
    problem:
      'People reflecting on personal thoughts often hesitate when a platform hides how data is handled, presents automated emotion labels as fixed verdicts, or displays mood trends without dates or plain-language context.',
    process:
      'Built a Flask API and NLP classifier across six emotions, then collected four asynchronous questionnaire responses (P01–P04) to identify key trust and usability gaps before refining the reflection flow.',
    outcome:
      'Defined four concrete UX improvements: pre-write data-handling notices, optional and correctable emotion estimates (“Change label” / “Skip analysis”), dated non-judgmental pattern charts, and explicit AI scope alongside verified helpline filters.',
    highlights: [
      'Five connected modules: Analyze, Journal, Mood Tracker, AI Assistant, and Help & Resources.',
      'Reframed emotion predictions as editable suggestions with an explicit Skip analysis option.',
      'Added clear assistant boundaries stating it is not a therapist, diagnosis service, or emergency tool.',
    ],
  },
  {
    id: 'mindstride',
    title: 'MindStride',
    subtitle: 'Integrated Learning & Wellbeing Web App',
    status: 'Functional Web App',
    category: 'Front-End & Workflow Design',
    summary:
      'A single-page student productivity web app that brings study planning, focus sessions, and structured wellness breaks together in one calm interface.',
    role: 'UI Design & Front-End Development',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Browser Local Storage'],
    problem:
      'Students often juggle separate timers, task lists, and break reminders across tabs—making it easy to lose focus or skip rest during long study blocks.',
    process:
      'Designed a unified single-page layout so planning, timing, and break cues sit side by side without context switching, persisting timer preferences directly in browser local storage.',
    outcome:
      'Delivered configurable Pomodoro, 50–10, and custom focus timers alongside hydration, eye-care, and movement reminders with zero sign-up friction.',
    highlights: [
      'Supports Pomodoro, 50–10 intervals, and custom session durations.',
      'Built-in hydration, eye-rest, and movement prompts between study blocks.',
      'Preferences persist automatically in browser localStorage.',
    ],
  },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'sketches', label: 'Sketches & Ink' },
  { id: 'paintings', label: 'Paintings & Crafts' },
  { id: 'studies-3d', label: '3D Studies' },
  { id: 'events', label: 'Campus & Event Design' },
];

export const GALLERY_WORKS = [
  {
    id: 'lion-fineliner',
    title: 'Patterned Lion',
    category: 'sketches',
    categoryLabel: 'Sketches & Ink',
    medium: 'Black fineliner ink on paper',
    src: SUPPLIED_ASSETS.sketchLionFineliner,
    alt: 'Detailed black fineliner ink drawing of a roaring lion head filled with leaf and geometric patterns, signed Poojya',
  },
  {
    id: 'flamingos-watercolor',
    title: 'Flamingos Among Palms',
    category: 'paintings',
    categoryLabel: 'Paintings & Crafts',
    medium: 'Watercolor on paper',
    src: SUPPLIED_ASSETS.artFlamingos,
    alt: 'Watercolor painting of pink flamingos surrounded by green palm fronds',
  },
  {
    id: 'shivaji-pencil',
    title: 'Chhatrapati Shivaji Maharaj',
    category: 'sketches',
    categoryLabel: 'Sketches & Ink',
    medium: 'Graphite pencil on paper',
    src: SUPPLIED_ASSETS.sketchShivaji,
    alt: 'Pencil profile portrait sketch of Chhatrapati Shivaji Maharaj',
  },
  {
    id: 'durga-canvas',
    title: 'Maa Durga',
    category: 'paintings',
    categoryLabel: 'Paintings & Crafts',
    medium: 'Acrylic on canvas',
    src: SUPPLIED_ASSETS.artDurgaCanvas,
    alt: 'Square canvas painting of Maa Durga in warm yellow, orange, and crimson tones',
  },
  {
    id: 'still-life-mug-book',
    title: 'Still Life — Cup, Book & Vase',
    category: 'paintings',
    categoryLabel: 'Paintings & Crafts',
    medium: 'Color study on paper',
    src: SUPPLIED_ASSETS.artStillLifeMugBook,
    alt: 'Painting of a white cup resting on a red book next to a brown vase against golden yellow arcs',
  },
  {
    id: 'painted-tote',
    title: 'Geometric Phases Tote',
    category: 'paintings',
    categoryLabel: 'Paintings & Crafts',
    medium: 'Fabric paint on canvas tote',
    src: SUPPLIED_ASSETS.artPaintedTote,
    alt: 'Natural canvas tote bag hand-painted with five geometric half-circle and dot shapes',
  },
  {
    id: 'dobby-sketch',
    title: 'Dobby',
    category: 'sketches',
    categoryLabel: 'Sketches & Ink',
    medium: 'Graphite pencil on paper',
    src: SUPPLIED_ASSETS.sketchDobby,
    alt: 'Pencil sketch of Dobby signed Poojya',
  },
  {
    id: 'amphora-study',
    title: 'Amphora Shading Study',
    category: 'sketches',
    categoryLabel: 'Sketches & Ink',
    medium: 'Graphite pencil on paper',
    src: SUPPLIED_ASSETS.sketchAmphora,
    alt: 'Pencil still life drawing of a two-handled amphora vase casting a shadow across a table',
  },
  {
    id: 'cube-window-3d',
    title: 'Rubik’s Cube — Daylight Study',
    category: 'studies-3d',
    categoryLabel: '3D Studies',
    medium: '3D render',
    src: SUPPLIED_ASSETS.renderCubeWindow,
    alt: '3D render of a Rubik’s cube resting on a glossy wooden table in front of tall glass doors',
  },
  {
    id: 'cube-studio-3d',
    title: 'Rubik’s Cube — Studio Lighting',
    category: 'studies-3d',
    categoryLabel: '3D Studies',
    medium: '3D render',
    src: SUPPLIED_ASSETS.renderCubeStudio,
    alt: '3D studio render of a Rubik’s cube on a wooden surface with softbox lights in the background',
  },
  {
    id: 'advitiya-logo',
    title: 'Advitiya Cultural Society Emblem',
    category: 'events',
    categoryLabel: 'Campus & Event Design',
    medium: 'Cultural society emblem',
    src: SUPPLIED_ASSETS.eventCulturalLogo,
    alt: 'Circular emblem for Advitiya Cultural Society at IMS Engineering College Ghaziabad',
  },
  {
    id: 'vibgyor-poster',
    title: 'VIBGYOR 2K25 — Nritya Tarang Invite',
    category: 'events',
    categoryLabel: 'Campus & Event Design',
    medium: 'Event invitation poster',
    src: SUPPLIED_ASSETS.eventVibgyorPoster,
    alt: 'Invitation poster for VIBGYOR 2K25 Nritya Tarang Group Dance event',
  },
];

export const CONTACT_DATA = {
  heading: 'Let’s connect & build something thoughtful.',
  subtext:
    'Open to UI/UX and product design internships, front-end engineering roles, and collaborative creative projects.',
  email: 'rajvanshipoojya@gmail.com',
  linkedin: 'https://www.linkedin.com/in/poojya-rajvanshi/',
  linkedinLabel: 'linkedin.com/in/poojya-rajvanshi',
  github: 'https://github.com/PoojyaRajvanshi',
  githubLabel: 'github.com/PoojyaRajvanshi',
  resumeUrl: '',
  resumePlaceholderNote: 'Add your hosted resume PDF link in src/data/portfolioData.js',
};
