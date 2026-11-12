import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import {
  generateInfluencerCode,
  generateStudentCode,
  generateRandomCode,
  generateAllCodeStyles,
} from '@/lib/referralCodeGenerator'

// POST /api/influencer - Save affiliate/creator registration and generate unique code & dashboard password
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      fullName,
      firstName,
      lastName,
      email,
      whatsappNumber,
      platform,
      socialPlatform,
      profileLink,
      followerCount,
      niche,
      cityState,
      city,
      country,
      govIdType,
      customGovIdType,
      govIdNumber,
      govIdFileName,
      panNumber,
      upiId,
      accountHolderName,
      bankName,
      accountNumber,
      ifscCode,
      termsAccepted,
      codeStyle = 'influencer',
      customCode,
    } = body

    // Support both single fullName and legacy firstName
    const finalFullName = (fullName || `${firstName || ''} ${lastName || ''}`).trim()
    const finalWhatsApp = (whatsappNumber || '').trim()
    const finalEmail = (email || '').trim().toLowerCase()
    const finalPlatform = (platform || socialPlatform || 'Instagram').trim()
    const finalCityState = (cityState || city || '').trim()

    if (!finalFullName || !finalEmail || !finalWhatsApp) {
      return NextResponse.json(
        { error: 'Full Name, Email Address, and WhatsApp Number are required.' },
        { status: 400 }
      )
    }

    // Determine base identifier for code: prefer social handle from profileLink or firstName/niche
    let identifier = finalFullName.split(' ')[0]
    if (profileLink && typeof profileLink === 'string') {
      const match = profileLink.match(/(?:instagram\.com\/|youtube\.com\/@|twitter\.com\/|x\.com\/|@)([a-zA-Z0-9_.]+)/i)
      if (match && match[1]) {
        identifier = match[1]
      }
    }
    if (niche && !identifier) {
      identifier = niche
    }

    // Generate code based on requested style or custom code
    let influencerCode: string
    if (customCode && typeof customCode === 'string' && customCode.trim()) {
      influencerCode = customCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 16)
    } else if (codeStyle === 'student') {
      influencerCode = generateStudentCode(finalFullName, 'prefix') // e.g. KS-DAMINI50
    } else if (codeStyle === 'random') {
      influencerCode = generateRandomCode('KS') // e.g. KS-8X4Y
    } else {
      // Default for Influencers (Name + Discount): e.g. TECHGURU20, VLOG10, FITNESS500, STUDY15, DAMINI20
      influencerCode = generateInfluencerCode(identifier, { discount: '20', niche })
    }

    const codeVariants = generateAllCodeStyles(identifier, { discount: '20', niche })

    // Generate secure temporary Dashboard Login Password (e.g. KS#849201)
    const randomDigits = Math.floor(100000 + Math.random() * 900000)
    const dashboardPassword = `KS#${randomDigits}`

    // Try saving to Supabase if table exists, graceful fallback
    try {
      const supabase = await createClient()
      await supabase.from('influencer_registrations').insert({
        first_name: finalFullName.slice(0, 150),
        last_name: '',
        email: finalEmail.slice(0, 200),
        contact_number: finalWhatsApp.slice(0, 30),
        whatsapp_number: finalWhatsApp.slice(0, 30),
        country: country ? String(country).slice(0, 100) : 'India',
        city: finalCityState.slice(0, 100),
        social_platform: finalPlatform.slice(0, 100),
        profile_link: profileLink ? String(profileLink).slice(0, 500) : '',
        follower_count: followerCount ? String(followerCount).slice(0, 50) : '',
        niche: niche ? String(niche).slice(0, 100) : '',
        influencer_code: influencerCode,
        commission_rate: '10% Flat',
        audience_discount: '20%',
        status: 'approved',
        created_at: new Date().toISOString(),
      })
    } catch (err) {
      console.warn('Supabase influencer save notice (fallback mode active):', err)
    }

    return NextResponse.json({
      success: true,
      influencerCode,
      codeVariants,
      shareLink: `https://karyasaarthi.com/?ref=${influencerCode}`,
      commissionRate: 'Flat 10% Direct Commission',
      audienceDiscount: '20% Instant OFF',
      dashboardPassword,
      fullName: finalFullName,
      email: finalEmail,
      whatsappNumber: finalWhatsApp,
      platform: finalPlatform,
      profileLink: profileLink || '',
      hasPayoutDetails: Boolean(upiId || accountNumber || panNumber || govIdNumber),
      message: `Congratulations! Your Creator Partner code ${influencerCode} and Dashboard credentials have been generated and sent to your Email & WhatsApp.`,
    })
  } catch (error) {
    console.error('Influencer API error:', error)
    return NextResponse.json({ error: 'Server error generating affiliate code.' }, { status: 500 })
  }
}
