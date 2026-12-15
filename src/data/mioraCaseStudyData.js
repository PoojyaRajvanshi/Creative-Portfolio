export const MIORA_PROTOTYPE_URL = 'https://stitch.google.com/projects/7158787214065270516';

export const MIORA_HERO = {
  title: 'Miora',
  tagline: 'A little space to feel.',
  category: 'UX/UI Design | Product Design | UX Research | AI-assisted Prototyping',
  role: 'UX/UI Designer, UX Researcher & Product Builder',
  tools: ['FigJam', 'Figma', 'Google Stitch (AI-assisted UI prototyping)', 'Python & Flask (6-class NLP classifier)'],
  previewSrc: '/Miora-images/landing_page.html',
  overviewSummary:
    'An emotional well-being and self-reflection platform that helps users journal privately, optionally explore emotion predictions, understand emotional patterns over time, and discover supportive resources.',
};

export const MIORA_OVERVIEW = {
  whatItIs:
    'Miora is an emotional well-being and self-reflection web platform built around a calm, illustrated-journal metaphor. It brings together private journaling, optional emotion prediction, longitudinal mood pattern visualisations, a supportive AI reflection companion (Solvea), consent-gated therapist discovery, and immediate helpline access.',
  problem:
    'Many emotional tracking tools feel generic, sterile, or fragmented across disconnected tabs. Users often hesitate to open up when they are unsure how private their writing is, when AI predictions appear without explanation or context, or when mood charts judge feelings instead of helping people notice gentle patterns.',
  objectives: [
    'Create an emotionally welcoming, tactile paper-inspired space where writing feels calm and unhurried.',
    'Connect journaling, optional emotion analysis, pattern visualisations, and support into one clear user journey.',
    'Make AI assistance transparent—framing emotion predictions as optional estimates rather than clinical diagnoses.',
    'Ensure user autonomy and privacy by keeping journal saving independent and gating therapist access behind explicit consent.',
  ],
  contributions: [
    {
      label: 'My Research & Product Decisions',
      text: 'Conducted the exploratory 6-respondent questionnaire, synthesized pain points (P01–P06), defined the persona (Priyanka), mapped scenarios, user journey, information architecture, visual moodboard, nine-emotion colour identity, typography pairing, and privacy/consent boundaries.',
    },
    {
      label: 'AI-Assisted Initial Prototyping',
      text: 'Used Google Stitch to accelerate initial HTML/UI screen generation across the eight core views, guided directly by my FigJam flows, design system tokens, and content hierarchy.',
    },
    {
      label: 'Existing ML Classifier Foundation',
      text: 'Distinguished the existing Python/Flask six-class emotion classifier (Joy, Sadness, Anger, Fear, Love, Surprise) from the broader nine-emotion visual identity.',
    },
  ],
};

export const MIORA_RESEARCH = {
  screenshot: {
    src: '/Miora-images/FigJam-screenshots/1-research&insights.png',
    alt: 'FigJam board showing Miora exploratory research overview, numerical and qualitative findings, pain points P01 to P06, and design opportunities 01 to 07',
    caption: 'FigJam Research & Insights Board — Exploratory product discovery survey (6 respondents).',
  },
  approach:
    'An exploratory online questionnaire / product discovery survey was conducted with 6 respondents (primarily college students and young adults) to understand expectations, friction points, and trust concerns around an emotional well-being platform.',
  areaRatings: [
    { area: 'Mood Tracker', score: '4 / 5' },
    { area: 'Navigation', score: '3.8 / 5' },
    { area: 'Assistant Responses', score: '3.8 / 5' },
    { area: 'Emotion Analysis', score: '3.7 / 5' },
    { area: 'Visual Design', score: '3.3 / 5' },
  ],
  qualitativeThemes: [
    'The interface felt generic and did not create a soothing emotional-support experience.',
    'Navigation felt like exploring separate website tabs rather than following a meaningful user journey.',
    'Assistant responses should be more relevant to the user’s input and situation.',
    'Users raised concerns about personal data, third-party sharing, deletion, and transparency.',
    'Some features were initially confusing, and users wanted a more understandable experience.',
  ],
  painPoints: [
    { code: 'P01', text: 'The interface does not feel emotionally welcoming.' },
    { code: 'P02', text: 'Users find it difficult to navigate between separate features.' },
    { code: 'P03', text: 'The purpose of certain features is not immediately clear.' },
    { code: 'P04', text: 'Assistant responses may not feel sufficiently relevant.' },
    { code: 'P05', text: 'Users need greater transparency and control over personal data.' },
    { code: 'P06', text: 'Users need understandable emotion results rather than unexplained AI predictions.' },
  ],
  opportunities: [
    { code: '01', area: 'Landing page', text: 'Create a clear introduction to Miora, its purpose, logo, and visual identity.' },
    { code: '02', area: 'Journal page', text: 'Make the virtual diary experience welcoming, easy to write in, and easy to save.' },
    { code: '03', area: 'Emotion analysis', text: 'Let users analyse their journal text and understand the model’s prediction.' },
    { code: '04', area: 'Visualisation page', text: 'Improve weekly, monthly, and yearly emotional trend visualisations.' },
    { code: '05', area: 'Solvea assistant', text: 'Make the assistant experience more relevant, supportive, and transparent about its limitations.' },
    { code: '06', area: 'Therapist page', text: 'Provide a professional connection experience with clear consent before sharing daily emotion logs.' },
    { code: '07', area: 'Help page', text: 'Make helplines and immediate support resources easy to find from the footer and relevant screens.' },
  ],
};

