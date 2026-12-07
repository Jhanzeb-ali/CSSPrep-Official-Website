export const CONVERSION_LINKS = {
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.cssprep.velacore',
  directApkUrl: 'https://pub-b7c50d1d9f9b4e8b969f4e98218575f4.r2.dev/APK%20Files/CSSPrep-v1.3.0.apk',
  apkVersion: '1.3.0',
  apkSize: '10.9 MB',
  whatsappUrl: 'https://wa.me/923340508342',
  whatsappDisplay: '0334-0508342',
  supportEmail: 'jhanzebalihk110@gmail.com',
} as const;

export interface TrustMetric {
  value: string;
  label: string;
  detail: string;
}

export const TRUST_METRICS: TrustMetric[] = [
  {
    value: '12+ Subjects',
    label: 'FPSC Syllabus Tracked',
    detail: 'Compulsory 600 & Optional 600 marks mapped topic by topic',
  },
  {
    value: '2016–2026',
    label: 'Solved Written Papers',
    detail: 'Structured outlines, examiner notes & offline PDFs',
  },
  {
    value: '10,000+ MCQs',
    label: '2022–2026 MPT & Topic Bank',
    detail: 'Official 200-MCQ timed simulators plus subject & topic practice banks',
  },
  {
    value: '14 AI Modes',
    label: 'Gemini CSS Mentor',
    detail: 'Essay grading, viva voce panel, Socratic drills & PDF/Image AI',
  },
  {
    value: '50 Ranks',
    label: 'Aspirant to CSP Vanguard',
    detail: '0 XP to 65,500 XP progression with 19 milestone badges',
  },
];

export interface EcosystemTab {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  screenshot: string;
  screenshotAlt: string;
  highlights: string[];
}

