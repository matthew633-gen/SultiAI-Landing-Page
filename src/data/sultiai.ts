/**
 * All landing-page content, synced with the current SultiAI product:
 * https://github.com/bbluey302-ui/SultiAI-Src
 *
 * The shipped product is a React + Vite web app (sultiai-app.onrender.com)
 * plus an Android WebView wrapper APK. Each block notes its source.
 */

export const LINKS = {
  web: 'https://sultiai-app.onrender.com',
  apk: 'https://drive.google.com/drive/folders/16jaaNaXca2DaS2OfO1IdtcGsHLtIZk5d?usp=sharing',
  github: 'https://github.com/bbluey302-ui/SultiAI-Src',
  license: 'https://github.com/Git-coder-err/SultiAI/blob/main/LICENSE',
  authors: 'https://github.com/Git-coder-err/SultiAI/blob/main/AUTHORS.md',
  aiService: 'https://github.com/Git-coder-err/SultiAI/tree/main/ai-service',
}

// app/build.gradle.kts
export const APP = {
  name: 'SultiAI',
  version: '1.0.0',
  androidPackage: 'com.aistudio.sultiai.jmcph',
  framework: 'React · Vite · Kotlin WebView',
  permissions: [
    { name: 'Microphone', why: 'Voice agents and real-time Live Translation' },
    { name: 'Camera', why: 'Scan & Translate OCR and AR cultural scenarios' },
    { name: 'Audio settings', why: 'Clear playback during voice sessions' },
    { name: 'File access', why: 'Photo uploads for image translation' },
  ],
}

// Landing hero taglines
export const TAGLINES = [
  'Learn Bisaya. Speak Confidently.',
  'AI-Powered Context-Aware Communication',
  'Speech → Context → Recommendation',
  'Built for Real-World Conversations',
  'Language Technology for Cultural Preservation',
]

// src/data/languageCatalog.ts → DIALECTS + sample PHRASES (cebuano / hiligaynon / waray)
export type DialectId = 'cebuano' | 'hiligaynon' | 'waray'
export const DIALECTS: { id: DialectId; name: string; tagline: string; code: string }[] = [
  { id: 'cebuano', name: 'Cebuano', tagline: 'Bisaya · Central Visayas', code: 'ceb' },
  { id: 'hiligaynon', name: 'Hiligaynon', tagline: 'Ilonggo · Western Visayas', code: 'hil' },
  { id: 'waray', name: 'Waray', tagline: 'Waray-Waray · Eastern Visayas', code: 'war' },
]

type Phrase = { bisaya: string; english: string; pronunciation: string }
export const PHRASES: Record<DialectId, Phrase[]> = {
  cebuano: [
    { bisaya: 'Maayong buntag', english: 'Good morning', pronunciation: 'ma-YA-yong bun-TAG' },
    { bisaya: 'Kumusta ka?', english: 'How are you?', pronunciation: 'koo-MOOS-ta ka' },
    { bisaya: 'Salamat kaayo', english: 'Thank you very much', pronunciation: 'sa-LA-mat ka-A-yo' },
    { bisaya: 'Palihug', english: 'Please', pronunciation: 'pa-LEE-hoog' },
    { bisaya: 'Asa ang ospital?', english: 'Where is the hospital?', pronunciation: 'A-sa ang os-pee-TAL' },
    { bisaya: 'Unsa imong pangalan?', english: 'What is your name?', pronunciation: 'OON-sa EE-mong pa-NGA-lan' },
    { bisaya: 'Ganahan ko ani', english: 'I like this', pronunciation: 'ga-NA-han ko A-ni' },
    { bisaya: 'Pila ang presyo?', english: 'How much is the price?', pronunciation: 'PEE-la ang PRES-yo' },
  ],
  hiligaynon: [
    { bisaya: 'Maayo nga aga', english: 'Good morning', pronunciation: 'ma-A-yo nga A-ga' },
    { bisaya: 'Kumusta ka?', english: 'How are you?', pronunciation: 'koo-MOOS-ta ka' },
    { bisaya: 'Salamat gid', english: 'Thank you very much', pronunciation: 'sa-LA-mat geed' },
    { bisaya: 'Palihog', english: 'Please', pronunciation: 'pa-LEE-hog' },
    { bisaya: 'Diin ang ospital?', english: 'Where is the hospital?', pronunciation: 'dee-IN ang os-pee-TAL' },
    { bisaya: 'Ano imo pangalan?', english: 'What is your name?', pronunciation: 'A-no EE-mo pa-NGA-lan' },
    { bisaya: 'Gusto ko sini', english: 'I like this', pronunciation: 'GOOS-to ko SEE-nee' },
    { bisaya: 'Pila ang presyo?', english: 'How much is the price?', pronunciation: 'PEE-la ang PRES-yo' },
  ],
  waray: [
    { bisaya: 'Maupay nga aga', english: 'Good morning', pronunciation: 'ma-OO-pay nga A-ga' },
    { bisaya: 'Kumusta ka?', english: 'How are you?', pronunciation: 'koo-MOOS-ta ka' },
    { bisaya: 'Salamat hin duro', english: 'Thank you very much', pronunciation: 'sa-LA-mat hin DOO-ro' },
    { bisaya: 'Palihog', english: 'Please', pronunciation: 'pa-LEE-hog' },
    { bisaya: 'Hain an ospital?', english: 'Where is the hospital?', pronunciation: 'ha-EEN an os-pee-TAL' },
    { bisaya: 'Ano imo ngaran?', english: 'What is your name?', pronunciation: 'A-no EE-mo NGA-ran' },
    { bisaya: 'Karuyag ko ini', english: 'I like this', pronunciation: 'ka-ROO-yag ko EE-nee' },
    { bisaya: 'Tagpila iton?', english: 'How much is that?', pronunciation: 'tag-PEE-la EE-ton' },
  ],
}

