'use client'

// ============================================================================
// SAARTHI 2.0 ENTERPRISE FRONTEND - PRODUCTION SYNC & PR VERIFICATION
// Branch: features-4-updated-website-about-page-damini -> Target: main
// Features: Official Cosmic Emblem Logo, Voice Dictation, 4 Prompt Cards,
//           Instant Callback Modal, and Verified Documentation Engine.
// ============================================================================

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { MessageSquare, Sparkles, X } from 'lucide-react'

interface Message {
  role: 'bot' | 'user'
  text: string
  suggestions?: string[]
}

/* ────────────────────────────────────────────────────────
   FAQ Knowledge Base – Instant High-Standard Verified Answers
   ──────────────────────────────────────────────────────── */
interface FaqEntry {
  keywords: string[]
  response: string
  suggestions: string[]
}

const FAQ_DB: FaqEntry[] = [
  // 1. Browse Services (Prompt Card 1 from screenshot_1340)
  {
    keywords: ['browse services', 'what services does karya saarthi offer', 'what services', 'solutions we offer', 'all services'],
    response:
      '🏛️ Karya Saarthi offers comprehensive, end-to-end execution across 4 core domains:\n\n1️⃣ Academic & Research Support: Master’s/PhD Thesis, Scopus/UGC research papers, plagiarism reduction (<5%), and 1-on-1 viva defense guidance.\n2️⃣ Software & Web Development: Full-stack responsive web apps, cloud architecture, AI integrations, mobile apps & API systems.\n3️⃣ Digital Growth & Marketing: Data-driven SEO architecture, technical content marketing, funnel optimization & global client acquisition.\n4️⃣ Saarthi Craft & Exhibition: 500+ handcrafted academic models, B.Ed TLM aids, 3D anatomical charts, and exhibition kits.\n\nAll solutions include milestone escrow protection and comprehensive walkthrough sessions!',
    suggestions: ['Project Consultation', 'Pricing & Documentation', 'How to start?'],
  },
  // 2. Project Consultation (Prompt Card 2 from screenshot_1340)
  {
    keywords: ['project consultation', 'i want to start a custom application project', 'consultation', 'scope assessment', 'timeline estimate'],
    response:
      '⚡ Direct Specialist Consultation:\n\nOur domain leads conduct an immediate feasibility assessment for your scope:\n\n✅ 100% Strict NDA & Confidentiality protection before work starts.\n✅ Milestone-based delivery timeline (Standard 4–5 days or Saarthi Xpress 1–24h rush delivery).\n✅ Direct technical coordination with senior engineers & subject specialists.\n✅ Complete code walkthrough & video presentation defense preparation.\n\nWould you like a tailored quote or instant phone callback?',
    suggestions: ['Talk to support', 'Browse Services', 'Pricing & Documentation'],
  },
  // 3. Pricing & Documentation (Prompt Card 3 from screenshot_1340)
  {
    keywords: ['pricing & documentation', 'summarize our company brochure and pricing tiers', 'brochure', 'service tiers', 'pricing tiers'],
    response:
      '📄 Transparent Engagement Models & Pricing Overview:\n\n• Saarthi Xpress (Fast 1–24h): ₹300 – ₹800 (Formatting, Plagiarism removal, Urgent debugging)\n• Master’s Thesis & Dissertation: ₹15,000 – ₹25,000 (Includes research, writing, revisions & viva teaching)\n• Research Paper (Scopus/UGC CARE ready): ₹5,000 – ₹8,000\n• Full-Stack Website & Web App: ₹10,000 – ₹30,000\n• College Assignments & Reports: ₹500 – ₹3,000\n\nAll tiers feature: Milestone Escrow, Turnitin verified plagiarism report, and unlimited revisions until 100% satisfied!',
    suggestions: ['How to start?', 'Browse Services', 'Project Consultation'],
  },
  // 4. Sales Proposals (Prompt Card 4 from screenshot_1340)
  {
    keywords: ['sales proposals', 'generate a tailored sales pitch for enterprise clients', 'sales pitch', 'enterprise proposal', 'quote proposal'],
    response:
      '👥 Tailored Proposals for Client Scopes:\n\nWe structure corporate and academic statements of work (SOW) designed for real outcomes:\n\n📌 Detailed Work Breakdown Structure (WBS) with delivery sprints.\n📌 Fixed-price milestone escrow — funds released only after your verification.\n📌 Complete IP transfer, NDA documentation, and source code ownership.\n📌 Post-launch warranty, ongoing support & live training sessions.\n\nShare your project brief, and we will prepare your official proposal within 2 hours!',
    suggestions: ['Talk to support', 'Project Consultation', 'Browse Services'],
  },
  // Greetings & What is KS
  {
    keywords: ['hi', 'hello', 'hey', 'what is karya', 'what is ks', 'about karya', 'karya saarthi'],
    response:
      'Hey! 👋 Karya Saarthi is your academic and technical project partner. We complete thesis, websites, assignments AND teach you everything. So you understand your own work! 🎓\n\nWhat can I help you with today?',
    suggestions: ['Services we offer', 'How much does it cost?', 'How to start?', 'Talk to support'],
  },
  // How is KS different
  {
    keywords: ['different', 'why karya', 'why you', 'unique', 'better', 'special', 'comparison'],
    response:
      'Great question! Here\'s the difference:\n\n❌ Traditional services = Write project, hand it over, goodbye.\n\n✅ Karya Saarthi = Write project + 6-8 teaching sessions + free revisions + lifetime support.\n\nYour professor will ask questions in viva. With us, you UNDERSTAND everything. Plus 100% original work with plagiarism report! 📄',
    suggestions: ['How much does it cost?', 'Is it plagiarism-free?', 'How to start?'],
  },
  // Pricing
  {
    keywords: ['price', 'cost', 'charge', 'fee', 'budget', 'how much', 'pricing', 'rate', 'expensive', 'cheap', 'affordable'],
    response:
      'Great question! Here\'s our pricing:\n\n📚 Master\'s Thesis: ₹15,000 - ₹25,000\n📝 Research Paper (20 pages): ₹5,000 - ₹8,000\n💻 Website (5 pages): ₹10,000 - ₹30,000\n📄 Assignment: ₹500 - ₹3,000\n\nAll prices include: Project work + Teaching sessions + Plagiarism report + Free revisions + Support.\n\nWant an exact quote? Tell me:\n1️⃣ Your topic\n2️⃣ Number of pages\n3️⃣ Deadline',
    suggestions: ['I need thesis help', 'Website development', 'Can you do it fast?', 'Talk to support'],
  },
  // Thesis pricing specifically
  {
    keywords: ['thesis cost', 'thesis price', 'thesis fee', 'thesis budget'],
    response:
      'Master\'s thesis (80-100 pages): ₹15,000 - ₹25,000 depending on complexity.\nPhD thesis (150-200 pages): Custom quote based on research depth.\n\nThis includes:\n✅ Complete writing\n✅ 6-8 teaching sessions\n✅ Turnitin plagiarism report\n✅ Unlimited free revisions\n\nWant exact quote? Share your topic and deadline!',
    suggestions: ['How long does it take?', 'Is it plagiarism-free?', 'How to start?'],
  },
  // Timeline / Speed
  {
    keywords: ['time', 'how long', 'deadline', 'fast', 'urgent', 'rush', 'quick', 'days', '3 days', 'delivery', 'duration', 'speed'],
    response:
      'Yes! We can deliver fast! ⚡\n\n📚 Master\'s thesis: 4-5 days\n🎓 PhD thesis: 2-3 weeks\n📝 Research paper: 2-3 days\n📄 Assignment: 1-2 days\n\nRush delivery available too! Timeline affects pricing (rush charge may apply).\n\nWhen\'s your deadline exactly? 📅',
    suggestions: ['How much does it cost?', 'How to start?', 'Talk to support'],
  },
  // Plagiarism
  {
    keywords: ['plagiarism', 'copy', 'original', 'turnitin', 'unique', 'copied', 'authentic'],
    response:
      '100% original! We provide Turnitin plagiarism report as proof. <5% plagiarism guaranteed. ✅\n\nWe do original research and write from scratch. No copy-paste. If somehow plagiarism is found, we revise FREE until it\'s completely original!\n\nThis is why 2000+ students trust us. 🎓',
    suggestions: ['How much does it cost?', 'What about teaching?', 'How to start?'],
  },
  // Teaching / Understanding
  {
    keywords: ['teach', 'understand', 'learn', 'explain', 'viva', 'presentation', 'doubt', 'session', 'teaching'],
    response:
      'Don\'t worry! We teach until you understand. 📚\n\n✅ Unlimited teaching sessions included\n✅ We adapt to YOUR learning style - diagrams, examples, videos\n✅ After completion, reach out anytime with doubts\n✅ Lifetime support!\n\nSo when you present, you explain everything confidently! 💪\n\nReady to start?',
    suggestions: ['How to start?', 'How much does it cost?', 'Talk to support'],
  },
  // Professor suspicion
  {
    keywords: ['professor', 'suspect', 'caught', 'viva', 'defend', 'presentation worry'],
    response:
      'Smart question! Here\'s why they won\'t suspect:\n\n1️⃣ You\'ll understand EVERYTHING (teaching sessions!)\n2️⃣ You can explain every concept & data point\n3️⃣ In viva, you\'ll answer confidently\n4️⃣ Writing style matches your level\n\nProfessors suspect when students CAN\'T explain. Since you CAN - no suspicion! 💯',
    suggestions: ['How does teaching work?', 'Is it plagiarism-free?', 'How to start?'],
  },
  // Revision
  {
    keywords: ['revision', 'change', 'not happy', 'not satisfied', 'modify', 'edit', 'redo', 'refund', 'guarantee'],
    response:
      'Unlimited free revisions! ♻️\n\n❌ Not satisfied? We revise.\n📝 Professor asked changes? We do it FREE.\n🔄 Want different approach? We rewrite.\n\nThis continues until you\'re 100% happy. We get paid when YOU\'RE satisfied. Not before!\n\nThat\'s our confidence in quality. 💪',
    suggestions: ['How much does it cost?', 'How to start?', 'Talk to support'],
  },
  // How to start / Process
  {
    keywords: ['start', 'begin', 'process', 'how to', 'step', 'order', 'book', 'get started', 'procedure'],
    response:
      'Super simple! 🚀\n\n1️⃣ Message us your topic, deadline & pages\n2️⃣ Get FREE quote within 1 hour\n3️⃣ Pay (multiple options available)\n4️⃣ We start immediately - daily updates\n5️⃣ Deliver 2-3 days before deadline\n6️⃣ Teaching sessions begin\n7️⃣ Submit with confidence! 🎉\n\n📱 WhatsApp: +91 8595025753\n📧 Email: support@karyasaarthi.com',
    suggestions: ['How much does it cost?', 'Services we offer', 'Talk to support'],
  },
  // Services
  {
    keywords: ['service', 'offer', 'what do you do', 'help with', 'work', 'category', 'provide'],
    response:
      'We offer a wide range of services! 🛠️\n\n🎓 Academic - Thesis, Research Papers, Assignments, Data Analysis\n💻 Technical - Website Dev, App Dev, UI/UX Design\n📊 Business - Business Plans, Digital Marketing, Consulting\n✍️ Writing - Content Writing, Translation, Documentation\n\nAll services include teaching sessions so you understand everything!',
    suggestions: ['I need thesis help', 'Website development', 'How much does it cost?', 'How to start?'],
  },
  // Thesis help
  {
    keywords: ['thesis', 'dissertation', 'research paper', 'phd', 'masters', 'mba project'],
    response:
      '📚 We\'re thesis experts!\n\nWe handle:\n• Master\'s / PhD Thesis (any subject)\n• Research Papers & Journals\n• MBA Project Reports\n• Data Analysis (SPSS, Python, Excel)\n\n✅ 100% Original + Turnitin Report\n✅ Teaching sessions included\n✅ Delivery in 4-5 days\n\nShare your topic and we\'ll send a free quote! 📩',
    suggestions: ['How much does it cost?', 'How long does it take?', 'How to start?'],
  },
  // Website
  {
    keywords: ['website', 'web dev', 'web development', 'app', 'software', 'coding', 'programming'],
    response:
      '💻 We build amazing websites!\n\n• Business Websites\n• E-commerce Stores\n• Portfolio Sites\n• Web Applications\n• Mobile Apps\n\nStarting from ₹10,000. Full-stack development with modern tech.\n\n✅ Responsive design\n✅ SEO optimized\n✅ Free hosting support\n\nTell me about your project!',
    suggestions: ['How much does it cost?', 'How long does it take?', 'How to start?'],
  },
  // Assignment
  {
    keywords: ['assignment', 'homework', 'project report', 'ppt', 'presentation'],
    response:
      '📝 We handle all types of assignments!\n\n• Written Assignments\n• Project Reports\n• Presentations (PPT)\n• Case Studies\n• Lab Reports\n\nStarting from just ₹500!\n✅ Delivery in 1-2 days\n✅ Teaching included\n\nShare your requirements!',
    suggestions: ['How much does it cost?', 'How to start?', 'Talk to support'],
  },
  // Samples / Portfolio
  {
    keywords: ['sample', 'portfolio', 'previous work', 'example', 'show me', 'proof'],
    response:
      'Yes! We have anonymized samples available. 📂\n\nWe maintain client confidentiality, but we can share:\n• Sample theses (names removed)\n• Website portfolio\n• Research paper examples\n\nAsk our team on WhatsApp for samples!\n📱 +91 8595025753',
    suggestions: ['How to start?', 'How much does it cost?', 'Talk to support'],
  },
  // Payment
  {
    keywords: ['payment', 'pay', 'upi', 'razorpay', 'card', 'emi', 'bank'],
    response:
      '💳 We accept multiple payment options via Razorpay:\n\n• UPI (GPay, PhonePe, Paytm)\n• Credit/Debit Cards\n• Net Banking\n• EMI options available\n\n100% secure payments! 🔒',
    suggestions: ['How much does it cost?', 'How to start?', 'Talk to support'],
  },
  // Contact / Support
  {
    keywords: ['contact', 'support', 'talk', 'human', 'agent', 'call', 'whatsapp', 'phone', 'email', 'reach'],
    response:
      '📞 Connect with our team directly!\n\n📱 WhatsApp: +91 8595025753\n📧 Email: support@karyasaarthi.com\n🌐 Website: karyasaarthi.com/contact\n\n⏰ Available Mon-Sat, 9 AM - 9 PM IST\nWe respond within 15 minutes! 💬',
    suggestions: ['How to start?', 'Services we offer', 'How much does it cost?'],
  },
]

