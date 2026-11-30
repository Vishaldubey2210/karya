/**
 * Karya Saarthi — WhatsApp OTP Delivery via MSG91 BSP
 * ─────────────────────────────────────────────────────
 * Manager Guideline Steps 1-5:
 * - BSP: MSG91 (India's leading WhatsApp Business API provider)
 * - Template: Authentication category with {{1}} placeholder for OTP
 * - Fallback: SMS via MSG91 OTP API if WhatsApp delivery fails
 *
 * Required .env variables:
 *   MSG91_AUTH_KEY            — MSG91 dashboard → API → Auth Key
 *   MSG91_WHATSAPP_TEMPLATE   — Approved template name (e.g. "karya_saarthi_otp")
 *   MSG91_INTEGRATED_NUMBER   — Your verified sender number (e.g. 917000000000)
 *   MSG91_TEMPLATE_ID         — SMS OTP template ID (fallback)
 *
 * Optional (Twilio WhatsApp fallback):
 *   TWILIO_ACCOUNT_SID
 *   TWILIO_AUTH_TOKEN
 *   TWILIO_WHATSAPP_FROM      — e.g. whatsapp:+14155238886
 */

export interface WhatsAppOtpResult {
  success: boolean
  provider?: 'msg91_whatsapp' | 'msg91_sms' | 'twilio_whatsapp' | 'twilio_sms'
  channel?: 'whatsapp' | 'sms'
  reason?: string
}

function normalizePhone(raw: string): { tenDigit: string; e164: string; withCountry: string } {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 10) {
    return { tenDigit: digits, e164: `+91${digits}`, withCountry: `91${digits}` }
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return { tenDigit: digits.slice(2), e164: `+${digits}`, withCountry: digits }
  }
  const tenDigit = digits.slice(-10)
  return { tenDigit, e164: raw.startsWith('+') ? raw : `+${digits}`, withCountry: digits }
}

export function isWhatsAppConfigured(): boolean {
  return Boolean(
    process.env.MSG91_AUTH_KEY && process.env.MSG91_WHATSAPP_TEMPLATE && process.env.MSG91_INTEGRATED_NUMBER
  )
}

/**
 * Send OTP via WhatsApp (MSG91 primary → Twilio fallback → SMS fallback)
 * Returns the result with channel used.
 */
export async function sendWhatsAppOtp(phone: string, otp: string): Promise<WhatsAppOtpResult> {
  if (!phone || !otp) {
    return { success: false, reason: 'Phone or OTP missing' }
  }

  const { tenDigit, e164, withCountry } = normalizePhone(phone)

  // ── 1. MSG91 WhatsApp Business API (Primary) ──────────────────────────────
  if (process.env.MSG91_AUTH_KEY && process.env.MSG91_WHATSAPP_TEMPLATE && process.env.MSG91_INTEGRATED_NUMBER) {
    try {
      const payload = {
        integrated_number: process.env.MSG91_INTEGRATED_NUMBER,
        content_type: 'template',
        payload: {
          to: `91${tenDigit}`,
          type: 'template',
          template: {
            name: process.env.MSG91_WHATSAPP_TEMPLATE,
            language: { code: 'en' },
            components: [
              {
                type: 'body',
                parameters: [{ type: 'text', text: otp }],
              },
              {
                // Authentication templates have a copy-code button
                type: 'button',
                sub_type: 'url',
                index: '0',
                parameters: [{ type: 'text', text: otp }],
              },
            ],
          },
        },
      }

      const res = await fetch('https://api.msg91.com/api/v5/whatsapp/whatsapp-outbound-message/bulk/', {
        method: 'POST',
        headers: {
          authkey: process.env.MSG91_AUTH_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await res.json().catch(() => ({})) as Record<string, unknown>
      if (res.ok && (data as any)?.type !== 'error') {
        return { success: true, provider: 'msg91_whatsapp', channel: 'whatsapp' }
      }
      console.error('[WhatsApp:MSG91] Error:', data)
    } catch (err) {
      console.error('[WhatsApp:MSG91] Exception:', err)
    }
  }

  // ── 2. Twilio WhatsApp Sandbox / Business (Secondary) ─────────────────────
  if (
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_WHATSAPP_FROM
  ) {
    try {
      const sid = process.env.TWILIO_ACCOUNT_SID
      const auth = Buffer.from(`${sid}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64')
      const params = new URLSearchParams({
        To: `whatsapp:${e164}`,
        From: process.env.TWILIO_WHATSAPP_FROM,
        Body:
          `🔐 *Karya Saarthi Verification*\n\nYour OTP is: *${otp}*\n\nValid for 10 minutes. Do not share this with anyone.`,
      })
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${auth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        }
      )
      if (res.ok) {
        return { success: true, provider: 'twilio_whatsapp', channel: 'whatsapp' }
      }
      const data = await res.json().catch(() => ({}))
      console.error('[WhatsApp:Twilio] Error:', data)
    } catch (err) {
      console.error('[WhatsApp:Twilio] Exception:', err)
    }
  }

  // ── 3. MSG91 SMS OTP Fallback ─────────────────────────────────────────────
  if (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) {
    try {
      const res = await fetch('https://control.msg91.com/api/v5/otp', {
        method: 'POST',
        headers: {
          authkey: process.env.MSG91_AUTH_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          template_id: process.env.MSG91_TEMPLATE_ID,
          mobile: `91${tenDigit}`,
          otp,
        }),
      })
      const data = await res.json().catch(() => ({})) as Record<string, unknown>
      if (res.ok && (data as any)?.type !== 'error') {
        return { success: true, provider: 'msg91_sms', channel: 'sms' }
      }
      console.error('[SMS:MSG91 Fallback] Error:', data)
    } catch (err) {
      console.error('[SMS:MSG91 Fallback] Exception:', err)
    }
  }

  // ── 4. Twilio SMS Fallback ────────────────────────────────────────────────
  if (
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_FROM_NUMBER
  ) {
    try {
      const sid = process.env.TWILIO_ACCOUNT_SID
      const auth = Buffer.from(`${sid}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64')
      const params = new URLSearchParams({
        To: e164,
        From: process.env.TWILIO_FROM_NUMBER,
        Body: `Your Karya Saarthi OTP is ${otp}. Valid for 10 minutes. Do not share with anyone.`,
      })
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${auth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        }
      )
      if (res.ok) {
        return { success: true, provider: 'twilio_sms', channel: 'sms' }
      }
    } catch (err) {
      console.error('[SMS:Twilio Fallback] Exception:', err)
    }
  }

  return { success: false, reason: 'No WhatsApp/SMS provider configured. Set MSG91_AUTH_KEY in .env.local.' }
}
