import { NextResponse } from 'next/server'
import {
  retrieveSaarthiRAG,
  buildSaarthiMasterPrompt,
  syncLeadToCRM,
} from '@/lib/saarthiRAG'

// Fallback intelligent knowledge response when external LLM APIs are offline
function getSmartFallbackResponse(
  query: string,
  ragResult: ReturnType<typeof retrieveSaarthiRAG>
): { text: string; suggestions: string[] } {
  const q = query.toLowerCase()

  // If domain guide matched, return structured pedagogical response
  if (ragResult.matchedGuides.length > 0) {
    const guide = ragResult.matchedGuides[0]
    const servicesList = ragResult.topServices
      .slice(0, 3)
      .map((s) => `• **${s.title}** (${s.vertical}): ${s.price}`)
      .join('\n')

    return {
      text: `Namaste! As your **Saarthi 2.0 Global Guide**, here is a step-by-step framework for **${guide.title}**:\n\n### 📘 Academic & Technical Roadmap:\n${guide.keyConcepts.map((c, i) => `${i + 1}. **${c}**`).join('\n')}\n\n💡 **Mentor's Advice:** ${guide.teachingAdvice}\n\n---\n### 🚀 Recommended Karya Saarthi Solutions:\n${servicesList || '• Comprehensive Project Guidance & Custom Execution'}\n\nNeed hands-on expert execution or urgent delivery? You can connect directly with our human specialists on WhatsApp at **+91 85950 25753** or email **support@karyasaarthi.com**.`,
      suggestions: [
        'Talk on WhatsApp',
        'Pricing & Timelines',
        'Schedule Free Consultation',
        'Explore KS Hub',
      ],
    }
  }

  if (
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('rate') ||
    q.includes('how much') ||
    q.includes('fee')
  ) {
    return {
      text: `Here is our transparent pricing structure across our key verticals:\n\n⚡ **Saarthi Express (1–4 Hr Delivery):**\n• Thesis & Formatting (APA/IEEE/Harvard): ₹500\n• AI Content Humanisation (Turnitin-safe): ₹500\n• Urgent Plagiarism Removal & Rewriting: ₹800\n• Code Bug Fixing & Debugging: ₹600\n\n🎓 **Academic & Research Solutions:**\n• Master's Thesis: ₹15,000 – ₹25,000\n• Research Paper (Scopus / UGC CARE): ₹5,000 – ₹8,000\n\n💻 **Software & Engineering:**\n• Responsive Website / Web App: ₹10,000 – ₹30,000\n\n🎨 **Saarthi Craft (Physical & 3D Models):**\n• B.Ed TLM, Working Science & Robotics Models: ₹500 – ₹15,000\n\nClick **"Start Your Project"** or **"Schedule Free Consultation"** for a detailed milestone quote!`,
      suggestions: [
        'Thesis Formatting',
        'Plagiarism Removal',
        'Code Bug Fix',
        'Talk on WhatsApp',
      ],
    }
  }

  if (q.includes('craft') || q.includes('model') || q.includes('tlm')) {
    return {
      text: `Welcome to **Saarthi Craft**! 🎨 We design and craft physical, working, and 3D educational models:\n\n• **B.Ed TLM & Teaching Aids:** Chart models, interactive learning kits\n• **Science Exhibition & Robotics:** Working physics, chemistry & automated models\n• **Medical & Nursing Demonstrators:** Anatomical models & organ kits\n\nAll models are handcrafted by artisans and delivered safely pan-India within 3-7 days. Would you like a catalog or custom quote?`,
      suggestions: ['B.Ed TLM Models', 'Science Exhibition Models', 'Talk to Artisan Team'],
    }
  }

  if (q.includes('hub') || q.includes('buy code') || q.includes('notes')) {
    return {
      text: `Explore **KS Hub** — India's verified student & developer digital marketplace! 🛒\n\n• Instant verified full-stack project source codes (React, Next.js, Python, Flutter)\n• Semester lecture notes, viva question banks & project reports\n• Peer-to-peer code exchange verified by tech mentors\n\nInstant download available starting at ₹299.`,
      suggestions: ['Browse Source Codes', 'Semester Notes', 'Sell My Project on KS Hub'],
    }
  }

  if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('namaste') || q.trim() === '') {
    return {
      text: `Namaste! 👋 I am **Saarthi 2.0**, your Global AI Educational & Project Consultant at Karya Saarthi.\n\nI can guide you step-by-step through:\n1. 🎓 **Academic Research & Thesis** (Methodology, APA/IEEE formatting, Turnitin originality)\n2. 💻 **Full-Stack Development & Debugging** (Next.js, React, Node.js, Python)\n3. ⚡ **Saarthi Express** (Urgent 1–4 Hour turnaround for formatting, bug fixes & AI humanisation)\n4. 🎨 **Saarthi Craft** (Handmade & 3D working models for science exhibitions & B.Ed)\n5. 🛒 **KS Hub & Gaming** (Verified project codes & esports tournaments)\n\nHow can I mentor or assist your project today?`,
      suggestions: [
        'Research Methodology help',
        'Thesis formatting ₹500',
        'Code bug fixing ₹600',
        'Saarthi Craft models',
      ],
    }
  }

  // Generic pedagogical response with matched services
  const servicesList = ragResult.topServices
    .slice(0, 3)
    .map((s) => `• **${s.title}** (${s.vertical}): ${s.price}`)
    .join('\n')

  return {
    text: `I understand your requirement! At Karya Saarthi, we take a **"Teach + Complete"** approach.\n\nHere are the most relevant services and solutions matching your query:\n${servicesList || '• Custom academic and software execution tailored to your requirements.'}\n\nWould you like a step-by-step walkthrough, or would you like to connect directly with our human specialists on WhatsApp at **+91 85950 25753**?`,
    suggestions: [
      'Tell me more about this service',
      'Connect on WhatsApp',
      'Schedule Free Consultation',
    ],
  }
}

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Step 9: Extract lead & sync intent to CRM in background
    syncLeadToCRM(message, history).catch((err) =>
      console.warn('CRM sync error:', err)
    )

    // Step 1: Retrieve RAG Knowledge context across 1,210+ services, Craft, Express & Domain Guides
    const ragResult = retrieveSaarthiRAG(message)

    // Step 3 & Step 8: Build master persona & security system prompt
    const systemPrompt = buildSaarthiMasterPrompt(ragResult.contextText)

    const geminiKey = process.env.GEMINI_API_KEY
    const anthropicKey = process.env.ANTHROPIC_API_KEY

    // 1. Try Google Gemini API if GEMINI_API_KEY is present
    if (geminiKey) {
      try {
        const contents: Array<{
          role: 'user' | 'model'
          parts: Array<{ text: string }>
        }> = []

        if (Array.isArray(history)) {
          history.forEach(
            (h: {
              role: 'user' | 'bot' | 'assistant' | 'model'
              text?: string
              content?: string
            }) => {
              const txt = h.text || h.content || ''
              if (txt) {
                contents.push({
                  role: h.role === 'user' ? 'user' : 'model',
                  parts: [{ text: txt }],
                })
              }
            }
          )
        }

        contents.push({
          role: 'user',
          parts: [{ text: message }],
        })

        const modelName = process.env.GEMINI_MODEL || 'gemini-3.8-flash'
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${geminiKey}`

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents,
            systemInstruction: {
              parts: [{ text: systemPrompt }],
            },
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1000,
            },
          }),
        })

        if (res.ok) {
          const data = await res.json()
          const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text
          if (candidateText) {
            const suggestions = ragResult.topServices.slice(0, 3).map((s) => s.title)
            if (suggestions.length === 0) {
              suggestions.push('Pricing & Timelines', 'Schedule Consultation', 'WhatsApp Support')
            }
            return NextResponse.json({
              text: candidateText,
              provider: 'gemini-rag',
              suggestions,
            })
          }
        }
      } catch (err) {
        console.warn('Gemini API call failed, trying next provider:', err)
      }
    }

    // 2. Fall back to Anthropic Claude if Gemini fails or is unavailable
    if (anthropicKey) {
      try {
        const messages: Array<{ role: 'user' | 'assistant'; content: string }> = []

        if (Array.isArray(history)) {
          history.forEach(
            (h: {
              role: 'user' | 'bot' | 'assistant'
              text?: string
              content?: string
            }) => {
              const txt = h.text || h.content || ''
              if (txt) {
                messages.push({
                  role: h.role === 'user' ? 'user' : 'assistant',
                  content: txt,
                })
              }
            }
          )
        }

        messages.push({ role: 'user', content: message })
        while (messages.length > 0 && messages[0].role !== 'user') messages.shift()

        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': anthropicKey,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            model: process.env.ANTHROPIC_MODEL || 'claude-haiku-4-5-20251001',
            max_tokens: 1000,
            temperature: 0.7,
            system: systemPrompt,
            messages,
          }),
        })

        if (res.ok) {
          const data = await res.json()
          const reply = data.content?.[0]?.text
          if (reply) {
            const suggestions = ragResult.topServices.slice(0, 3).map((s) => s.title)
            if (suggestions.length === 0) {
              suggestions.push('Pricing & Timelines', 'Schedule Consultation', 'WhatsApp Support')
            }
            return NextResponse.json({
              text: reply,
              provider: 'claude-rag',
              suggestions,
            })
          }
        }
      } catch (err) {
        console.warn('Anthropic API call failed, falling back:', err)
      }
    }

    // 3. Smart Pedagogical Knowledge-Base Fallback
    const smartResponse = getSmartFallbackResponse(message, ragResult)
    return NextResponse.json({
      text: smartResponse.text,
      provider: 'saarthi-rag-engine',
      suggestions: smartResponse.suggestions,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to process chat' },
      { status: 500 }
    )
  }
}
