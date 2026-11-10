import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import {
  generateStudentCode,
  generateInfluencerCode,
  generateRandomCode,
  generateAllCodeStyles,
  CodeStyle,
} from '@/lib/referralCodeGenerator'

// POST /api/referral - Save referral registration and generate unique code in designated format
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      name,
      email,
      phone,
      panNumber,
      upi,
      currency = 'INR',
      codeStyle = 'student',
      customCode,
    } = body

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email, and WhatsApp number are required.' },
        { status: 400 }
      )
    }

    // Generate code based on requested style or custom code
    let referralCode: string
    if (customCode && typeof customCode === 'string' && customCode.trim()) {
      referralCode = customCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 16)
    } else if (codeStyle === 'influencer') {
      referralCode = generateInfluencerCode(name, { discount: '20' }) // e.g. DAMINI20
    } else if (codeStyle === 'random') {
      referralCode = generateRandomCode('KS') // e.g. KS-8X4Y
    } else if (codeStyle === 'studentDirect') {
      referralCode = generateStudentCode(name, 'direct') // e.g. AMIT50, SNEHA25
    } else {
      // Default: Student / Normal user format (Name + Number): e.g. KS-RAHUL77, KS-PRIYA9, KS-DAMINI50
      referralCode = generateStudentCode(name, 'prefix')
    }

    const codeVariants = generateAllCodeStyles(name, { discount: '20' })

    const rewardAmount = currency === 'INR' ? '₹500' : '$10'
    const friendDiscount = currency === 'INR' ? '₹200' : '$5'

    // Try saving to Supabase if configured, graceful fallback
    try {
      const supabase = await createClient()
      await supabase.from('referral_registrations').insert({
        name: String(name).slice(0, 120),
        email: String(email).toLowerCase().slice(0, 200),
        phone: String(phone).slice(0, 30),
        pan_number: panNumber ? String(panNumber).slice(0, 15) : null,
        upi: upi ? String(upi).slice(0, 100) : null,
        referral_code: referralCode,
        currency,
        reward_amount: rewardAmount,
        friend_discount: friendDiscount,
        created_at: new Date().toISOString(),
      })
    } catch (err) {
      console.warn('Supabase referral save notice (fallback mode active):', err)
    }

    return NextResponse.json({
      success: true,
      referralCode,
      codeVariants,
      shareLink: `https://karyasaarthi.com/?ref=${referralCode}`,
      rewardAmount,
      friendDiscount,
      message: `Your referral code ${referralCode} has been generated and activated!`,
    })
  } catch (error) {
    console.error('Referral API error:', error)
    return NextResponse.json({ error: 'Server error generating referral code.' }, { status: 500 })
  }
}