// Sulti AI hub → FEATURES
export const FEATURES = [
  { icon: 'bot', title: '5 AI Coaches', body: 'Jen (Bisaya), Mika (Filipino), Adam (interviews), GenTech (communication), and Kevin (everyday conversation) — each a specialist.' },
  { icon: 'mic', title: 'Voice Agents', body: 'Real-time speech-to-speech practice powered by Whisper speech recognition, with pronunciation feedback.' },
  { icon: 'languages', title: 'Live Translation', body: 'Real-time speech and text translation across 46 languages — 12 Philippine dialects plus worldwide.' },
  { icon: 'scan', title: 'Scan & Translate', body: 'Point your camera at signs, menus, and documents — OCR extracts the text and translates it instantly.' },
  { icon: 'route', title: 'Scenario Adventures', body: 'Story-driven Bisaya journeys through Davao — carinderias, markets, jeepneys, and Multicabs.' },
  { icon: 'trophy', title: 'XP, Streaks & Badges', body: 'Earn XP in lessons, voice, and scenarios. Keep streaks alive and unlock badges for every milestone.' },
  { icon: 'users', title: 'Community & Living Lexicon', body: 'Connect with fellow learners, share phrases, and help preserve heritage words for future generations.' },
  { icon: 'watch', title: 'Wearable Companion', body: 'Take SultiAI to your smartwatch — quick phrases, talk-to-AI, and translation right on your wrist.' },
] as const

// Core learning loop (concept unchanged in the new app)
export const CORE_LOOP = [
  { step: 'Speak', body: 'Talk in your own words — SultiAI listens through real-time speech recognition.' },
  { step: 'Analyze', body: 'Your speech becomes text so the meaning can be examined.' },
  { step: 'Understand', body: 'Intent and context are identified — not just individual words.' },
  { step: 'Recommend', body: 'Natural responses that fit the situation are suggested.' },
  { step: 'Respond', body: 'You reply with confidence, using guidance only as much as you need.' },
  { step: 'Learn', body: 'Every exchange becomes learning data that adapts to your progress.' },
]

export const JOURNEY = [
  'Translation Dependency',
  'Contextual Understanding',
  'Guided Communication',
  'Language Learning',
  'Conversational Confidence',
]

export const TRANSLATOR_FLOW = ['Word', 'Translation', 'Result']
export const SULTI_FLOW = ['Speech', 'Context', 'Intent', 'Situation', 'Recommendation', 'Learning', 'Confidence']
export const UNDERSTANDING = ['Context', 'Tone', 'Situation', 'Intent', 'Cultural meaning', 'Appropriate responses']

