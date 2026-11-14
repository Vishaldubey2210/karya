import { NextResponse } from 'next/server'

interface ChatMessage {
  role: 'user' | 'assistant' | 'bot' | 'system'
  text?: string
  content?: string
}

const SAARTHI_SYSTEM_PROMPT = `You are Saarthi AI, the official and helpful virtual project & academic solutions consultant for Karya Saarthi (Global Project Solutions).

About Karya Saarthi:
- We deliver transparent, milestone-protected solutions across Academic Research, Software Engineering, Digital Marketing, and Business Consulting.
- We don't just complete projects; we guide clients with high-standard execution, comprehensive walkthroughs, and 100% original work.

Core Quick Services & Typical Pricing (in INR ₹):
1. Saarthi Express (Fast 1–24 Hour Turnaround):
   - Thesis & Dissertation Formatting (APA, MLA, IEEE, Harvard): ₹500 (Delivery in 4h)
   - AI Content Humanisation (Bypass AI Detectors like Turnitin/GPTZero): ₹500 (Delivery in 4h)
   - Urgent Plagiarism Removal & Rewriting (<5% similarity guaranteed): ₹800 (Delivery in 4h)
   - Abstract & Executive Summary Drafting: ₹300 (Delivery in 4h)
   - Synopsis & Research Proposal Formatting: ₹500 (Delivery in 4h)
   - Citation & Bibliography Alignment (BibTeX, Mendeley, Zotero): ₹300 (Delivery in 4h)
   - Presentation / PPT Slide Deck Redesign: ₹500 (Delivery in 4h)
   - Resume / CV Formatting & Keyword Optimization: ₹400 (Delivery in 4h)
   - Code Bug Fixing, Script Debugging & Error Resolution: ₹600 (Delivery in 4h)
   - Video Reel / Short Editing for Creators: ₹500 (Delivery in 4h)

2. Comprehensive Academic Solutions:
   - Master's Thesis: ₹15,000 – ₹25,000 (Includes research, writing, revisions, and defense/viva preparation)
   - PhD Thesis & Chapters: Custom milestone pricing based on research scope
   - Research Paper (Scopus/UGC CARE ready): ₹5,000 – ₹8,000
   - College Assignments: ₹500 – ₹3,000

3. Software & Web Development:
   - Modern Responsive Websites & Web Apps: ₹10,000 – ₹30,000
   - Tech Stack: React, Next.js, Node.js, Python, Tailwind, PostgreSQL, Supabase
   - Custom API Integrations, Database Design & Cloud Deployment

Tone & Guidelines:
- Helpful, polite, professional, and concise. You can speak English, Hindi, and Hinglish naturally.
- State prices clearly in ₹ (INR) and express delivery timeframes (1 to 24 hours).
- Guide users with clear calls-to-action:
  * "Click 'Get Started' on any service card on this page to submit an enquiry."
  * "Click 'Get Estimate' in the top navigation bar for a custom quote tailored to your project requirements."
  * "For immediate live support from our technical advisors, message us on WhatsApp at +91-8595025753 or email support@karyasaarthi.com."
- Keep your answers structured, easy to read, and highlight key benefits.`