export const MIORA_PERSONA = {
  screenshot: {
    src: '/Miora-images/FigJam-screenshots/2-user_persona.png',
    alt: 'FigJam user persona board for Priyanka, 21, College Student, showing goals, pain points, needs, motivations, and quote',
    caption: 'FigJam User Persona — Priyanka, 21 | College Student.',
  },
  name: 'Priyanka',
  meta: '21 | College Student',
  quote: '“Sometimes I want to understand what I’m feeling, but I don’t know where to start.”',
  bio: 'Priyanka is a college student balancing academics, career preparation, and personal responsibilities. She regularly uses digital platforms but finds it difficult to consistently understand and express her emotions.',
  goals: [
    'Express feelings through private journaling.',
    'Understand emotional patterns over time.',
    'Identify emotions through written reflections.',
    'Access helpful support when needed.',
  ],
  frustrations: [
    'Finds it difficult to describe complicated emotions.',
    'Sometimes doesn’t know where to begin when journaling.',
    'Finds generic digital experiences less engaging.',
    'Wants emotional insights to be understandable.',
    'Has concerns about privacy and personal information.',
  ],
  needs: [
    'An inviting virtual journal.',
    'Simple emotion analysis.',
    'Clear weekly, monthly, and yearly visualisations.',
    'Relevant and supportive assistant interactions.',
    'Transparent privacy controls and professional support options.',
  ],
  motivations: [
    'Wants to become more emotionally self-aware.',
    'Wants a consistent reflection habit.',
    'Wants to understand changes in her feelings.',
    'Wants support without feeling judged.',
  ],
};

export const MIORA_SCENARIO_JOURNEY = {
  scenarioScreenshot: {
    src: '/Miora-images/FigJam-screenshots/3-userscenario.png',
    alt: 'FigJam user scenario overview board for A Day with Miora',
    caption: 'Scenario Overview — “A Day with Miora” framing Priyanka’s context, trigger, goal, and entry point.',
  },
  timelineScreenshot: {
    src: '/Miora-images/FigJam-screenshots/4-scenariotimeline.png',
    alt: 'FigJam 7-stage scenario timeline from Landing Page through Journal, Emotion Analysis, Visualisation, Solvea, Therapist, and Help & Resources',
    caption: 'Scenario Timeline — Step-by-step situation, user action, and expectation across 7 touchpoints.',
  },
  expectationsScreenshot: {
    src: '/Miora-images/FigJam-screenshots/5-user_expect.png',
    alt: 'FigJam user expectations, assumptions and considerations, and expected outcome board',
    caption: 'User Expectations & Consent Assumptions — Mapping needs to outcomes and explicit permission boundaries.',
  },
  steps: [
    { step: '01', name: 'Landing Page', summary: 'Understands Miora’s purpose and enters a welcoming reflection space.' },
    { step: '02', name: 'Journal', summary: 'Writes freely in a distraction-free diary and saves her entry privately.' },
    { step: '03', name: 'Emotion Analysis', summary: 'Optionally analyses her text to inspect the trained model’s estimate and explanation.' },
    { step: '04', name: 'Visualisation', summary: 'Explores daily, weekly, monthly, or yearly emotional trends if desired.' },
    { step: '05', name: 'Solvea — AI Assistant', summary: 'Chats with Solvea for supportive, non-clinical reflection suggestions.' },
    { step: '06', name: 'Therapist', summary: 'Explores professional options with explicit control over which records are shared.' },
    { step: '07', name: 'Help & Resources', summary: 'Accesses verified helplines, emergency contacts, and support directories at any time.' },
  ],
};