export const ECOSYSTEM_TABS: EcosystemTab[] = [
  {
    id: 'syllabus',
    label: 'Syllabus Mastery',
    shortLabel: 'Syllabus',
    title: 'FPSC CSS Syllabus Mastery Tracker',
    subtitle:
      'Every compulsory paper and optional subject group organized into trackable study milestones with an official FPSC PDF syllabus viewer built right in.',
    screenshot: '/assets/cssprep/cssprep-feature-card.png',
    screenshotAlt: 'CSSPrep official FPSC syllabus PDF reader and multi-screen ecosystem',
    highlights: [
      'Complete breakdown of all 6 Compulsory papers (600 marks) and Optional Groups I–VII',
      'Topic-by-topic progress states: Not Started, In Progress, and Mastered',
      'Subject weightage progress bars and instant jump-to-section FPSC PDF reader',
    ],
  },
  {
    id: 'mpt',
    label: 'MPT & MCQ Bank',
    shortLabel: 'MPT & MCQs',
    title: 'Timed MPT Exam Simulator & Topic MCQ Bank',
    subtitle:
      'Practice subject-wise across 9 MPT domains or sit full 200-MCQ / 200-minute FPSC screening simulations with instant OMR navigation and accuracy diagnostics.',
    screenshot: '/assets/cssprep/cssprep-mcq-simulator.png',
    screenshotAlt: 'CSSPrep MPT and subject-wise MCQ practice screen',
    highlights: [
      '10,000+ MCQs including Official 2022, 2023, 2024, 2025 & 2026 MPT Solved Papers',
      '9 subject banks: English, Urdu, Islamic Studies, Civics & Ethics, General Abilities, GK, Everyday Science, Current Affairs & Pakistan Affairs',
      'Live OMR question palette, timer alerts, and option-by-option explanations',
    ],
  },
  {
    id: 'past-papers',
    label: 'Past Papers (2016–2026)',
    shortLabel: 'Past Papers',
    title: 'Solved CSS Written Past Papers (2016–2026)',
    subtitle:
      'Move past bare question dumps. Study real FPSC written questions with structured outlines, examiner comments, statistics, academic citations, and downloadable PDFs.',
    screenshot: '/assets/cssprep/cssprep-past-papers.png',
    screenshotAlt: 'CSSPrep solved written past papers library 2016 to 2026',
    highlights: [
      '11 years of FPSC CSS Compulsory & Optional written papers (2016–2026)',
      'Solved answer outlines backed by case studies, verified statistics & academic references',
      'Examiner report insights, recommended reading lists, and offline A4 PDF access',
    ],
  },
  {
    id: 'essay',
    label: 'Essay & AI Rubric',
    shortLabel: 'Essays',
    title: 'English Essay Vault & 7-Dimension AI Evaluator',
    subtitle:
      'Master CSS Essay writing with 25+ curated model dossiers and an AI evaluator calibrated against the 7 official FPSC assessment criteria.',
    screenshot: '/assets/cssprep/cssprep-essay-vault.png',
    screenshotAlt: 'CSSPrep English Essay topic outlines and thesis statement vault',
    highlights: [
      '25+ full CSS-standard essay dossiers with thesis statements, outlines & ~2,500-word models',
      'AI Evaluator scores essays across 7 official FPSC rubric dimensions with pass-band estimates',
      'Theme filters: Governance & Democracy, Economy, Education, Climate Change & Gender',
    ],
  },
  {
    id: 'dawn-vocab',
    label: 'Dawn & GRE Vocab',
    shortLabel: 'News & Vocab',
    title: 'Daily Dawn Editorial Analysis & GRE Vocabulary',
    subtitle:
      'Convert daily Dawn and Express Tribune editorials into structured CSS arguments, paired with interactive GRE flip-card vocabulary decks.',
    screenshot: '/assets/cssprep/cssprep-dawn-news.png',
    screenshotAlt: 'CSSPrep daily Dawn editorial analysis and CSS subject mapping screen',
    highlights: [
      'Daily Dawn editorial summaries mapped directly to Essay, Current Affairs & Pakistan Affairs',
      'Key policy statistics, institutional takeaways, and bookmarkable argument archives',
      'Interactive GRE vocabulary flip cards, daily word lists, and retention quizzes',
    ],
  },
  {
    id: 'planner',
    label: 'Planner & PKT Streaks',
    shortLabel: 'Planner',
    title: 'Smart Study Planner & PKT Daily Streak Engine',
    subtitle:
      'Structure your daily CSS hours with a built-in focus timer, missed-task recovery, and smart Pakistan Standard Time streak alerts.',
    screenshot: '/assets/cssprep/cssprep-study-planner.png',
    screenshotAlt: 'CSSPrep smart study planner and daily target progress screen',
    highlights: [
      'Auto-generated and custom daily study timetables with integrated focus session timer',
      'Missed-task recovery reshuffles pending syllabus topics without breaking momentum',
      'PKT Streak Guard: smart alerts at 8:00 PM, 11:00 PM & 11:50 PM (silent once daily target is met)',
    ],
  },
];

export const COMPULSORY_SUBJECTS = [
  { code: 'ENG-101', name: 'English Essay', marks: 100, topics: 12, status: 'Rubric & Dossiers' },
  { code: 'ENG-102', name: 'English (Precis & Composition)', marks: 100, topics: 16, status: 'Grammar & Precis Lab' },
  { code: 'GK-I', name: 'General Science & Ability', marks: 100, topics: 24, status: 'Quantitative + Science' },
  { code: 'GK-II', name: 'Current Affairs', marks: 100, topics: 18, status: 'Dawn Briefs Mapped' },
  { code: 'GK-III', name: 'Pakistan Affairs', marks: 100, topics: 20, status: '1857–2026 Timeline' },
  { code: 'ISL-106', name: 'Islamic Studies / Comparative Religions', marks: 100, topics: 15, status: 'Quranic & Hadith Refs' },
];

