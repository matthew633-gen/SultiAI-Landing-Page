/**
 * All landing-page content, taken from the original SultiAI repository:
 * https://github.com/Git-coder-err/SultiAI
 *
 * Each block notes the source file it comes from so it can be kept in sync.
 */

export const LINKS = {
  apk: 'https://drive.google.com/file/d/11bsbRbR-gXfPuGJyYFKerPOGE-0ims6p/view?usp=sharing',
  github: 'https://github.com/Git-coder-err/SultiAI',
  license: 'https://github.com/Git-coder-err/SultiAI/blob/main/LICENSE',
  authors: 'https://github.com/Git-coder-err/SultiAI/blob/main/AUTHORS.md',
  aiService: 'https://github.com/Git-coder-err/SultiAI/tree/main/ai-service',
}

// app.json
export const APP = {
  name: 'SultiAI',
  version: '1.0.0',
  androidPackage: 'com.sultiai.app',
  framework: 'Expo SDK 57 · React Native 0.86',
  permissions: [
    { name: 'Microphone', why: 'Voice conversations with your AI tutor' },
    { name: 'Camera', why: 'AR scenes that label everyday objects' },
    { name: 'Audio settings', why: 'Clear playback during voice sessions' },
    { name: 'Foreground media', why: 'Keeps tutor audio playing smoothly' },
  ],
}

// README.md — "Learn Bisaya. Speak Confidently." typing banner + intro
export const TAGLINES = [
  'Learn Bisaya. Speak Confidently.',
  'AI-Powered Context-Aware Communication',
  'Speech → Context → Recommendation',
  'Built for Real-World Conversations',
  'Language Technology for Cultural Preservation',
]

// src/utils/pronunciationPhrases.js → DIALECTS + PHRASES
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

// README.md → Features
export const FEATURES = [
  { icon: 'mic', title: 'Real-Time Speech Recognition', body: 'Convert spoken conversations into text using speech recognition technology.' },
  { icon: 'brain', title: 'Context Understanding', body: 'Analyze conversational intent and context rather than relying only on direct word translation.' },
  { icon: 'lightbulb', title: 'AI Response Suggestions', body: 'Provide natural response recommendations appropriate for the current situation.' },
  { icon: 'languages', title: 'Translation Support', body: 'Assist users in understanding unfamiliar words, phrases, and expressions.' },
  { icon: 'bot', title: 'AI Avatar Companion', body: 'An interactive AI companion designed to make language learning more engaging.' },
  { icon: 'sparkles', title: 'Personalized Learning', body: 'Adapt language assistance based on user progress and learning preferences.' },
  { icon: 'users', title: 'Community Learning', body: 'Support collaborative language learning and cultural exchange.' },
  { icon: 'trophy', title: 'Gamified Learning', body: 'Use XP, challenges, achievements, and progress tracking to encourage continued practice.' },
] as const

// README.md → Core Principle
export const CORE_LOOP = [
  { step: 'Speak', body: 'Talk in your own words — SultiAI listens through real-time speech recognition.' },
  { step: 'Analyze', body: 'Your speech becomes text so the meaning can be examined.' },
  { step: 'Understand', body: 'Intent and context are identified — not just individual words.' },
  { step: 'Recommend', body: 'Natural responses that fit the situation are suggested.' },
  { step: 'Respond', body: 'You reply with confidence, using guidance only as much as you need.' },
  { step: 'Learn', body: 'Every exchange becomes learning data that adapts to your progress.' },
]

// README.md → "The goal is to help users move from"
export const JOURNEY = [
  'Translation Dependency',
  'Contextual Understanding',
  'Guided Communication',
  'Language Learning',
  'Conversational Confidence',
]

// README.md → Why SultiAI?
export const TRANSLATOR_FLOW = ['Word', 'Translation', 'Result']
export const SULTI_FLOW = ['Speech', 'Context', 'Intent', 'Situation', 'Recommendation', 'Learning', 'Confidence']
export const UNDERSTANDING = ['Context', 'Tone', 'Situation', 'Intent', 'Cultural meaning', 'Appropriate responses']

// src/screens/LearnScreen.js → learning modules
export const MODULES = [
  { title: 'Voice Practice', body: 'Speak with SULTI voice' },
  { title: 'Scenario Practice', body: 'Roleplay real situations' },
  { title: 'Phrasebook', body: 'Essential Bisaya phrases' },
  { title: 'Flashcards', body: 'Review saved phrases' },
  { title: 'Pronunciation Lab', body: 'Check speech accuracy' },
  { title: 'Grammar', body: 'Cebuano sentence structure' },
  { title: 'Vocabulary Notebook', body: 'Master your word bank' },
  { title: 'Listening', body: 'Train your ear for Bisaya' },
  { title: 'Writing', body: 'Compose with confidence' },
  { title: 'Reading', body: 'Read & understand Bisaya' },
  { title: 'Sulti Switch', body: 'Bilingual thinking mode' },
  { title: 'Culture Notes', body: 'Understand Cebuano life' },
  { title: 'Review Center', body: 'Reinforce what you learned' },
]