// Sulti AI hub → MODULES (12 tiles + promo card)
export const MODULES = [
  { title: 'AI Coach Hub', body: 'Chat with five specialized AI coaches' },
  { title: 'Voice Agents', body: 'Speech practice with live feedback' },
  { title: 'Live Translation', body: 'Real-time translate as you speak' },
  { title: 'Text Translator', body: '46 languages, text to text' },
  { title: 'Scan & Translate', body: 'OCR camera translation' },
  { title: 'Courses & Lessons', body: 'Structured Bisaya curriculum' },
  { title: 'Scenario Adventures', body: 'Davao story-driven roleplays' },
  { title: 'Flashcards', body: 'Review saved phrases' },
  { title: 'Pronunciation Lab', body: 'Check speech accuracy' },
  { title: 'Phrasebook', body: 'Essential Bisaya phrases' },
  { title: 'Community', body: 'Learn together, share phrases' },
  { title: 'Living Lexicon', body: 'Preserve heritage words' },
  { title: 'Wearable Companion', body: 'SultiAI on your smartwatch' },
]

// src/data/chatScenariosData.ts + scenarioAdventureData.ts → SITUATIONS
export const SITUATIONS = [
  { emoji: '👋', label: 'Introducing Yourself', desc: 'First conversations', roleplay: 'Meeting someone new and introducing yourself in Bisaya', level: 'beginner', color: '#14B8A6' },
  { emoji: '☕', label: 'Ordering at a Café', desc: 'Cafe roleplay', roleplay: 'Ordering drinks and snacks at a local café', level: 'beginner', color: '#F59E0B' },
  { emoji: '🛒', label: 'Shopping at a Market', desc: 'Bargaining practice', roleplay: 'Bargaining for fresh produce at the public market', level: 'beginner', color: '#10B981' },
  { emoji: '🍽️', label: 'Carinderia ni Nang Lita', desc: 'First visit', roleplay: 'Your first visit to a carinderia — ordering sulibongs and chatting with the cook', level: 'beginner', color: '#EC4899' },
  { emoji: '🍜', label: 'Karinderya ni Aling Nena', desc: 'First visit', roleplay: 'Navigating a neighborhood karinderya and ordering like a local', level: 'beginner', color: '#F97316' },
  { emoji: '🛵', label: 'Multicab to Matina', desc: 'Commuter journey', roleplay: 'Riding the Multicab across town and telling the driver your stop', level: 'intermediate', color: '#EF4444' },
  { emoji: '🚌', label: 'Jeepney Ride', desc: 'Commuter journey', roleplay: 'Riding the jeepney — fare, stops, and "Para!" like a pro', level: 'intermediate', color: '#8B5CF6' },
  { emoji: '🛍️', label: 'Hangyo at Bankerohan', desc: 'Market art', roleplay: 'The art of hangyo — bargaining with vendors at Bankerohan Market', level: 'intermediate', color: '#06B6D4' },
  { emoji: '🧭', label: 'Asking Directions', desc: 'Navigation', roleplay: 'Asking a local for directions to a nearby landmark', level: 'intermediate', color: '#6366F1' },
  { emoji: '💼', label: 'Mock BPO Interview', desc: 'Job interview', roleplay: 'A mock BPO call-center interview conducted partly in Bisaya', level: 'advanced', color: '#2563EB' },
  { emoji: '🖥️', label: 'IT Standup & Pitch', desc: 'Workplace', roleplay: 'Tech standup updates and a workplace pitch in clear Bisaya', level: 'advanced', color: '#64748B' },
  { emoji: '🗣️', label: 'Everyday Fluency', desc: 'Conversation clinic', roleplay: 'Casual conversation drills — particles, banter, and natural rhythm', level: 'intermediate', color: '#0EA5E9' },
]

// Places covered across lessons & scenarios
export const PLACES = ['🏫 Schools', '💼 Workplaces', '🚌 Public transportation', '🍽️ Restaurants & carinderias', '🏥 Hospitals & clinics', '🛍️ Markets', '🏙️ Cities across the Visayas & Mindanao']

// Sample starter chips (app quick actions)
export const STARTERS = ['Chat with a coach', 'Live translate', 'Scan & translate', 'Daily challenge', 'Voice practice']

// src/data/aiCoachesData.ts → VOICES (AI coaches)
export const VOICES = [
  { name: 'Sulti AI Jen', style: 'Bisaya Coach', personality: 'Patient, everyday Bisaya conversations' },
  { name: 'Sulti AI Mika', style: 'Filipino Coach', personality: 'Tagalog fluency and expressions' },
  { name: 'Sulti AI Adam', style: 'Interview Coach', personality: 'Mock interviews and professional speaking' },
  { name: 'Sulti AI GenTech', style: 'Communication Expert', personality: 'Workplace clarity and executive presence' },
  { name: 'Sulti AI Kevin', style: 'Conversation Partner', personality: 'Casual, real-world dialogue' },
]