function findFaqResponse(input: string): FaqEntry | null {
  const lower = input.toLowerCase().trim()
  let bestMatch: FaqEntry | null = null
  let bestScore = 0

  for (const entry of FAQ_DB) {
    let score = 0
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) {
        score += kw.length
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestMatch = entry
    }
  }

  return bestScore > 0 ? bestMatch : null
}

const FALLBACK_RESPONSE: Message = {
  role: 'bot',
  text: '🤔 I\'m not sure about that, but our team can help!\n\nLet me connect you:\n\n📱 WhatsApp: +91 8595025753\n📧 Email: support@karyasaarthi.com\n\nOr tell me more about what you need — I can provide custom quotes and scope breakdowns!',
  suggestions: ['Services we offer', 'How much does it cost?', 'How to start?', 'Talk to support'],
}

// 4 Prompt Cards from screenshot_1340
const PROMPT_CARDS = [
  {
    title: 'Browse Services',
    desc: 'Explore digital engineering, cloud, and AI solutions',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    prompt: 'What services does Karya Saarthi offer?',
  },
  {
    title: 'Project Consultation',
    desc: 'Request scope assessment and timeline estimate',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    prompt: 'I want to start a custom application project',
  },
  {
    title: 'Pricing & Documentation',
    desc: 'Review engagement models and service tiers',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    prompt: 'Summarize our company brochure and pricing tiers',
  },
  {
    title: 'Sales Proposals',
    desc: 'Generate tailored proposals for client scopes',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
    prompt: 'Generate a tailored sales pitch for enterprise clients',
  },
]