// src/utils/situations.js → SITUATIONS
export const SITUATIONS = [
  { emoji: '👋', label: 'Greetings', desc: 'Meeting someone new', roleplay: 'Meeting a new friend and introducing yourself in Bisaya', level: 'beginner', color: '#14B8A6' },
  { emoji: '🛒', label: 'Market', desc: 'Buying at the market', roleplay: 'Bargaining at the local market for fresh produce', level: 'beginner', color: '#10B981' },
  { emoji: '🍽️', label: 'Restaurant', desc: 'Ordering food', roleplay: 'Ordering food at a restaurant in Cebu and asking for recommendations', level: 'beginner', color: '#F59E0B' },
  { emoji: '🧭', label: 'Directions', desc: 'Asking for directions', roleplay: 'Asking a local for directions to a nearby landmark', level: 'intermediate', color: '#8B5CF6' },
  { emoji: '🚌', label: 'Jeepney', desc: 'Riding jeepney', roleplay: 'Riding the jeepney, telling the driver where to stop, and paying fare', level: 'intermediate', color: '#EF4444' },
  { emoji: '🏥', label: 'Hospital', desc: 'Medical visits', roleplay: 'At the hospital explaining symptoms to a nurse or doctor', level: 'intermediate', color: '#06B6D4' },
  { emoji: '🚨', label: 'Emergency', desc: 'Emergency situations', roleplay: 'An emergency situation where you need to ask for help in Bisaya', level: 'intermediate', color: '#FF6B6B' },
  { emoji: '🤝', label: 'Friends', desc: 'Casual conversation', roleplay: 'Meeting new friends and having a casual chat', level: 'beginner', color: '#EC4899' },
  { emoji: '✈️', label: 'Travel', desc: 'Travel & tourism', roleplay: 'Traveling around Cebu as a tourist asking about places to visit', level: 'intermediate', color: '#2563EB' },
  { emoji: '💼', label: 'Interview', desc: 'Job interview', roleplay: 'A job interview conducted partly in Bisaya', level: 'advanced', color: '#6366F1' },
  { emoji: '📚', label: 'School', desc: 'Campus life', roleplay: 'Talking with a classmate or teacher at school in Bisaya', level: 'beginner', color: '#0EA5E9' },
  { emoji: '🏢', label: 'Workplace', desc: 'Office talk', roleplay: 'A short workplace conversation with a coworker in Bisaya', level: 'advanced', color: '#64748B' },
]

// README.md → real-world situations SultiAI supports
export const PLACES = ['🏫 Schools', '💼 Workplaces', '🚌 Public transportation', '🍽️ Restaurants', '🏥 Hospitals', '🏛️ Government offices', '🛍️ Everyday social interactions']

// src/utils/bisayaWords.js → POPULAR_STARTERS
export const STARTERS = ['Teach Greetings', 'Practice Pronunciation', 'Learn Numbers', 'Translate English', 'Daily Conversation']

// README.md → Character Voices
export const VOICES = [
  { name: 'Blessica', style: 'Warm female', personality: 'Friendly and approachable' },
  { name: 'Angel', style: 'Clear male', personality: 'Patient and supportive' },
  { name: 'Sultan', style: 'Authoritative male', personality: 'Confident and culturally grounded' },
  { name: 'Lola', style: 'Gentle female', personality: 'Wise and encouraging' },
]

// src/constants/xp.ts
export const LEVELS = [
  { label: 'Starter', xp: 0, color: '#3B82F6' },
  { label: 'Beginner', xp: 100, color: '#10B981' },
  { label: 'Intermediate', xp: 250, color: '#F59E0B' },
  { label: 'Advanced', xp: 500, color: '#EF4444' },
  { label: 'Expert', xp: 1000, color: '#8B5CF6' },
  { label: 'Master', xp: 2000, color: '#EC4899' },
  { label: 'Grandmaster', xp: 3500, color: '#06B6D4' },
  { label: 'Native-like', xp: 5000, color: '#14B8A6' },
]
export const XP_ACTIONS = [
  { action: 'Tutor lesson', xp: 20 },
  { action: 'Voice practice — learn', xp: 15 },
  { action: 'Start a roleplay', xp: 15 },
  { action: 'Voice practice — turn', xp: 10 },
  { action: 'AR scan', xp: 10 },
  { action: 'Whisper interaction', xp: 8 },
  { action: 'Tutor chat', xp: 5 },
  { action: 'Flashcard known', xp: 5 },
  { action: 'Save a phrase', xp: 5 },
]

// src/constants/achievements.ts
export const ACHIEVEMENTS = [
  { title: 'First Steps', body: 'Earn your first 100 XP' },
  { title: 'Century', body: 'Earn 1,000 XP' },
  { title: 'Dedicated', body: 'Earn 5,000 XP' },
  { title: 'Getting Started', body: 'Maintain a 3-day streak' },
  { title: 'Consistent', body: 'Maintain a 7-day streak' },
  { title: 'Unstoppable', body: 'Maintain a 30-day streak' },
  { title: 'Goal Crusher', body: 'Reach your daily XP goal' },
]