export const OPTIONAL_GROUPS = [
  { group: 'Group I', marks: '200 Marks', subjects: 'Accountancy & Auditing, Economics, Computer Science, Political Science, International Relations' },
  { group: 'Group II', marks: '200 / 100 Marks', subjects: 'Physics, Chemistry, Applied Mathematics, Pure Mathematics, Statistics, Geology' },
  { group: 'Group III', marks: '100 Marks', subjects: 'Business Administration, Public Administration, Governance & Public Policies, Town Planning' },
  { group: 'Group IV', marks: '100 Marks', subjects: 'History of Pakistan & India, Islamic History & Culture, British History, European History, History of USA' },
  { group: 'Group V', marks: '100 Marks', subjects: 'Gender Studies, Environmental Sciences, Agriculture & Forestry, Botany, Zoology, English Literature, Urdu Literature' },
  { group: 'Group VI', marks: '100 Marks', subjects: 'Law, Constitutional Law, International Law, Muslim Law & Jurisprudence, Mercantile Law, Criminology, Philosophy' },
  { group: 'Group VII', marks: '100 Marks', subjects: 'Journalism & Mass Communication, Psychology, Geography, Sociology, Anthropology, Punjabi, Sindhi, Pashto, Balochi, Persian, Arabic' },
];

export const MPT_BREAKDOWN = [
  { subject: 'English (Vocabulary, Grammar & Comprehension)', marks: 50, questions: '1,469 Practice MCQs' },
  { subject: 'General Abilities (Arithmetic, Algebra, Geometry, Logic)', marks: 60, questions: '931 Practice MCQs' },
  { subject: 'General Knowledge (Everyday Science, Current & Pak Affairs)', marks: 50, questions: '4,887 Practice MCQs' },
  { subject: 'Islamic Studies / Ethics (Non-Muslims)', marks: 20, questions: '1,224 Practice MCQs' },
  { subject: 'Urdu (Grammar, Idioms, Literature & Translation)', marks: 20, questions: '104 Practice MCQs' },
];

export const ESSAY_RUBRIC_DIMENSIONS = [
  { name: 'Argument Quality & Critical Depth', weight: '20%', score: '15 / 20' },
  { name: 'Outline & Structural Coherence', weight: '15%', score: '12 / 15' },
  { name: 'Topic Relevance & Scope Adherence', weight: '15%', score: '13 / 15' },
  { name: 'Paragraph Transitions & Flow', weight: '15%', score: '11 / 15' },
  { name: 'Grammar & Syntactic Accuracy', weight: '15%', score: '12 / 15' },
  { name: 'Academic Vocabulary & Idiom', weight: '10%', score: '8 / 10' },
  { name: 'Pakistan Context & Evidence', weight: '10%', score: '8 / 10' },
];

export const GRE_VOCAB_SAMPLES = [
  {
    word: 'Perspicacious',
    pronunciation: '/ˌpɜː.spɪˈkeɪ.ʃəs/',
    partOfSpeech: 'Adjective',
    meaning: 'Having a ready insight into and understanding of complex political, economic, or social affairs.',
    cssExample: 'A perspicacious analysis of Pakistan’s fiscal federalism requires examining NFC Award incentives alongside provincial revenue effort.',
    synonyms: 'Astute, Discerning, Sagacious',
  },
  {
    word: 'Panacea',
    pronunciation: '/ˌpæn.əˈsiː.ə/',
    partOfSpeech: 'Noun',
    meaning: 'A single universal solution claimed to cure all systemic institutional or economic difficulties.',
    cssExample: 'Privatization alone is no panacea for SOE losses without independent regulatory governance and tariff rationalization.',
    synonyms: 'Cure-all, Elixir, Universal remedy',
  },
  {
    word: 'Obfuscate',
    pronunciation: '/ˈɒb.fʌs.keɪt/',
    partOfSpeech: 'Verb',
    meaning: 'To deliberately make an issue, policy debate, or accountability trail unclear or difficult to understand.',
    cssExample: 'Ambiguous statutory language often serves to obfuscate administrative responsibility in municipal service delivery.',
    synonyms: 'Muddy, Cloud, Confuse',
  },
];

export interface AiMentorMode {
  id: string;
  name: string;
  role: string;
  samplePrompt: string;
  sampleOutputTitle: string;
  sampleOutputBody: string[];
  tag: string;
}