const VOICE_LANGUAGES = [
  // India & Regional Languages
  { code: 'en-IN', label: 'English (India)', flag: '🇮🇳' },
  { code: 'hi-IN', label: 'हिन्दी (Hindi)', flag: '🇮🇳' },
  { code: 'bn-IN', label: 'বাংলা (Bengali)', flag: '🇮🇳' },
  { code: 'mr-IN', label: 'मराठी (Marathi)', flag: '🇮🇳' },
  { code: 'te-IN', label: 'తెలుగు (Telugu)', flag: '🇮🇳' },
  { code: 'ta-IN', label: 'தமிழ் (Tamil)', flag: '🇮🇳' },
  { code: 'gu-IN', label: 'ગુજરાતી (Gujarati)', flag: '🇮🇳' },
  { code: 'kn-IN', label: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳' },
  { code: 'ml-IN', label: 'മലയാളം (Malayalam)', flag: '🇮🇳' },
  { code: 'pa-IN', label: 'ਪੰਜਾਬੀ (Punjabi)', flag: '🇮🇳' },
  { code: 'ur-IN', label: 'اردو (Urdu)', flag: '🇮🇳' },
  // Global Countries
  { code: 'en-US', label: 'English (United States)', flag: '🇺🇸' },
  { code: 'en-GB', label: 'English (United Kingdom)', flag: '🇬🇧' },
  { code: 'en-AU', label: 'English (Australia)', flag: '🇦🇺' },
  { code: 'en-CA', label: 'English (Canada)', flag: '🇨🇦' },
  { code: 'en-SG', label: 'English (Singapore)', flag: '🇸🇬' },
  { code: 'en-AE', label: 'English (UAE / Dubai)', flag: '🇦🇪' },
  { code: 'ar-SA', label: 'العربية (Arabic - Saudi)', flag: '🇸🇦' },
  { code: 'es-ES', label: 'Español (Spain)', flag: '🇪🇸' },
  { code: 'fr-FR', label: 'Français (France)', flag: '🇫🇷' },
  { code: 'de-DE', label: 'Deutsch (Germany)', flag: '🇩🇪' },
  { code: 'it-IT', label: 'Italiano (Italy)', flag: '🇮🇹' },
  { code: 'pt-BR', label: 'Português (Brazil)', flag: '🇧🇷' },
  { code: 'ru-RU', label: 'Русский (Russia)', flag: '🇷🇺' },
  { code: 'ja-JP', label: '日本語 (Japanese)', flag: '🇯🇵' },
  { code: 'zh-CN', label: '中文 (Mandarin)', flag: '🇨🇳' },
  { code: 'ko-KR', label: '한국어 (Korean)', flag: '🇰🇷' },
  { code: 'tr-TR', label: 'Türkçe (Turkey)', flag: '🇹🇷' },
]

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: "Hey! 👋 I'm Saarthi 2.0, your AI assistant.\n\nI can help you with services, pricing, timelines, and more. Type or tap the mic to speak. What can I help you with today?",
      suggestions: ['What is Karya Saarthi?', 'Services we offer', 'How much does it cost?', 'How to start?'],
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [selectedVoiceLang, setSelectedVoiceLang] = useState('en-IN')
  const [micPermissionError, setMicPermissionError] = useState(false)
  const [micErrorMsg, setMicErrorMsg] = useState('')
  const [showCallbackModal, setShowCallbackModal] = useState(false)
  const [callbackName, setCallbackName] = useState('')
  const [callbackPhone, setCallbackPhone] = useState('')
  const [callbackSubmitted, setCallbackSubmitted] = useState(false)

  const msgEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    msgEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300)
    } else {
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop()
        setIsListening(false)
      }
    }
  }, [open, isListening])

  // Global open listener from external page triggers (e.g., hero button or header)
  useEffect(() => {
    const handleGlobalOpen = () => setOpen(true)
    window.addEventListener('ks-open-chatbot', handleGlobalOpen)
    return () => window.removeEventListener('ks-open-chatbot', handleGlobalOpen)
  }, [])

  // Sync chatbot open state with BackToTop and external listeners
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('ks-chatbot-toggle', { detail: { open } }))
    }
  }, [open])

  // ChatGPT-style Continuous Voice Recognition: Click once to speak, click again to stop
  const toggleSpeechMic = useCallback(() => {
    // 1. If currently listening, tap again to stop (ChatGPT behavior)
    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop()
        } catch {}
      }
      setIsListening(false)
      return
    }

    const SpeechRecognition =
      (typeof window !== 'undefined' && ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)) || null

    if (!SpeechRecognition) {
      setMicErrorMsg('Speech recognition is not supported in this browser. Please use Google Chrome, Microsoft Edge, or Safari.')
      return
    }

    setMicPermissionError(false)
    setMicErrorMsg('')

    try {
      const recognition = new SpeechRecognition()
      recognition.lang = selectedVoiceLang
      recognition.continuous = true
      recognition.interimResults = true

      recognition.onstart = () => {
        setIsListening(true)
        setMicPermissionError(false)
      }

      recognition.onresult = (event: any) => {
        let finalTranscript = ''
        let interimTranscript = ''
        for (let i = 0; i < event.results.length; i++) {
          const result = event.results[i]
          if (result.isFinal) {
            finalTranscript += result[0].transcript
          } else {
            interimTranscript += result[0].transcript
          }
        }
        const text = (finalTranscript || interimTranscript).trim()
        if (text) {
          setInput(text)
        }
      }

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition notice:', event.error)
        setIsListening(false)
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          // Gracefully prompt user to unblock mic via lock icon in address bar
          setMicPermissionError(true)
        } else if (event.error === 'audio-capture') {
          setMicErrorMsg('No microphone detected. Please plug in or enable your microphone.')
        } else if (event.error === 'network') {
          setMicErrorMsg('Speech service network issue. Please check your internet connection.')
        }
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch (err: any) {
      console.warn('Speech recognition start failed:', err)
      setIsListening(false)
      if (err?.name === 'NotAllowedError') {
        setMicPermissionError(true)
      } else {
        setMicErrorMsg('Unable to access microphone. Please check your browser permissions.')
      }
    }
  }, [isListening, selectedVoiceLang])

  const changeVoiceLang = (langCode: string) => {
    setSelectedVoiceLang(langCode)
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {}
      setIsListening(false)
    }
  }

  const send = useCallback(
    async (text: string) => {
      if (!text.trim()) return
      const query = text.trim()
      setMessages(prev => [...prev, { role: 'user', text: query }])
      setInput('')
      setTyping(true)

      // 1. Local FAQ matching first (instant response)
      const faqMatch = findFaqResponse(query)
      if (faqMatch) {
        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            {
              role: 'bot',
              text: faqMatch.response,
              suggestions: faqMatch.suggestions,
            },
          ])
          setTyping(false)
        }, 400 + Math.random() * 300)
        return
      }

      // 2. Fallback to API route
      try {
        const history = messages.map(m => ({
          role: m.role,
          text: m.text,
        }))

        const response = await fetch('/api/saarthi-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: query, history }),
        })

        if (!response.ok) throw new Error('AI request failed')

        const data = await response.json()
        if (data.text) {
          setMessages(prev => [
            ...prev,
            {
              role: 'bot',
              text: data.text,
              suggestions: data.suggestions || ['Browse Services', 'Project Consultation', 'Pricing & Documentation'],
            },
          ])
        } else {
          throw new Error('Empty response')
        }
      } catch {
        // 3. Final Fallback
        setMessages(prev => [...prev, { ...FALLBACK_RESPONSE }])
      } finally {
        setTyping(false)
      }
    },
    [messages]
  )

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!callbackPhone.trim()) return

    setCallbackSubmitted(true)
    setTimeout(() => {
      setShowCallbackModal(false)
      setCallbackSubmitted(false)
      const userPhone = callbackPhone.trim()
      const userName = callbackName.trim() || 'Client'
      setCallbackName('')
      setCallbackPhone('')

      setMessages(prev => [
        ...prev,
        {
          role: 'bot',
          text: `📞 Callback Request Received!\n\nThank you ${userName}. Our senior project advisor will call you at +91 ${userPhone} within 15 minutes.\n\nIn the meantime, feel free to ask me any questions about our scopes, pricing, or deliverables!`,
          suggestions: ['Browse Services', 'Pricing & Documentation', 'How to start?'],
        },
      ])
    }, 1200)
  }

  const lastBotMsg = [...messages].reverse().find(m => m.role === 'bot')
  const currentSuggestions = lastBotMsg?.suggestions ?? []

  return (
    <>
      {/* ────────────────────────────────────────────────────────
          Floating Launcher Button – Saarthi 2.0 Official Emblem & Pill
          ──────────────────────────────────────────────────────── */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 group">
        {/* Tooltip Aligned Inside Container (Never Clips on Viewport Right Edge) */}
        {!open && (
          <div
            role="tooltip"
            className="hidden sm:block absolute right-0 bottom-full mb-3 px-3 py-1.5 rounded-xl bg-[#0A1120]/95 backdrop-blur-md text-white text-xs font-semibold tracking-wide whitespace-nowrap shadow-2xl border border-teal-500/40 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 transform group-hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-bold">Saarthi 2.0</span>
              <span className="text-slate-400">•</span>
              <span className="text-teal-300">AI Project Advisor</span>
            </div>
            {/* Tooltip Caret Pointer */}
            <div className="absolute right-6 -bottom-1 w-2 h-2 bg-[#0A1120] border-r border-b border-teal-500/40 rotate-45" />
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(!open)}
          className={`flex items-center cursor-pointer transition-all duration-300 border-0 outline-none select-none ${
            open
              ? 'w-12 h-12 sm:w-13 sm:h-13 rounded-full justify-center bg-[#0A1120] text-white ring-2 ring-teal-500 shadow-[0_8px_25px_rgba(13,148,136,0.35)] hover:bg-slate-900'
              : 'rounded-full bg-[#0A1120] text-white ring-2 ring-[#0D9488]/80 hover:ring-[#14B8A6] shadow-[0_8px_30px_rgba(13,148,136,0.4)] hover:shadow-[0_12px_35px_rgba(13,148,136,0.55)] p-1 sm:pl-1.5 sm:pr-4 sm:py-1.5'
          }`}
          aria-label={open ? 'Close Saarthi 2.0 chat' : 'Open Saarthi 2.0 AI Advisor'}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span
                key="close"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
                className="text-white flex items-center justify-center"
              >
                <X className="w-5 h-5 text-white" />
              </motion.span>
            ) : (
              <motion.div
                key="launcher"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2.5"
              >
                {/* Circular Saarthi 2.0 Avatar Badge with Dual Indicators */}
                <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full shrink-0">
                  <div className="w-full h-full rounded-full ring-2 ring-teal-400/90 overflow-hidden bg-slate-900 shadow-inner">
                    <img
                      src="/images/saarthi-2-logo.jpg"
                      alt="Saarthi 2.0"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = '/saarthi-2-logo.jpg'
                      }}
                    />
                  </div>

                  {/* Pulsing Green Online Status Dot (Top-Right) */}
                  <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 pointer-events-none">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#0A1120]"></span>
                  </span>

                  {/* MessageSquare Chat Icon Badge (Bottom-Left) */}
                  <span className="absolute -bottom-1 -left-1 w-5 h-5 rounded-full bg-[#0E9E83] text-white flex items-center justify-center border-2 border-[#0A1120] shadow-sm group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-2.5 h-2.5 fill-current" />
                  </span>
                </div>

                {/* Attached Pill Text Label (Desktop) */}
                <div className="hidden sm:flex flex-col items-start text-left leading-tight pr-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white tracking-wide group-hover:text-teal-200 transition-colors">
                      Ask Saarthi 2.0
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
                  </div>
                  <span className="text-[10px] text-teal-300/80 font-medium tracking-normal mt-0.5">
                    AI Project Advisor
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* ────────────────────────────────────────────────────────
          Chat Window – Matching screenshot_1340 & Screenshot 2
          ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 22, scale: 0.94 }}
            transition={{ type: 'spring', damping: 26, stiffness: 360 }}
            className="ks-chat-window fixed bottom-20 right-3 sm:right-6 z-50 w-[calc(100vw-24px)] max-w-[390px] sm:w-[410px] overflow-hidden flex flex-col bg-white dark:bg-[#070D18] text-slate-800 dark:text-slate-100 rounded-2xl shadow-[0_20px_60px_rgba(15,23,42,0.22),0_0_0_1px_rgba(15,23,42,0.08)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.08)] border border-slate-200 dark:border-slate-800"
            style={{ maxHeight: 'calc(84vh - 20px)', height: '620px' }}
          >
            {/* Header Lockup */}
            <div className="px-3.5 py-3 bg-white dark:bg-[#0B1322] border-b border-slate-100 dark:border-slate-800/90 flex items-center justify-between gap-2 flex-shrink-0">
              {/* Brand Identity */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative w-9 h-9 rounded-full ring-2 ring-teal-500/30 dark:ring-teal-400/50 overflow-hidden flex-shrink-0 bg-[#090D16]">
                  <img
                    src="/images/saarthi-2-logo.jpg"
                    alt="Saarthi 2.0 Logo"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src = '/saarthi-2-logo.jpg'
                    }}
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white dark:border-[#0B1322]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[14px] font-bold text-slate-900 dark:text-white tracking-tight leading-none">
                      Saarthi 2.0
                    </span>
                    <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60 leading-none">
                      Enterprise
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-500 dark:text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
                    <span className="truncate font-medium">Online • Voice + AI Advisor</span>
                  </div>
                </div>
              </div>

              {/* Header Right Actions */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {/* 📞 Callback Button */}
                <button
                  onClick={() => setShowCallbackModal(true)}
                  className="px-2 py-1 rounded-md text-[11px] font-bold bg-amber-50 dark:bg-amber-950/80 hover:bg-amber-100 dark:hover:bg-amber-900/90 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-700/60 transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
                  title="Request Instant Callback"
                >
                  <span>📞</span>
                  <span>Callback</span>
                </button>

                {/* WhatsApp Direct Link */}
                <a
                  href="https://wa.me/918595025753?text=Hi%20Karya%20Saarthi%2C%20I%20am%20chatting%20with%20Saarthi%202.0%20and%20would%20like%20live%20WhatsApp%20support."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-1 rounded-md text-[11px] font-bold bg-[#25D366] hover:bg-[#20ba5a] text-white transition-colors flex items-center gap-1 shadow-sm"
                  title="Chat on WhatsApp"
                >
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>

                {/* Close Button */}
                <button
                  onClick={() => setOpen(false)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ml-0.5 text-base font-bold cursor-pointer"
                  aria-label="Close chat"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* In-Widget Callback Modal */}
            <AnimatePresence>
              {showCallbackModal && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 bg-amber-50/95 dark:bg-[#101c2e] border-b border-amber-200 dark:border-amber-800/60 z-10 text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                      <span>📞</span> Request 15-Min Specialist Callback
                    </span>
                    <button
                      onClick={() => setShowCallbackModal(false)}
                      className="text-xs text-amber-700 dark:text-slate-400 hover:text-amber-950 dark:hover:text-white font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  {callbackSubmitted ? (
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 py-2">
                      ✅ Request submitted! An advisor will call you shortly.
                    </div>
                  ) : (
                    <form onSubmit={handleCallbackSubmit} className="space-y-2">
                      <input
                        type="text"
                        placeholder="Your Full Name"
                        value={callbackName}
                        onChange={e => setCallbackName(e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded border border-amber-300 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:ring-1 focus:ring-amber-500 dark:focus:ring-teal-500"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="10-digit Phone Number *"
                        value={callbackPhone}
                        onChange={e => setCallbackPhone(e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded border border-amber-300 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:ring-1 focus:ring-amber-500 dark:focus:ring-teal-500"
                      />
                      <div className="flex gap-2 justify-end pt-1">
                        <button
                          type="button"
                          onClick={() => setShowCallbackModal(false)}
                          className="px-2.5 py-1 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded shadow-sm cursor-pointer"
                        >
                          Submit
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages Feed Area */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 bg-slate-50/70 dark:bg-[#070D18] text-[13px] leading-relaxed">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'bot' && (
                    <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-teal-500/30 dark:ring-teal-400/50 bg-[#090D16] mt-0.5">
                      <img
                        src="/images/saarthi-2-logo.jpg"
                        alt="Saarthi 2.0"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          ;(e.target as HTMLImageElement).src = '/saarthi-2-logo.jpg'
                        }}
                      />
                    </div>
                  )}
                  <div
                    className={`max-w-[84%] px-3.5 py-2.5 rounded-2xl whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-gradient-to-r from-[#0B2545] to-[#0D9488] text-white rounded-tr-xs shadow-sm font-medium'
                        : 'bg-white dark:bg-[#0F1A2E] text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-800 rounded-tl-xs shadow-xs'
                    }`}
                  >
                    {m.text}

                    {/* Prompt Cards from screenshot_1340 inside initial greeting */}
                    {i === 0 && m.role === 'bot' && (
                      <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-slate-700/60">
                        <div className="text-[11px] font-bold text-slate-500 dark:text-teal-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400" />
                          <span>Quick Explorations</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {PROMPT_CARDS.map(card => (
                            <button
                              key={card.title}
                              onClick={() => send(card.prompt)}
                              className="ks-chat-card text-left p-2.5 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/60 dark:bg-[#132238] hover:bg-teal-50/70 dark:hover:bg-[#1A2E4C] hover:border-teal-300 dark:hover:border-teal-400 transition-all group flex flex-col justify-between cursor-pointer shadow-2xs"
                            >
                              <div className="ks-chat-card-title flex items-center gap-1.5 text-teal-700 dark:text-teal-300 font-bold text-[11.5px] group-hover:text-teal-900 dark:group-hover:text-teal-200">
                                <span className="ks-chat-card-icon p-1 rounded-md bg-white dark:bg-teal-950/80 border border-slate-200/70 dark:border-teal-700/60 text-teal-600 dark:text-teal-300 shadow-2xs">
                                  {card.icon}
                                </span>
                                <span className="leading-tight">{card.title}</span>
                              </div>
                              <span className="ks-chat-card-desc text-[10.5px] text-slate-500 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                                {card.desc}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-teal-500/30 dark:ring-teal-400/50 bg-[#090D16]">
                    <img
                      src="/images/saarthi-2-logo.jpg"
                      alt="Saarthi 2.0"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        ;(e.target as HTMLImageElement).src = '/saarthi-2-logo.jpg'
                      }}
                    />
                  </div>
                  <div className="px-3.5 py-2.5 rounded-2xl bg-white dark:bg-[#0F1A2E] border border-slate-200 dark:border-slate-800 rounded-tl-xs flex items-center gap-1.5 shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={msgEndRef} />
            </div>

            {/* Suggestion Chips */}
            {currentSuggestions.length > 0 && !typing && (
              <div className="px-3 py-2 bg-white dark:bg-[#0B1322] border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none flex-shrink-0">
                {currentSuggestions.map(s => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="ks-chat-pill px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-50 dark:bg-slate-800/90 hover:bg-teal-50 dark:hover:bg-teal-950/70 text-slate-700 dark:text-slate-200 hover:text-teal-700 dark:hover:text-teal-300 border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-600 transition-colors whitespace-nowrap cursor-pointer flex-shrink-0"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar with Voice Microphone */}
            <div className="p-2.5 bg-white dark:bg-[#0B1322] border-t border-slate-200/80 dark:border-slate-800 flex flex-col gap-2 flex-shrink-0">
              {/* 1. Microphone Blocked In Browser Guidance Card (Appears if user's browser blocked mic) */}
              {micPermissionError && (
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50/80 dark:from-amber-950/80 dark:to-orange-950/60 border border-amber-300 dark:border-amber-700/80 text-amber-950 dark:text-amber-100 text-xs flex flex-col gap-2 shadow-md animate-in fade-in duration-200">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-200 text-xs">
                      <span className="text-base">🎙️</span>
                      <span>Microphone Access Unblock Required</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMicPermissionError(false)}
                      className="text-amber-600 dark:text-amber-400 hover:text-amber-950 dark:hover:text-white font-bold px-1.5 py-0.5 rounded cursor-pointer"
                      title="Dismiss"
                      aria-label="Dismiss notice"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-amber-900 dark:text-amber-200">
                    Your browser has microphone set to <strong>Blocked</strong> for this site.
                  </p>
                  <div className="bg-white/90 dark:bg-black/40 p-2.5 rounded-lg border border-amber-200/80 dark:border-amber-800/80 text-[11px] space-y-1.5 text-slate-800 dark:text-slate-200">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                      <span>✓ How to Enable in 3 Seconds:</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-amber-200 dark:bg-amber-800 text-[10px] font-bold flex items-center justify-center shrink-0">1</span>
                      <span>Look at your address bar top-left (near <code>https://...</code>).</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-amber-200 dark:bg-amber-800 text-[10px] font-bold flex items-center justify-center shrink-0">2</span>
                      <span>Click the <strong>🔒 Lock icon</strong> (or tune permissions icon).</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-amber-200 dark:bg-amber-800 text-[10px] font-bold flex items-center justify-center shrink-0">3</span>
                      <span>Change <strong>Microphone</strong> from <em>Block</em> to <strong>Allow</strong>.</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-amber-200 dark:bg-amber-800 text-[10px] font-bold flex items-center justify-center shrink-0">4</span>
                      <span>Click the 🎙️ mic button below and speak!</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Generic Mic Error Notification */}
              {micErrorMsg && (
                <div className="px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs flex items-center justify-between">
                  <span>{micErrorMsg}</span>
                  <button
                    type="button"
                    onClick={() => setMicErrorMsg('')}
                    className="text-red-500 hover:text-red-800 dark:hover:text-red-100 font-bold ml-2 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* 3. ChatGPT-style Live Audio Waveform & Status when Listening */}
              {isListening && (
                <div className="flex items-center justify-between px-3 py-2 bg-gradient-to-r from-emerald-500/10 via-teal-500/15 to-emerald-500/10 dark:from-emerald-950/70 dark:via-teal-950/80 dark:to-emerald-950/70 border border-emerald-400/50 dark:border-emerald-600/60 rounded-xl text-xs shadow-xs">
                  <div className="flex items-center gap-2.5">
                    {/* Live Audio Visualizer Wave */}
                    <div className="flex items-center gap-1 h-4">
                      <span className="w-1 bg-emerald-500 rounded-full animate-bounce h-2.5" />
                      <span className="w-1 bg-teal-500 rounded-full animate-bounce h-4 [animation-delay:0.15s]" />
                      <span className="w-1 bg-emerald-600 rounded-full animate-bounce h-3 [animation-delay:0.3s]" />
                      <span className="w-1 bg-teal-400 rounded-full animate-bounce h-4.5 [animation-delay:0.1s]" />
                      <span className="w-1 bg-emerald-500 rounded-full animate-bounce h-2 [animation-delay:0.25s]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-[12px] text-emerald-900 dark:text-emerald-200 leading-tight">
                        Listening in {VOICE_LANGUAGES.find(l => l.code === selectedVoiceLang)?.label || 'English'}...
                      </span>
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-400">
                        Speak naturally • Tap mic or Done when finished
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={toggleSpeechMic}
                    className="px-2.5 py-1 rounded-lg bg-red-500 hover:bg-red-600 active:scale-95 text-white font-semibold text-[11px] shadow-xs transition-all cursor-pointer flex items-center gap-1"
                    title="Stop listening and keep dictated text"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                    <span>Done</span>
                  </button>
                </div>
              )}

              {/* 4. Multi-Language & All-Country Voice Selector Bar */}
              <div className="flex items-center justify-between text-[11px] px-1 text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-1">
                  <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 mr-0.5">Voice:</span>
                  {/* English Fast Pill */}
                  <button
                    type="button"
                    onClick={() => changeVoiceLang('en-IN')}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                      selectedVoiceLang === 'en-IN'
                        ? 'bg-[#0E9E83] text-white shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                    title="Speak in English (India)"
                  >
                    🇮🇳 English
                  </button>
                  {/* Hindi Fast Pill */}
                  <button
                    type="button"
                    onClick={() => changeVoiceLang('hi-IN')}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                      selectedVoiceLang === 'hi-IN'
                        ? 'bg-[#0E9E83] text-white shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                    title="हिन्दी में बोलें (Hindi Voice Dictation)"
                  >
                    🇮🇳 हिन्दी
                  </button>
                </div>

                {/* All Countries / Languages Dropdown */}
                <div className="flex items-center gap-1">
                  <select
                    value={selectedVoiceLang}
                    onChange={e => changeVoiceLang(e.target.value)}
                    className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-md px-1.5 py-0.5 text-[10.5px] font-medium outline-none cursor-pointer hover:border-teal-500 transition-colors"
                    title="Select any Country or Language for Voice Dictation"
                    aria-label="Select Country or Language"
                  >
                    <optgroup label="India & Regional">
                      <option value="en-IN">🇮🇳 English (India)</option>
                      <option value="hi-IN">🇮🇳 हिन्दी (Hindi)</option>
                      <option value="bn-IN">🇮🇳 বাংলা (Bengali)</option>
                      <option value="mr-IN">🇮🇳 मराठी (Marathi)</option>
                      <option value="te-IN">🇮🇳 తెలుగు (Telugu)</option>
                      <option value="ta-IN">🇮🇳 தமிழ் (Tamil)</option>
                      <option value="gu-IN">🇮🇳 ગુજરાતી (Gujarati)</option>
                      <option value="kn-IN">🇮🇳 ಕನ್ನಡ (Kannada)</option>
                      <option value="ml-IN">🇮🇳 മലയാളം (Malayalam)</option>
                      <option value="pa-IN">🇮🇳 ਪੰਜਾਬੀ (Punjabi)</option>
                      <option value="ur-IN">🇮🇳 اردو (Urdu)</option>
                    </optgroup>
                    <optgroup label="Global Countries">
                      <option value="en-US">🇺🇸 English (US)</option>
                      <option value="en-GB">🇬🇧 English (UK)</option>
                      <option value="en-AU">🇦🇺 English (Australia)</option>
                      <option value="en-CA">🇨🇦 English (Canada)</option>
                      <option value="en-SG">🇸🇬 English (Singapore)</option>
                      <option value="en-AE">🇦🇪 English (UAE / Dubai)</option>
                      <option value="ar-SA">🇸🇦 العربية (Arabic)</option>
                      <option value="es-ES">🇪🇸 Español (Spain)</option>
                      <option value="fr-FR">🇫🇷 Français (French)</option>
                      <option value="de-DE">🇩🇪 Deutsch (German)</option>
                      <option value="it-IT">🇮🇹 Italiano (Italian)</option>
                      <option value="pt-BR">🇧🇷 Português (Brazil)</option>
                      <option value="ru-RU">🇷🇺 Русский (Russian)</option>
                      <option value="ja-JP">🇯🇵 日本語 (Japanese)</option>
                      <option value="zh-CN">🇨🇳 中文 (Mandarin)</option>
                      <option value="ko-KR">🇰🇷 한국어 (Korean)</option>
                      <option value="tr-TR">🇹🇷 Türkçe (Turkey)</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div className="ks-chat-input-bar flex items-center gap-1.5 bg-slate-50 dark:bg-[#101A2C] border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 focus-within:ring-2 focus-within:ring-teal-500/30 focus-within:border-teal-500 transition-all">
                {/* Voice Microphone Dictation Button */}
                <button
                  type="button"
                  onClick={toggleSpeechMic}
                  className={`p-1.5 rounded-lg transition-all flex items-center justify-center cursor-pointer ${
                    isListening
                      ? 'bg-red-500 text-white animate-pulse shadow-md shadow-red-500/40 scale-110'
                      : 'text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                  title={isListening ? 'Listening... Tap to stop' : `Tap mic to speak (${selectedVoiceLang === 'hi-IN' ? 'हिन्दी' : 'English'})`}
                  aria-label={isListening ? 'Stop voice dictation' : 'Start voice dictation'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" x2="12" y1="19" y2="22" />
                  </svg>
                </button>

                {/* Input Text Field */}
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && send(input)}
                  placeholder={
                    isListening
                      ? `Listening in ${selectedVoiceLang === 'hi-IN' ? 'हिन्दी' : 'English'}... Speak now 🎙️`
                      : `Type a message or tap mic (${selectedVoiceLang === 'hi-IN' ? 'हिन्दी' : 'English'})...`
                  }
                  className="flex-1 bg-transparent border-0 text-slate-800 dark:text-white text-[13px] placeholder-slate-400 dark:placeholder-slate-500 outline-none"
                />

                {/* Send Button */}
                <button
                  type="button"
                  onClick={() => send(input)}
                  disabled={!input.trim()}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    input.trim()
                      ? 'bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-sm cursor-pointer'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                  }`}
                  aria-label="Send message"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </div>

              {/* Verified Documentation Footnote (from screenshot_1340) */}
              <div className="flex items-center justify-center gap-1.5 text-[10.5px] text-slate-400 dark:text-slate-400 text-center font-normal">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-teal-600 dark:text-teal-400">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Saarthi 2.0 retrieves context from verified Karya Saarthi documentation.</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        /* Chatbot Dark Mode High-Contrast Rules */
        :global(html.dark) .ks-chat-window,
        :global([data-theme="dark"]) .ks-chat-window {
          background-color: #070D18 !important;
          border-color: #1e293b !important;
          color: #f8fafc !important;
        }
        :global(html.dark) .ks-chat-card,
        :global([data-theme="dark"]) .ks-chat-card {
          background-color: #132238 !important;
          border-color: #334155 !important;
        }
        :global(html.dark) .ks-chat-card:hover,
        :global([data-theme="dark"]) .ks-chat-card:hover {
          background-color: #1A2E4C !important;
          border-color: #2dd4bf !important;
        }
        :global(html.dark) .ks-chat-card-title,
        :global([data-theme="dark"]) .ks-chat-card-title {
          color: #5eead4 !important;
        }
        :global(html.dark) .ks-chat-card-icon,
        :global([data-theme="dark"]) .ks-chat-card-icon {
          background-color: rgba(13, 148, 136, 0.25) !important;
          border-color: rgba(45, 212, 191, 0.4) !important;
          color: #2dd4bf !important;
        }
        :global(html.dark) .ks-chat-card-desc,
        :global([data-theme="dark"]) .ks-chat-card-desc {
          color: #cbd5e1 !important;
        }
        :global(html.dark) .ks-chat-pill,
        :global([data-theme="dark"]) .ks-chat-pill {
          background-color: #121e33 !important;
          border-color: #334155 !important;
          color: #cbd5e1 !important;
        }
        :global(html.dark) .ks-chat-pill:hover,
        :global([data-theme="dark"]) .ks-chat-pill:hover {
          background-color: #1a3254 !important;
          border-color: #2dd4bf !important;
          color: #5eead4 !important;
        }
        :global(html.dark) .ks-chat-input-bar,
        :global([data-theme="dark"]) .ks-chat-input-bar {
          background-color: #101c2e !important;
          border-color: #334155 !important;
        }
        :global(html.dark) .ks-chat-input-bar input,
        :global([data-theme="dark"]) .ks-chat-input-bar input {
          color: #ffffff !important;
        }
        :global(html.dark) .ks-chat-input-bar input::placeholder,
        :global([data-theme="dark"]) .ks-chat-input-bar input::placeholder {
          color: #94a3b8 !important;
        }
      `}</style>
    </>
  )
}