// src/data/languageCatalog.ts → 12 Philippine + 34 worldwide entries
export const LANGUAGE_COUNT = 46
export const PHILIPPINE_LANGUAGE_COUNT = 12

// src/data/languageJourneyData.ts → Cebuano journey (9 levels)
export const LEVELS = [
  { label: 'Foundations', xp: 500, color: '#14B8A6' },
  { label: 'Everyday Words', xp: 600, color: '#10B981' },
  { label: 'Basic Conversations', xp: 700, color: '#F59E0B' },
  { label: 'Real-Life Situations', xp: 800, color: '#8B5CF6' },
  { label: 'Speaking & Pronunciation', xp: 900, color: '#EF4444' },
  { label: 'Grammar & Sentences', xp: 1000, color: '#6366F1' },
  { label: 'Culture & Context', xp: 1100, color: '#EC4899' },
  { label: 'Real Conversation', xp: 1200, color: '#06B6D4' },
  { label: 'Language Mastery', xp: 1500, color: '#14B8A6' },
]
export const XP_ACTIONS = [
  { action: 'Scenario adventure', xp: 30 },
  { action: 'Voice practice turn', xp: 25 },
  { action: 'Pronunciation check', xp: 25 },
  { action: 'Lesson completed', xp: 20 },
  { action: 'Listening exercise', xp: 15 },
  { action: 'Vocabulary review', xp: 15 },
  { action: 'Daily goal reached', xp: 50 },
  { action: 'Level challenge', xp: 100 },
  { action: 'Final assessment', xp: 250 },
]

// src/data/languageJourneyData.ts → badges
export const ACHIEVEMENTS = [
  { title: 'First Steps', body: 'Complete your first lessons' },
  { title: 'First Conversation', body: 'Finish the conversation level' },
  { title: '7-Day Speaker', body: 'Keep a 7-day learning streak' },
  { title: 'Good Listener', body: 'Complete listening challenges' },
  { title: 'Confident Speaker', body: 'Complete speaking levels' },
  { title: 'Word Collector', body: 'Build your vocabulary bank' },
  { title: 'Real World Ready', body: 'Finish scenario practice' },
  { title: 'Culture Explorer', body: 'Discover heritage words' },
  { title: 'Cebuano Starter', body: 'Finish Cebuano Level 01' },
  { title: 'Cebuano Explorer', body: 'Finish Cebuano Level 06' },
  { title: 'Cebuano Master', body: 'Finish all 9 levels & capstone' },
]

// server AI pipeline → ACOUSTIC_FEATURES renamed PROVIDERS
export const PROVIDERS = [
  { name: 'LLM chain', body: 'Every coach falls back across Groq (gpt-oss-120b), OpenRouter (Gemma), and Gemini — so replies keep flowing.' },
  { name: 'Whisper STT', body: 'Groq Whisper large-v3 transcribes your speech for voice agents, live translation, and pronunciation.' },
  { name: 'TTS voices', body: 'Natural text-to-speech brings every coach and translation to life.' },
  { name: 'Local NLP', body: 'Embeddings, an intent engine, and a local BERT model run on the server for fast, private intent detection.' },
]
export const AI_ENDPOINTS = [
  { method: 'POST', path: '/api/whisper', body: 'Speech-to-text transcription' },
  { method: 'POST', path: '/api/voice', body: 'Voice agent sessions' },
  { method: 'POST', path: '/api/tutor', body: 'AI coach conversations' },
  { method: 'POST', path: '/api/ar', body: 'Camera scenario recognition' },
  { method: 'GET', path: '/api/v1/lexicon', body: 'Living Lexicon (public API)' },
  { method: 'GET', path: '/api/health', body: 'Service health check' },
]

// AI conversation pipeline (real flow in the new app)
export const PIPELINE = [
  { name: 'Speech', body: 'Whisper transcribes what you say' },
  { name: 'Context', body: 'Intent engine + local BERT read the situation' },
  { name: 'Coach reply', body: 'Groq / OpenRouter / Gemini chain responds' },
  { name: 'Voice', body: 'TTS speaks the reply back' },
  { name: 'Translate', body: '46-language translation on demand' },
  { name: 'Learn', body: 'Progress, XP & streaks update' },
]