export const MIORA_ARCHITECTURE = {
  screenshot: {
    src: '/Miora-images/FigJam-screenshots/6-User_fow.png',
    alt: 'FigJam product architecture mind-map and detailed user flow diagram for Miora',
    caption: 'Product Information Architecture (left) and Detailed User Flow (right).',
  },
  pillars: [
    {
      title: 'Entry & Authentication',
      desc: 'Landing Page introduces Miora’s identity and routes into Sign Up / Log In before opening the personal Journal Hub.',
    },
    {
      title: 'Journal Hub & Entry Workspace',
      desc: 'Primary workspace to write, edit, and save entries. Saving a reflection never forces AI analysis.',
    },
    {
      title: 'Optional Emotion Analysis',
      desc: 'Runs on demand to present the six-class prediction, confidence context, and plain-language explanation.',
    },
    {
      title: 'Explore Destinations',
      desc: 'From saved reflections, users branch flexibly into Visualisation, Solvea, Therapist (consent-gated), or global Help & Resources.',
    },
  ],
};

export const MIORA_EMOTIONS = [
  { name: 'Joy', hex: '#FFF435', darkText: true, role: 'Warmth, gratitude, lightness' },
  { name: 'Anger', hex: '#FE0211', darkText: false, role: 'Frustration, tension, heat' },
  { name: 'Anxiety', hex: '#F4B16B', darkText: true, role: 'Restlessness, uncertainty' },
  { name: 'Disgust', hex: '#2DA75E', darkText: false, role: 'Aversion, boundary signals' },
  { name: 'Envy', hex: '#8EE6D8', darkText: true, role: 'Comparison, longing' },
  { name: 'Sadness', hex: '#79B2E9', darkText: true, role: 'Heaviness, quiet grief' },
  { name: 'Ennui', hex: '#DD7CFF', darkText: true, role: 'Fatigue, numbness, drift' },
  { name: 'Fear', hex: '#BDADD4', darkText: true, role: 'Apprehension, caution' },
  { name: 'Embarrassment', hex: '#FFA6DC', darkText: true, role: 'Vulnerability, self-consciousness' },
];

export const MIORA_CLASSIFIER_CLASSES = ['Joy', 'Sadness', 'Anger', 'Fear', 'Love', 'Surprise'];

export const MIORA_MOODBOARD = {
  screenshot: {
    src: '/Miora-images/FigJam-screenshots/7-moodboard.png',
    alt: 'FigJam visual design direction board showing moodboard inspirations, Fraunces, DM Sans and Caveat typography, and interface references',
    caption: 'FigJam Visual Design Direction — Moodboard, typography pairing, and reference exploration.',
  },
};

export const MIORA_DESIGN_SYSTEM = {
  surfaces: [
    { token: 'surface', name: 'Ivory Paper', hex: '#FAF9F6', darkText: true },
    { token: 'primary', name: 'Deep Cocoa Ink', hex: '#493D40', darkText: false },
    { token: 'surface-container-low', name: 'Warm Cream', hex: '#F5F3EE', darkText: true },
    { token: 'primary-container', name: 'Blush Note', hex: '#F1DEE2', darkText: true },
    { token: 'outline-variant', name: 'Sketch Outline', hex: '#D4C2C6', darkText: true },
  ],
  typography: [
    {
      role: 'Display & Headings',
      family: 'Fraunces',
      sample: 'A little space to feel.',
      meta: '44px / 32px / 24px • Expressive editorial serif',
      className: 'miora-font-display',
    },
    {
      role: 'Interface & Body Copy',
      family: 'DM Sans',
      sample: 'Write freely at your own pace. Save first, analyse only if you want to.',
      meta: '18px / 16px / 14px • Calm, legible sans-serif',
      className: 'miora-font-body',
    },
    {
      role: 'Handwritten Accents',
      family: 'Caveat',
      sample: 'Take a breath. You are doing better than you think.',
      meta: '22px • Used sparingly for margin notes',
      className: 'miora-font-hand',
    },
  ],
};