export const AI_MENTOR_MODES: AiMentorMode[] = [
  {
    id: 'ask-ai',
    name: 'Ask AI',
    role: 'Instant CSS concept clarification',
    tag: 'Syllabus-Grounded Q&A',
    samplePrompt: 'Distinguish between the 18th Constitutional Amendment’s fiscal devolution and administrative capacity gaps at the provincial level.',
    sampleOutputTitle: '18th Amendment: Fiscal Mandate vs. Administrative Readiness',
    sampleOutputBody: [
      '1. Constitutional Shift: Abolished the Concurrent Legislative List (2010), transferring 17 federal ministries—including health, education, and labor—to provinces alongside a 57.5% NFC divisible pool share.',
      '2. Capacity Bottleneck: Provinces inherited expenditure mandates faster than own-source tax collection (agriculture & urban property tax remain under-tapped) and district-level technical cadres.',
      '3. Exam Angle (Pak Affairs / Essay): Pair Article 140-A (local governments) with NFC vertical/horizontal equity metrics to show balanced analytical depth.',
    ],
  },
  {
    id: 'study-tutor',
    name: 'Study Tutor',
    role: 'Step-by-step guided subject mastery',
    tag: 'Structured Concept Mastery',
    samplePrompt: 'Teach me realism vs. neoliberal institutionalism for CSS International Relations Paper I with one South Asian example.',
    sampleOutputTitle: 'Guided Lesson: Classical Realism vs. Neoliberal Institutionalism',
    sampleOutputBody: [
      'Step 1 — Core Assumption: Realism treats states as unitary survival-maximizers under anarchy; Neoliberal Institutionalism agrees anarchy exists but argues institutions reduce transaction costs and cheating.',
      'Step 2 — South Asian Application: The Indus Waters Treaty (1960) illustrates institutional resilience surviving multiple kinetic crises, whereas conventional deterrence dynamics follow realist security dilemmas.',
      'Check Question: Which variable explains why bilateral trade remains stalled despite WTO membership?',
    ],
  },
  {
    id: 'essay-coach',
    name: 'Essay Coach',
    role: 'Thesis building, outlines & 7-point scoring',
    tag: '7-Dimension FPSC Rubric',
    samplePrompt: 'Evaluate my thesis for "Digital Governance is the Bridge Between Citizen Trust and State Legitimacy in Pakistan."',
    sampleOutputTitle: 'Rubric Diagnosis · Estimated Band: 54–60 / 100 (Borderline Pass)',
    sampleOutputBody: [
      'Thesis Critique: Clear causal claim, but needs sharper qualification—technology fails if legacy bureaucratic silos and digital literacy gaps remain unaddressed.',
      'Recommended Upgrade: "While e-governance can curb discretionary rent-seeking and restore service predictability, institutional legitimacy in Pakistan depends equally on statutory transparency and equitable broadband access."',
      'Missing Dimension: Add a counter-argument section covering NADRA/Citizen Portal bottlenecks and data privacy legislation.',
    ],
  },
  {
    id: 'mcq-solver',
    name: 'MCQ Solver',
    role: 'Detailed option-by-option breakdowns',
    tag: 'MPT & Written Screening',
    samplePrompt: 'MPT 2025 General Ability: If a policy budget rises 20% in Year 1 and is cut 20% in Year 2, what is the net percentage change?',
    sampleOutputTitle: 'Correct Answer: Option C (-4% Net Change)',
    sampleOutputBody: [
      'Calculation: Start with baseline 100 → +20% yields 120 → -20% of 120 reduces by 24 → Final value is 96 (a net 4% decrease).',
      'Why Distractors Trap Aspirants: Option A (0%) assumes symmetric percentage bases; Option B (+4%) reverses the compounding direction.',
      'Speed Shortcut: Successive +x% and -x% changes always yield -(x²/100)% = -(400/100)% = -4%.',
    ],
  },
  {
    id: 'current-affairs',
    name: 'Current Affairs',
    role: 'Dawn & geopolitical analysis for CSS papers',
    tag: 'Daily Dawn Briefings',
    samplePrompt: 'Synthesize Pakistan’s IMF EFF structural benchmarks and CPEC Phase II industrial relocation into 3 exam-ready paragraphs.',
    sampleOutputTitle: 'Current Affairs Brief: Macroeconomic Stabilization & SEZ Competitiveness',
    sampleOutputBody: [
      'Monetary-Fiscal Anchor: Energy circular debt containment and broadening the retail/real-estate tax net remain prerequisite conditions for sovereign credit recovery.',
      'CPEC Phase II Pivot: Shifting from Phase I power/road infrastructure toward B2B Special Economic Zones (Rashakai, Allama Iqbal) hinges on predictable gas/power tariffs.',
      'Key Citations: State Bank Annual Report FY25-26, Pakistan Economic Survey, and Dawn Business & Finance briefs.',
    ],
  },
  {
    id: 'ai-interview',
    name: 'AI Interview',
    role: 'Realistic FPSC Viva Voce & Psychological panel practice',
    tag: 'Viva Voce Simulation',
    samplePrompt: 'Simulate an FPSC Chairman cross-examination on my first preference (PAS) and Pakistan’s local government paralysis.',
    sampleOutputTitle: 'FPSC Viva Panelist · Question 2 of 6 (PAS Preference)',
    sampleOutputBody: [
      'Panel Prompt: "Candidate, you opted for Pakistan Administrative Service as your first choice, yet Deputy Commissioners are often criticized for overlapping with elected mayors. If posted in a district, how would you reconcile Article 140-A with executive magistracy?"',
      'Evaluation Focus: Clarity under pressure, constitutional literacy (Article 140-A & 14th Amendment history), and non-defensive administrative pragmatism.',
      'Voice Input Ready: Tap the microphone in-app to record a 60-second spoken defense for fluency & tone scoring.',
    ],
  },
  {
    id: 'quiz-generator',
    name: 'Quiz Generator',
    role: 'Custom syllabus quizzes on demand',
    tag: 'Adaptive Drill Builder',
    samplePrompt: 'Generate a 10-MCQ rapid drill on Constitutional History of Pakistan (1947–1973) at FPSC MPT difficulty.',
    sampleOutputTitle: 'Custom Quiz Generated · 10 MCQs · 10 Minutes',
    sampleOutputBody: [
      'Q1. Under the 1956 Constitution, what was the maximum time limit prescribed for the National Assembly to pass a money bill returned by the President?',
      'Q2. Which schedule of the 1973 Constitution originally listed the Federal and Concurrent Legislative Subjects before the 18th Amendment?',
      'Includes instant OMR answer sheet, timed mode toggle, and XP rewards toward your daily 300 XP study cap.',
    ],
  },
  {
    id: 'debate-mode',
    name: 'Debate Mode',
    role: 'Critical argument sparring & counter-arguments',
    tag: 'Dialectical Sparring',
    samplePrompt: 'Challenge my stance: "Provincial creation on administrative lines will automatically improve governance in Pakistan."',
    sampleOutputTitle: 'Counter-Argument Challenge (Round 1)',
    sampleOutputBody: [
      'AI Opposition: "Multiplying provincial capitals risks duplicating recurrent secretariat payrolls without solving the real bottleneck—empowering union councils and tehsil administrations under Article 140-A."',
      'Rebuttal Prompt: Defend your position using comparative fiscal overhead data or propose a hybrid local-tier alternative.',
      'Skill Built: Prevents one-sided essay narratives that lose marks with senior CSS examiners.',
    ],
  },
  {
    id: 'socratic-mode',
    name: 'Socratic Mode',
    role: 'Inquiry-led critical thinking drills',
    tag: 'Deep Inquiry Drills',
    samplePrompt: 'Drill me on why Pakistan’s export basket has stagnated relative to regional peers over the last two decades.',
    sampleOutputTitle: 'Socratic Probe #2',
    sampleOutputBody: [
      'Mentor Question: "You identified high energy tariffs as the primary barrier. If electricity rates dropped 30% tomorrow, why would textile-heavy exports still struggle to capture high-value electronics or IT manufacturing?"',
      'Think About: Factor productivity, tariff protection bias toward domestic markets, R&D investment, and contract enforcement.',
      'Reply in-app to unlock the next analytical layer.',
    ],
  },
  {
    id: 'notes-generator',
    name: 'Notes Generator',
    role: 'Exam-ready one-page revision notes',
    tag: '1-Click Revision Sheets',
    samplePrompt: 'Compress "Climate Change & Water Security in the Indus Basin" into a high-yield 1-page CSS revision sheet.',
    sampleOutputTitle: 'One-Page Revision Sheet · General Science & Pak Affairs',
    sampleOutputBody: [
      'Core Data: Per-capita water availability dropped below ~900 m³ (water-scarce threshold <1,000 m³); agriculture uses >90% of withdrawals with <40% conveyance efficiency.',
      'Policy Anchors: National Water Policy 2018, Living Indus Initiative, telemetry at canal heads, and high-efficiency irrigation.',
      'Save Action: Export straight to your offline Notes Vault in 1 click.',
    ],
  },
  {
    id: 'flashcards',
    name: 'Flashcards',
    role: 'Active recall fact & quote cards',
    tag: 'Spaced Recall Cards',
    samplePrompt: 'Create 8 active-recall flashcards of verified quotes and articles for CSS Essay & Political Science.',
    sampleOutputTitle: 'Active Recall Deck · 8 Cards Ready',
    sampleOutputBody: [
      'Front: "Institutions are the rules of the game in a society" — Who coined this definition, and how does it apply to CSS Governance?',
      'Back: Douglass North (1990). Distinguishes formal rules (constitutions, courts) from informal norms; explains why imported laws fail without enforcement incentives.',
      'Tap through cards in-app to mark Mastered or Review Later.',
    ],
  },
  {
    id: 'document-ai',
    name: 'Document AI',
    role: 'Upload syllabus/past paper PDFs for summary & Q&A',
    tag: 'Multimodal PDF Analysis',
    samplePrompt: '[Uploaded: FPSC_Examiner_Report_2025.pdf] Extract the top 4 recurring mistakes flagged by English Essay examiners.',
    sampleOutputTitle: 'PDF Extraction Complete · 14 Pages Indexed',
    sampleOutputBody: [
      '1. Essay Title Misinterpretation: Over 38% of candidates wrote general summaries on "economic crisis" instead of answering the specific causal qualifier in the prompt.',
      '2. Outline-Body Mismatch: Headings in the initial outline did not match paragraph topic sentences.',
      '3. Unverified Statistics: Generic round numbers cited without institutional attribution (PBS, SBP, World Bank).',
    ],
  },
  {
    id: 'image-ai',
    name: 'Image AI',
    role: 'Snap handwritten notes or MCQ screenshots for instant analysis',
    tag: 'Vision & Handwriting OCR',
    samplePrompt: '[Uploaded Photo: Handwritten Essay Outline on Judicial Reforms] Grade structure balance and spot missing counter-arguments.',
    sampleOutputTitle: 'Handwritten Outline Scan · Structural Review',
    sampleOutputBody: [
      'Detected Sections: I. Introduction, II. Case Backlog Causes (6 points), III. Recommendations (4 points), IV. Conclusion.',
      'Structure Feedback: Body leans 70% descriptive. Add a dedicated section on ADR (Alternative Dispute Resolution) & Case Management digitization before recommendations.',
      'Works on handwritten notes, textbook diagrams, and tricky MPT math questions.',
    ],
  },
  {
    id: 'my-ai-mentor',
    name: 'My AI Mentor',
    role: 'Evidence-grounded weak-area diagnostics + voice input/output',
    tag: 'Personalized Diagnostics',
    samplePrompt: 'Analyze my last 14 days of MPT quizzes and study planner logs to build next week’s priority revision plan.',
    sampleOutputTitle: 'Personal Diagnostic · Based on 420 Logged MCQs & 18h Focus',
    sampleOutputBody: [
      'Detected Weak Zone: General Abilities (Algebra & Ratio Word Problems) dropped to 58% accuracy vs. 84% in Pakistan Affairs.',
      'Streak Status: 14-day PKT streak intact; 2 planned Essay outline tasks rescheduled from Tuesday.',
      'Next 7-Day Action: Allocate 45 mins/day to timed Quantitative drills and complete 1 AI-evaluated Essay draft by Sunday.',
    ],
  },
];