// package.json + server/package.json → STACK
export const STACK = [
  { layer: 'Web App', items: ['React 19', 'Vite', 'Tailwind CSS 4', 'TypeScript'] },
  { layer: 'Android App', items: ['Kotlin', 'WebView', 'GitHub Actions APK'] },
  { layer: 'Backend', items: ['Node.js', 'Express', 'TypeScript', 'Supabase Auth'] },
  { layer: 'AI Services', items: ['Groq', 'OpenRouter', 'Gemini', 'Whisper STT', 'TTS', 'Local BERT'] },
  { layer: 'Data', items: ['Drizzle ORM', 'SQLite / MySQL', 'Supabase'] },
  { layer: 'Extras', items: ['Tesseract.js OCR', 'WebSockets', 'Wearable companion'] },
]

// Local vs cloud AI (server/nlp runs locally; providers are cloud)
export const LOCAL_MODELS = [
  { model: 'Local BERT', size: 'On-server', purpose: 'Intent & context detection' },
  { model: 'Embeddings', size: 'On-server', purpose: 'Semantic matching for recommendations' },
  { model: 'Intent engine', size: 'On-server', purpose: 'Fast rule + model hybrid routing' },
]
export const CLOUD_MODELS = [
  { model: 'Groq', size: 'Cloud', purpose: 'gpt-oss-120b chat + Whisper large-v3 STT' },
  { model: 'OpenRouter', size: 'Cloud', purpose: 'Gemma fallback for every coach' },
  { model: 'Gemini', size: 'Cloud', purpose: 'gemini-3.8-flash final fallback' },
  { model: 'TTS', size: 'Cloud', purpose: 'Natural voice for coaches & translations' },
]

// Development roadmap — product is live; Play Store & iOS remain
export const PHASES = [
  { name: 'Capstone 1', body: 'Research, planning & system architecture', current: false },
  { name: 'Capstone 2', body: 'Development & implementation', current: false },
  { name: 'Capstone 3', body: 'Testing, deployment & polish', current: true },
  { name: 'Next release', body: 'Play Store launch & iOS app', current: false },
]

// AUTHORS.md → TEAM (roles per team credits)
export const TEAM = [
  { name: 'Kevin Albert A. Nisperos', role: 'Developer · Original concept' },
  { name: 'Genesis Diaz', role: 'Full Stack Developer' },
  { name: 'Jevan Adam Mulato', role: 'Developer' },
]
export const ADVISER = { name: 'Ryan N. Billera, LPT', role: 'Capstone Adviser' }
export const SCHOOL = 'Jose Maria College Foundation, Inc.'

export const FAQ = [
  {
    q: 'What is SultiAI?',
    a: 'SultiAI is an AI Language Companion for Context-Aware Communication. Beyond word-for-word translation, it pairs you with specialized AI coaches for Bisaya and Filipino, voice practice, live translation, and scenario adventures rooted in real Davao life — helping you become a confident speaker, not just a translator.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. SultiAI runs in any modern browser at sultiai-app.onrender.com — sign in and start learning instantly. There is also an Android APK if you prefer an app icon with camera and microphone access.',
  },
  {
    q: 'Which languages does it cover?',
    a: 'The language catalog covers 12 Philippine languages — Cebuano/Bisaya, Filipino/Tagalog, English, Hiligaynon, Ilocano, Bikol, Waray, Kapampangan, Pangasinan, Maranao, Tausug, and Maguindanaon — plus 34 worldwide languages for text, voice, and live translation.',
  },
  {
    q: 'How do I install the APK?',
    a: 'Tap “Download APK” to open the Google Drive folder, download the APK to your Android phone, then open it. If prompted, allow your browser or file manager to install unknown apps. The app installs as com.aistudio.sultiai.jmcph.',
  },
  {
    q: 'Why does the app ask for microphone and camera access?',
    a: 'The microphone powers voice agents, live translation, and pronunciation practice. The camera enables Scan & Translate OCR and AR cultural scenarios that label everyday objects.',
  },
  {
    q: 'Is SultiAI free?',
    a: 'Yes. Every account includes 5,000 AI tokens per month — enough for coach chats, voice practice, live translation, scanning, and all learning features. Tokens refresh monthly; no credit card required.',
  },
  {
    q: 'Is SultiAI open source?',
    a: 'Yes. SultiAI is a BSIT capstone project by Team 5 of Jose Maria College Foundation, Inc., released under the MIT License. The full source is on GitHub.',
  },
]