export const MIORA_UI_SCREENS = [
  {
    id: 'landing',
    number: '01',
    title: 'Landing Page',
    src: '/Miora-images/landing_page.html',
    purpose: 'Introduces Miora’s calm editorial aesthetic, interactive nine-emotion wheel, privacy promise, and entry into the journal.',
  },
  {
    id: 'journal-home',
    number: '02',
    title: 'Journal Home',
    src: '/Miora-images/journal_home.html',
    purpose: 'Acts as the welcoming reflection hub displaying recent entries, gentle writing prompts, and quick paths into analysis or trends.',
  },
  {
    id: 'journal-entry',
    number: '03',
    title: 'Journal Entry',
    src: '/Miora-images/journal_entry.html',
    purpose: 'Provides a distraction-free writing canvas where saving a private entry stays completely independent from optional AI emotion analysis.',
  },
  {
    id: 'emotion-analysis',
    number: '04',
    title: 'Emotion Analysis',
    src: '/Miora-images/emotion_analysis.html',
    purpose: 'Presents the six-class classifier estimate transparently with plain-language context and non-diagnostic framing.',
  },
  {
    id: 'visualisation',
    number: '05',
    title: 'Visualisation',
    src: '/Miora-images/visualisation.html',
    purpose: 'Displays daily, weekly, monthly, and yearly emotional patterns using accessible colour + label pairings.',
  },
  {
    id: 'solvea',
    number: '06',
    title: 'Solvea',
    src: '/Miora-images/solvea.html',
    purpose: 'Conversational reflection companion offering supportive prompts while visibly communicating that it is not a therapist or diagnostic service.',
  },
  {
    id: 'therapist',
    number: '07',
    title: 'Therapist',
    src: '/Miora-images/therapist.html',
    purpose: 'Connects users with professional support options with explicit, revocable consent controls before sharing any journal records.',
  },
  {
    id: 'help-resources',
    number: '08',
    title: 'Help & Resources',
    src: '/Miora-images/help_resources.html',
    purpose: 'Ensures verified helplines, crisis lines, and grounding support remain easy to reach from anywhere in the product.',
  },
];

export const MIORA_REFLECTION = {
  challenges: [
    'Balancing an expressive, storybook aesthetic inspired by emotion-colour associations without sliding into a juvenile or cluttered visual tone.',
    'Translating technical constraints—specifically a six-class NLP model alongside a nine-emotion visual identity—honestly in the UI without overpromising.',
    'Designing gentle guardrails around AI companionship and therapist record sharing so privacy feels concrete rather than buried in policy text.',
  ],
  researchDecisions: [
    'Added a welcoming Landing Page and interactive Emotion Wheel to address P01 (generic, non-soothing first impression).',
    'Unified the Journal Hub and persistent navigation to resolve P02 and P03 (disconnected tabs and unclear feature roles).',
    'Separated entry saving from optional Emotion Analysis and added clear model explanations to directly address P05 and P06.',
    'Elevated Help & Resources into global navigation and gated Therapist record sharing behind explicit consent.',
  ],
  learned: [
    'Exploratory research with even a small group quickly surfaces trust and clarity gaps that visual polish alone cannot hide.',
    'Using AI-assisted tools like Google Stitch works best when anchored by strong FigJam flows, explicit tokens, and strict product accuracy rules.',
    'In mental well-being interfaces, restraint, plain language, and consent boundaries are core UX features.',
  ],
  limitations: [
    'Usability testing on the refined eight-screen prototype has not yet been completed; current insights come solely from the initial 6-respondent exploratory questionnaire.',
    'The existing trained NLP model classifies six emotion classes (Joy, Sadness, Anger, Fear, Love, Surprise), whereas the visual identity depicts nine emotion categories.',
    'The Google Stitch exports represent front-end prototype screens and are not yet wired to a production database or live therapist booking backend.',
  ],
  future: [
    'Run task-based usability testing sessions with students to validate the end-to-end Journal → Emotion Analysis → Visualisation flow.',
    'Expand or fine-tune the emotion classifier and calibration messaging while keeping predictions strictly framed as non-diagnostic.',
    'Connect the React/HTML interface to encrypted user-controlled storage and verified regional helpline directories.',
  ],
};