export const RANK_MILESTONES = [
  { level: 'Level 1', title: 'Aspirant', xp: '0 XP', perk: 'Starter tracker & daily streak engine unlocked' },
  { level: 'Level 10', title: 'Serious Aspirant', xp: '4,500 XP', perk: 'Consistent daily target & MPT baseline achieved' },
  { level: 'Level 30', title: 'CSS Strategist', xp: '24,000 XP', perk: 'Multi-subject mastery & past paper depth' },
  { level: 'Level 50', title: 'CSP Vanguard', xp: '65,500 XP', perk: 'Highest national leaderboard rank distinction' },
];

export const ACHIEVEMENT_BADGES = [
  { name: 'Week Warrior', criterion: '7-day PKT streak' },
  { name: 'Month Master', criterion: '30-day PKT streak' },
  { name: 'Consistent Aspirant', criterion: '90-day PKT streak' },
  { name: '1,000 MCQs', criterion: '1,000 MPT MCQs solved' },
  { name: 'Past Paper Explorer', criterion: '25 solved papers reviewed' },
  { name: 'Newspaper Reader', criterion: '30 Dawn briefs completed' },
  { name: 'Duel Champion', criterion: '10 live 1v1 MCQ victories' },
  { name: 'Essay Architect', criterion: '15 rubric-graded drafts' },
];

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  badge?: string;
  badgeTone?: 'blue' | 'gold';
  monthlyPrice: number;
  annualPrice: number;
  annualSavings: number;
  ctaLabel: string;
  features: string[];
  highlighted?: 'popular' | 'ultimate';
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free Aspirant',
    subtitle: 'Forever Free Starter Toolkit',
    monthlyPrice: 0,
    annualPrice: 0,
    annualSavings: 0,
    ctaLabel: 'Start Free on Android',
    features: [
      '10 Free AI Mentor Messages (Lifetime)',
      'Complete FPSC CSS Syllabus & Progress Tracker',
      'MPT Screening Practice Quizzes',
      'Daily Dawn News Vocabulary & Flashcards',
      'Standard Community Access',
      'Supported by In-App Ads',
    ],
  },
  {
    id: 'basic',
    name: 'CSS Basic',
    subtitle: 'Ad-Free Core Study Toolkit',
    monthlyPrice: 2000,
    annualPrice: 20000,
    annualSavings: 4000,
    ctaLabel: 'Choose CSS Basic',
    features: [
      '45 AI Mentor Messages per Billing Month',
      '100% Ad-Free Learning Experience',
      'Curated CSS Essay Bank & Outlines',
      'Full MPT Timed Test Simulator',
      'Personal Study Planner & Calendar',
      'Basic Scholar Profile Badge',
    ],
  },
  {
    id: 'premium',
    name: 'CSS Premium',
    subtitle: 'Full Past Papers & AI Essay Grader',
    badge: 'Most Popular',
    badgeTone: 'blue',
    highlighted: 'popular',
    monthlyPrice: 3500,
    annualPrice: 35000,
    annualSavings: 7000,
    ctaLabel: 'Choose CSS Premium',
    features: [
      '45 AI Mentor Messages per Month',
      'Detailed Solved Past Papers (2016–2026)',
      'AI Essay Coach with Rubric Feedback & Band Score',
      'Personal Mentor Diagnostic Analytics',
      '100% Ad-Free Premium Interface',
      'Verified Premium Officer Profile Badge',
    ],
  },
  {
    id: 'premium-plus',
    name: 'CSS Premium Plus',
    subtitle: 'Unlimited AI, Viva & Multimodal',
    badge: 'Recommended',
    badgeTone: 'gold',
    highlighted: 'ultimate',
    monthlyPrice: 5000,
    annualPrice: 50000,
    annualSavings: 10000,
    ctaLabel: 'Get CSS Premium Plus',
    features: [
      'Unlimited AI Mentor & Tutor Questions',
      'Multimodal Document PDF & Handwritten Image Analysis',
      'Priority Fast-Track AI Response Queue',
      'All Solved Past Papers (2016–2026) & Essay Banks',
      'AI Mock Interview (Viva Voce) & Debate Arena',
      '1-on-1 Personalized Revision Roadmap + CSS Elite Gold Badge',
    ],
  },
];

