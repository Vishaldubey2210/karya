'use client'

import dynamic from 'next/dynamic'

const Chatbot = dynamic(() => import('@/components/Chatbot'), { ssr: false })
const WhatsAppWidget = dynamic(() => import('@/components/WhatsAppWidget'), { ssr: false })
const BackToTop = dynamic(() => import('@/components/BackToTop'), { ssr: false })

export default function ChatbotLoader() {
  return (
    <>
      <WhatsAppWidget />
      <BackToTop />
      <Chatbot />
    </>
  )
}