// ai-service/pronunciation.py + main.py
export const ACOUSTIC_FEATURES = [
  { name: 'MFCC', body: 'Mel-frequency cepstral coefficients capture the shape of each sound you make.' },
  { name: 'Pitch', body: 'Pitch mean and variation are tracked to check stress and intonation.' },
  { name: 'Formants', body: 'Vowel formants are measured with Praat (parselmouth) to compare vowel quality.' },
  { name: 'Energy', body: 'Energy consistency and speaking rate show rhythm and fluency.' },
  { name: 'DTW', body: 'Dynamic time warping aligns your recording with the target phrase before scoring.' },
]
export const AI_ENDPOINTS = [
  { method: 'GET', path: '/health', body: 'Service health check' },
  { method: 'POST', path: '/score', body: 'Audio + expected text → 0–100 score, feedback, phoneme breakdown, metrics' },
  { method: 'POST', path: '/phonemes', body: 'Bisaya text → phoneme sequence (ceb by default)' },
]

// README.md → AI Conversation Pipeline
export const PIPELINE = [
  { name: 'Whisper', body: 'Speech → Text' },
  { name: 'BERT', body: 'Intent + Context' },
  { name: 'Context Engine', body: 'Situation + Meaning' },
  { name: 'AI Recommendation', body: 'Response Suggestions' },
  { name: 'Translation / Explanation', body: 'Understand every word' },
  { name: 'Your Response', body: 'Becomes learning data' },
]

// README.md → Technology Stack
export const STACK = [
  { layer: 'Mobile', items: ['React Native', 'Expo', 'TypeScript'] },
  { layer: 'Web & Admin', items: ['React', 'Next.js', 'Tailwind CSS'] },
  { layer: 'API Gateway', items: ['Node.js', 'Express', 'TypeScript', 'JWT'] },
  { layer: 'AI Services', items: ['FastAPI', 'Whisper', 'BERT', 'librosa', 'Praat'] },
  { layer: 'Data', items: ['PostgreSQL', 'Supabase', 'Drizzle ORM'] },
  { layer: 'Cloud AI', items: ['Groq', 'xAI Voice Mode', 'ElevenLabs TTS'] },
]

// README.md → Local AI Mode
export const LOCAL_MODELS = [
  { model: 'TinyLlama 1.1B', size: '~600 MB', purpose: 'Local language responses' },
  { model: 'Whisper Tiny', size: '~300 MB', purpose: 'Speech-to-text' },
  { model: 'Windows TTS', size: 'Built-in', purpose: 'Local voice synthesis' },
]

// README.md → Development Status
export const PHASES = [
  { name: 'Capstone 1', body: 'Research, planning & system architecture', current: true },
  { name: 'Capstone 2', body: 'Development & implementation', current: false },
  { name: 'Capstone 3', body: 'Testing & deployment', current: false },
  { name: 'Final System', body: 'Released SultiAI', current: false },
]

// README.md → Contributors / Adviser, AUTHORS.md
export const TEAM = [
  { name: 'Kevin Albert A. Nisperos', role: 'Developer · Original concept' },
  { name: 'Genesis Diaz', role: 'Developer' },
  { name: 'Jevan Adam Mulato', role: 'Developer' },
]
export const ADVISER = { name: 'Ryan N. Billera, LPT', role: 'Capstone Adviser' }
export const SCHOOL = 'Jose Maria College Foundation, Inc.'

export const FAQ = [
  {
    q: 'What is SultiAI?',
    a: 'SultiAI is an AI Language Companion for Context-Aware Communication. Unlike traditional translation apps that simply convert words, it understands conversational context and helps you choose appropriate responses — so you gradually become a more independent, confident speaker.',
  },
  {
    q: 'Which languages does it cover?',
    a: 'Three Visayan languages: Cebuano (Bisaya · Central Visayas), Hiligaynon (Ilonggo · Western Visayas), and Waray (Waray-Waray · Eastern Visayas). Each has its own phrases and pronunciation guides in the app.',
  },
  {
    q: 'How do I install the APK?',
    a: 'Tap “Download APK” to open the file on Google Drive, then download it to your Android phone. Open the downloaded file and, if prompted, allow your browser or file manager to install unknown apps. The app installs as com.sultiai.app.',
  },
  {
    q: 'Why does the app ask for microphone and camera access?',
    a: 'The microphone is used for voice conversations with your AI tutor and pronunciation practice. The camera powers AR scenes that help you learn Bisaya words for objects around you.',
  },
  {
    q: 'How does pronunciation scoring work?',
    a: 'The SultiAI Python AI service extracts MFCC, pitch, formant, and energy features from your recording, aligns it with the target phrase using dynamic time warping, and compares phonemes to produce a 0–100 score with tips.',
  },
  {
    q: 'Is SultiAI open source?',
    a: 'Yes. SultiAI is a BSIT capstone project by Team 5 of Jose Maria College Foundation, Inc., released under the MIT License. The full source is on GitHub.',
  },
]
