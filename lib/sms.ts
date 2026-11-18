/**
 * Mobile / SMS OTP Delivery Helper for Karya Saarthi.
 * Automatically dispatches real SMS OTPs when any supported provider is configured:
 * - Fast2SMS (India): FAST2SMS_API_KEY
 * - MSG91 (India): MSG91_AUTH_KEY + MSG91_TEMPLATE_ID
 * - Twilio (Global): TWILIO_ACCOUNT_SID + TWILIO_AUTH_TOKEN + TWILIO_FROM_NUMBER
 */

export interface SmsOtpResult {
  success: boolean
  provider?: 'fast2sms' | 'msg91' | 'twilio'
  reason?: string
}

function normalizeIndianPhone(rawPhone: string): { tenDigit: string; e164: string } {
  const digits = rawPhone.replace(/\D/g, '')
  if (digits.length === 10) {
    return { tenDigit: digits, e164: `+91${digits}` }
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return { tenDigit: digits.slice(2), e164: `+${digits}` }
  }
  return { tenDigit: digits.slice(-10), e164: rawPhone.startsWith('+') ? rawPhone : `+${digits}` }
}

export function isSmsGatewayConfigured(): boolean {
  return Boolean(
    process.env.FAST2SMS_API_KEY ||
      (process.env.MSG91_AUTH_KEY && process.env.MSG91_TEMPLATE_ID) ||
      (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER)
  )
}

export async function sendSmsOtp(phone: string, otp: string): Promise<SmsOtpResult> {
  if (!phone || !otp) {
    return { success: false, reason: 'Phone or OTP missing' }
  }

  const { tenDigit, e164 } = normalizeIndianPhone(phone)

  // 1. Fast2SMS (India OTP route)
  if (process.env.FAST2SMS_API_KEY) {
    try {
      const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
        method: 'POST',
        headers: {
          authorization: process.env.FAST2SMS_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          route: 'otp',
          variables_values: otp,
          numbers: tenDigit,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.return !== false) {
        return { success: true, provider: 'fast2sms' }
      }
      console.error('[SMS:Fast2SMS] Error:', data)
      return { success: false, provider: 'fast2sms', reason: data.message || 'Fast2SMS failed' }
    } catch (err) {
      console.error('[SMS:Fast2SMS] Exception:', err)
      return { success: false, provider: 'fast2sms', reason: 'Fast2SMS network error' }
    }
  }

  // 2. MSG91 (India OTP API)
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
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.type !== 'error') {
        return { success: true, provider: 'msg91' }
      }
      console.error('[SMS:MSG91] Error:', data)
      return { success: false, provider: 'msg91', reason: data.message || 'MSG91 failed' }
    } catch (err) {
      console.error('[SMS:MSG91] Exception:', err)
      return { success: false, provider: 'msg91', reason: 'MSG91 network error' }
    }
  }

  // 3. Twilio (Global SMS)
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER) {
    try {
      const sid = process.env.TWILIO_ACCOUNT_SID
      const auth = Buffer.from(`${sid}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64')
      const params = new URLSearchParams({
        To: e164,
        From: process.env.TWILIO_FROM_NUMBER,
        Body: `Your Karya Saarthi verification OTP is ${otp}. Valid for 10 minutes. Do not share it with anyone.`,
      })
      const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
        method: 'POST',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      })
      if (res.ok) {
        return { success: true, provider: 'twilio' }
      }
      const data = await res.json().catch(() => ({}))
      console.error('[SMS:Twilio] Error:', data)
      return { success: false, provider: 'twilio', reason: data.message || 'Twilio failed' }
    } catch (err) {
      console.error('[SMS:Twilio] Exception:', err)
      return { success: false, provider: 'twilio', reason: 'Twilio network error' }
    }
  }

  return { success: false, reason: 'SMS gateway not configured' }
}