export interface ComparisonRow {
  dimension: string;
  free: string | boolean;
  basic: string | boolean;
  premium: string | boolean;
  premiumPlus: string | boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Monthly PKR Price',
    free: 'PKR 0',
    basic: 'PKR 2,000 / mo',
    premium: 'PKR 3,500 / mo',
    premiumPlus: 'PKR 5,000 / mo',
  },
  {
    dimension: 'Annual PKR Price (2 Months Free)',
    free: 'PKR 0',
    basic: 'PKR 20,000 / yr',
    premium: 'PKR 35,000 / yr',
    premiumPlus: 'PKR 50,000 / yr',
  },
  {
    dimension: 'AI Mentor Message Quota',
    free: '10 Lifetime',
    basic: '45 / Month',
    premium: '45 / Month',
    premiumPlus: 'Unlimited (Priority)',
  },
  {
    dimension: 'Solved Written Past Papers (2016–2026)',
    free: false,
    basic: false,
    premium: true,
    premiumPlus: true,
  },
  {
    dimension: 'Timed 200-MCQ MPT Simulator',
    free: 'Sample Quizzes',
    basic: true,
    premium: true,
    premiumPlus: true,
  },
  {
    dimension: 'Essay Bank & 7-Point AI Rubric Grader',
    free: false,
    basic: 'Essay Bank Only',
    premium: 'Bank + AI Rubric',
    premiumPlus: 'Bank + Unlimited Rubric',
  },
  {
    dimension: 'Document PDF & Handwritten Image AI',
    free: false,
    basic: false,
    premium: false,
    premiumPlus: true,
  },
  {
    dimension: '100% Ad-Free Experience',
    free: false,
    basic: true,
    premium: true,
    premiumPlus: true,
  },
  {
    dimension: 'AI Mock Viva Interview & Debate Arena',
    free: false,
    basic: false,
    premium: false,
    premiumPlus: true,
  },
  {
    dimension: 'Profile Distinction Badge',
    free: 'Aspirant',
    basic: 'Basic Scholar',
    premium: 'Premium Officer',
    premiumPlus: 'CSS Elite Gold',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does CSSPrep cover the latest FPSC syllabus and MPT 2022–2026 papers?',
    answer:
      'Yes. CSSPrep maps all 6 Compulsory subjects (600 marks) and all Optional Groups I–VII directly to the official FPSC Rules & Scheme of Examination, with an embedded 6-page PDF viewer. It also includes complete 200-MCQ solved papers from the 2022, 2023, 2024, 2025, and 2026 MPT screening cycles plus subject-wise practice banks.',
  },
  {
    question: 'How does WhatsApp OTP sign-in and cloud progress backup work?',
    answer:
      'CSSPrep uses passwordless WhatsApp OTP verification so you never have to remember complex passwords. Once verified, your syllabus checklists, XP rank, PKT daily study streaks, bookmarks, AI-generated notes, and quiz accuracy logs synchronize automatically to your cloud profile.',
  },
  {
    question: 'Can I switch between Google Play and Direct APK without losing my streak or subscription?',
    answer:
      'Yes. Whether you install CSSPrep from the Google Play Store or download the verified Direct APK build, signing in with the same WhatsApp number restores your entire cloud study profile, active subscription entitlement, streak count, and rank level.',
  },
  {
    question: 'What is included in the AI Essay Coach evaluation?',
    answer:
      'The AI Essay Coach evaluates your outline or full essay draft across 7 FPSC-calibrated rubric dimensions: Argument Quality, Outline & Structure, Topic Relevance, Coherence, Grammar, Academic Vocabulary, and Pakistan Context. You receive an estimated score band, thesis critique, and actionable revision guidance.',
  },
  {
    question: 'How do referral discounts (20% off) and local PKR payouts work?',
    answer:
      'New aspirants who enter a valid referral or campus ambassador promo code at checkout unlock a 20% discount (up to PKR 2,000 off) on eligible paid plans. Campus Ambassadors and referring aspirants earn PKR referral rewards withdrawable locally via Easypaisa, JazzCash, Raast, SadaPay, NayaPay, or Pakistani Bank Transfer.',
  },
  {
    question: 'How can I contact CSSPrep support if I need help?',
    answer:
      'You can reach human support directly through our WhatsApp Support line for instant help with payments, WhatsApp OTP sign-in, or subscription activation, or use the in-app Help Center ticket desk and support email listed in our Download & Support Hub.',
  },
];
