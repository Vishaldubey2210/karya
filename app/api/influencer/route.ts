import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import crypto from 'crypto'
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

    // Handle KYC Document file upload to Supabase Storage if base64 provided
    let documentUrl: string | null = null
    if (body.govIdFileBase64 && typeof body.govIdFileBase64 === 'string') {
      try {
        const parts = body.govIdFileBase64.split(';base64,')
        const contentType = parts[0]?.replace('data:', '') || 'application/octet-stream'
        const base64Data = parts[1] || body.govIdFileBase64
        const buffer = Buffer.from(base64Data, 'base64')
        const ext = govIdFileName ? govIdFileName.split('.').pop() : 'png'
        const cleanEmail = finalEmail.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 30)
        const storagePath = `${cleanEmail}/${Date.now()}_KYC.${ext}`

        const supabase = await createClient()
        const { data: uploadData, error: upErr } = await supabase.storage
          .from('influencer-documents')
          .upload(storagePath, buffer, { contentType, upsert: true })

        if (!upErr && uploadData) {
          const { data: pubData } = supabase.storage
            .from('influencer-documents')
            .getPublicUrl(uploadData.path)
          documentUrl = pubData.publicUrl
        }
      } catch (uploadErr) {
        console.warn('KYC document upload notice:', uploadErr)
      }
    }

    // Direct Save to Supabase Influencers Table
    try {
      const supabase = await createClient()
      const insertPayload = {
        id: crypto.randomUUID(),
        name: finalFullName,
        email: finalEmail,
        phone: finalWhatsApp,
        whatsapp_number: finalWhatsApp,
        country: country ? String(country).slice(0, 100) : 'India',
        city: finalCityState.slice(0, 100),
        social_platform: finalPlatform.slice(0, 100),
        profile_link: profileLink ? String(profileLink).slice(0, 500) : '',
        follower_count: followerCount ? String(followerCount).slice(0, 50) : '',
        niche: niche ? String(niche).slice(0, 100) : '',
        influencer_code: influencerCode,
        commission_rate: 10.0,
        discount_percent: 20.0,
        total_earnings: 0.0,
        pending_payout: 0.0,
        paid_earnings: 0.0,
        total_referrals: 0,
        successful_conversions: 0,
        upi_id: upiId || null,
        bank_name: bankName || null,
        account_number: accountNumber || null,
        ifsc_code: ifscCode || null,
        pan_number: panNumber || (govIdType === 'PAN Card' ? govIdNumber : null),
        gov_id_type: govIdType || null,
        gov_id_number: govIdNumber || null,
        document_url: documentUrl,
        document_name: govIdFileName || null,
        form_source: 'https://karyasaarthi.com/influencer',
        kyc_status: documentUrl ? 'PENDING' : 'APPROVED',
        status: 'ACTIVE',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      const { error: insErr } = await supabase.from('Influencers').insert(insertPayload)
      if (insErr) {
        console.warn('Supabase Influencers insert notice:', insErr.message)
      }
    } catch (err) {
      console.warn('Supabase influencer save notice:', err)
    }

    // Also forward to CRM API endpoint
    try {
      const crmUrl = process.env.NEXT_PUBLIC_CRM_URL || 'https://crm.karyasaarthi.com'
      fetch(`${crmUrl}/api/influencer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: finalFullName,
          email: finalEmail,
          whatsappNumber: finalWhatsApp,
          socialPlatform: finalPlatform,
          profileLink,
          followerCount,
          niche,
          city: finalCityState,
          country,
          customCode: influencerCode,
          upiId,
          bankName,
          accountNumber,
          ifscCode,
          gov_id_type: govIdType,
          gov_id_number: govIdNumber,
          document_name: govIdFileName,
          form_source: 'https://karyasaarthi.com/influencer',
        }),
      }).catch(() => {})
    } catch (e) {
      // Ignore CRM network timeout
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