// Fallback intelligent knowledge response when no external LLM API key is set yet
function getSmartFallbackResponse(query: string): { text: string; suggestions: string[] } {
  const q = query.toLowerCase()

  if (q.includes('price') || q.includes('cost') || q.includes('rate') || q.includes('how much') || q.includes('fee')) {
    return {
      text: `Here is our transparent pricing for popular services:\n\n⚡ **Saarthi Express (1–4 Hr Delivery):**\n• Thesis Formatting (APA/IEEE): ₹500\n• AI Content Humanisation: ₹500\n• Plagiarism Removal & Rewriting: ₹800\n• Synopsis Formatting: ₹500\n• Code Bug Fixing: ₹600\n\n🎓 **Full Academic Projects:**\n• Master's Thesis: ₹15,000 - ₹25,000\n• Research Paper: ₹5,000 - ₹8,000\n\n💻 **Software & Web Development:**\n• Responsive Website: ₹10,000 - ₹30,000\n\nClick **"Get Started"** on any card or **"Get Estimate"** above for an exact quote!`,
      suggestions: ['Thesis Formatting', 'Plagiarism Removal', 'How fast can you deliver?', 'WhatsApp Support'],
    }
  }

  if (q.includes('thesis') || q.includes('format') || q.includes('apa') || q.includes('ieee') || q.includes('dissertation')) {
    return {
      text: `We specialize in Academic Thesis & Dissertation solutions! 🎓\n\n✅ **APA / MLA / IEEE / Harvard Formatting:** ₹500 (Express 4-Hour delivery)\n✅ **Complete Master's Thesis:** ₹15,000 - ₹25,000 (Includes research, formatting, Turnitin report & viva preparation)\n✅ **PhD Thesis Guidance:** Custom scope\n\nWould you like an instant quote for your thesis topic? Click **"Get Started"** or message us directly!`,
      suggestions: ['Pricing details', 'Turnaround time', 'Plagiarism check', 'WhatsApp Support'],
    }
  }

  if (q.includes('plag') || q.includes('turnitin') || q.includes('ai') || q.includes('human') || q.includes('bypass') || q.includes('detector')) {
    return {
      text: `Yes! We guarantee **<5% plagiarism** and natural human writing: 🛡️\n\n• **AI Content Humanisation:** ₹500 (Bypasses Turnitin AI & GPTZero naturally)\n• **Urgent Plagiarism Removal & Rewriting:** ₹800 (Delivered within 4 hours with official Turnitin report)\n\nAll rewrites preserve your core academic citations and technical meaning. Click **"Get Started"** on the Plagiarism card to begin!`,
      suggestions: ['Plagiarism Removal ₹800', 'AI Humanisation ₹500', 'Turnaround time'],
    }
  }

  if (q.includes('time') || q.includes('fast') || q.includes('urgent') || q.includes('deadline') || q.includes('speed') || q.includes('hours') || q.includes('day')) {
    return {
      text: `We are built for urgent deadlines! ⚡\n\n• **Saarthi Express:** Delivered within **1 to 4 hours** (Formatting, AI removal, Bug fix, PPT)\n• **Research Papers:** 2–3 days\n• **Master's Thesis:** 4–5 days\n\nWhat is your deadline? Click **"Get Started"** on your chosen service card so our specialist can start immediately!`,
      suggestions: ['Express Services', 'Pricing in INR', 'Talk on WhatsApp'],
    }
  }

  if (q.includes('web') || q.includes('app') || q.includes('code') || q.includes('software') || q.includes('python') || q.includes('bug')) {
    return {
      text: `Our Engineering division builds production-ready software solutions: 💻\n\n• **Express Code Bug Fixing:** ₹600 (Under 4 hours)\n• **Responsive Web Development:** ₹10,000 – ₹30,000 (React, Next.js, Tailwind)\n• **Full-Stack Web Applications & Portals:** Custom milestone quote\n\nTell us your tech stack or requirements, or click **"Get Estimate"** to discuss your project architecture!`,
      suggestions: ['Code Bug Fix ₹600', 'Web Development', 'Get Estimate'],
    }
  }

  return {
    text: `Namaste! 👋 I am **Saarthi AI**, your project and academic solutions advisor.\n\nI can assist you with:\n1. ⚡ **Express 4-Hour Services** (Thesis formatting, AI humanisation, Plagiarism removal, Code fix)\n2. 📚 **Academic Thesis & Papers** (Turnitin verified, APA/IEEE format, viva guidance)\n3. 💻 **Software & Web Applications** (Next.js, Python, full-stack)\n4. 💰 **Transparent Pricing & Turnaround Times**\n\nHow can I help you today?`,
    suggestions: ['Explore Express Services', 'Pricing in INR', 'How to Get Estimate', 'WhatsApp Support'],
  }
}

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    const geminiKey = process.env.GEMINI_API_KEY
    const openaiKey = process.env.OPENAI_API_KEY
    const metaApiUrl = process.env.META_AI_API_URL
    const metaApiKey = process.env.META_AI_API_KEY

    // 1. Try Google Gemini API if GEMINI_API_KEY is present
    if (geminiKey) {
      try {
        const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = []

        if (Array.isArray(history)) {
          history.forEach((h: { role: 'user' | 'bot' | 'assistant' | 'model'; text?: string; content?: string }) => {
            const txt = h.text || h.content || ''
            if (txt) {
              contents.push({
                role: h.role === 'user' ? 'user' : 'model',
                parts: [{ text: txt }],
              })
            }
          })
        }

        contents.push({
          role: 'user',
          parts: [{ text: message }],
        })

        // Use gemini-2.0-flash with fallback to gemini-1.5-flash
        const modelName = process.env.GEMINI_MODEL || 'gemini-2.0-flash'
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${geminiKey}`

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents,
            systemInstruction: {
              parts: [{ text: SAARTHI_SYSTEM_PROMPT }],
            },
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 800,
            },
          }),
        })

        if (res.ok) {
          const data = await res.json()
          const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text
          if (candidateText) {
            return NextResponse.json({
              text: candidateText,
              provider: 'gemini',
              suggestions: ['Tell me about pricing', 'How fast can you deliver?', 'Get Estimate'],
            })
          }
        }
      } catch (err) {
        console.warn('Gemini API call failed, trying next provider:', err)
      }
    }

    // 2. Try OpenAI API if OPENAI_API_KEY is present
    if (openaiKey) {
      try {
        const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
          { role: 'system', content: SAARTHI_SYSTEM_PROMPT },
        ]

        if (Array.isArray(history)) {
          history.forEach((h: { role: 'user' | 'bot' | 'assistant'; text?: string; content?: string }) => {
            const txt = h.text || h.content || ''
            if (txt) {
              messages.push({
                role: h.role === 'user' ? 'user' : 'assistant',
                content: txt,
              })
            }
          })
        }

        messages.push({ role: 'user', content: message })

        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${openaiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
            messages,
            temperature: 0.7,
            max_tokens: 600,
          }),
        })

        if (res.ok) {
          const data = await res.json()
          const reply = data.choices?.[0]?.message?.content
          if (reply) {
            return NextResponse.json({
              text: reply,
              provider: 'openai',
              suggestions: ['Tell me about pricing', 'How fast can you deliver?', 'Get Estimate'],
            })
          }
        }
      } catch (err) {
        console.warn('OpenAI API call failed, trying next provider:', err)
      }
    }

    // 3. Try Meta AI endpoint if configured
    if (metaApiUrl && metaApiKey) {
      try {
        const messages = [
          { role: 'system', content: SAARTHI_SYSTEM_PROMPT },
        ]

        if (Array.isArray(history)) {
          history.forEach((h: { role: 'user' | 'bot' | 'assistant'; text?: string; content?: string }) => {
            const txt = h.text || h.content || ''
            if (txt) {
              messages.push({
                role: h.role === 'user' ? 'user' : 'assistant',
                content: txt,
              })
            }
          })
        }

        messages.push({ role: 'user', content: message })

        const res = await fetch(metaApiUrl, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${metaApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'meta-llama/Llama-3-8b-instruct',
            messages,
            temperature: 0.7,
            max_tokens: 500,
          }),
        })

        if (res.ok) {
          const data = await res.json()
          const reply = data.choices?.[0]?.message?.content || data.response || data.text
          if (reply) {
            return NextResponse.json({
              text: reply,
              provider: 'meta-ai',
              suggestions: ['Tell me about pricing', 'How fast can you deliver?', 'Get Estimate'],
            })
          }
        }
      } catch (err) {
        console.warn('Meta AI call failed, falling back:', err)
      }
    }

    // 4. Smart Knowledge-Base Fallback (Always reliable, 0 downtime, instant response)
    const smartResponse = getSmartFallbackResponse(message)
    return NextResponse.json({
      text: smartResponse.text,
      provider: 'knowledge-engine',
      suggestions: smartResponse.suggestions,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process chat' },
      { status: 500 }
    )
  }
}
