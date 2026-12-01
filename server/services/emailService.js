import nodemailer from 'nodemailer';
import { getConfig } from '../config/env.js';

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const isSmtpConfigured = (smtp) => {
  if (!smtp?.user || !smtp?.pass) return false;
  const placeholders = ['your_email@gmail.com', 'your_gmail_app_password'];
  return !placeholders.includes(smtp.user) && !placeholders.includes(smtp.pass);
};

export const buildAdminEmailHtml = (contact) => {
  const submittedAt = new Date(contact.createdAt || Date.now()).toUTCString();
  const safeName = escapeHtml(contact.name);
  const safeEmail = escapeHtml(contact.email);
  const safePhone = escapeHtml(contact.phone);
  const safeCompany = escapeHtml(contact.company || 'Not provided');
  const safeService = escapeHtml(contact.service);
  const safeBudget = escapeHtml(contact.budget || 'Not specified');
  const safeMessage = escapeHtml(contact.message).replace(/\n/g, '<br />');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Contact Inquiry - Nexora Digital</title>
</head>
<body style="margin:0;padding:0;background-color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#101828;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0;">
          <tr>
            <td style="background:linear-gradient(135deg,#101828 0%,#1E293B 60%,#3867FF 100%);padding:28px 32px;">
              <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#93C5FD;font-weight:600;">Nexora Digital</p>
              <h1 style="margin:0;font-size:22px;line-height:1.3;color:#FFFFFF;font-weight:700;">New Project Inquiry Received</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#475467;">
                A new inquiry was submitted through the Nexora Digital website contact form.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;">
                <tr>
                  <td style="padding:12px 16px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;width:150px;font-size:13px;font-weight:600;color:#475467;">Full Name</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#101828;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:600;color:#475467;">Email</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#3867FF;">
                    <a href="mailto:${safeEmail}" style="color:#3867FF;text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:600;color:#475467;">Phone</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#101828;">${safePhone}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:600;color:#475467;">Company</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#101828;">${safeCompany}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:600;color:#475467;">Service</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-size:14px;font-weight:600;color:#101828;">${safeService}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:600;color:#475467;">Budget</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-size:14px;color:#101828;">${safeBudget}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#F8FAFC;font-size:13px;font-weight:600;color:#475467;">Submitted At</td>
                  <td style="padding:12px 16px;font-size:13px;color:#475467;">${escapeHtml(submittedAt)}</td>
                </tr>
              </table>

              <div style="margin-top:24px;padding:16px 20px;background-color:#F8FAFC;border-left:4px solid #3867FF;border-radius:6px;">
                <p style="margin:0 0 8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:#475467;">Project Message</p>
                <p style="margin:0;font-size:14px;line-height:1.65;color:#101828;">${safeMessage}</p>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;font-size:12px;color:#667085;">
              Automated notification from Nexora Digital Contact API.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

export const buildCustomerConfirmationHtml = (contact) => {
  const safeName = escapeHtml(contact.name);
  const safeService = escapeHtml(contact.service);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>We received your inquiry - Nexora Digital</title>
</head>
<body style="margin:0;padding:0;background-color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#101828;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0;">
          <tr>
            <td style="background-color:#101828;padding:24px 32px;">
              <h1 style="margin:0;font-size:20px;color:#FFFFFF;font-weight:700;">Nexora Digital</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#101828;">Hi ${safeName},</p>
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#475467;">
                Thank you for reaching out to Nexora Digital regarding <strong>${safeService}</strong>. We have received your inquiry and our team will review your project details and respond within one business day.
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#667085;">
                Best regards,<br />
                The Nexora Digital Team
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

export const createTransporter = (smtpConfig) =>
  nodemailer.createTransport({
    host: smtpConfig.host,
    port: smtpConfig.port,
    secure: smtpConfig.secure,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
    auth: {
      user: smtpConfig.user,
      pass: smtpConfig.pass,
    },
  });

export const sendContactEmails = async (contact, transporterOverride = null) => {
  const { smtp } = getConfig();

  if (!transporterOverride && !isSmtpConfigured(smtp)) {
    const error = new Error('SMTP credentials are not configured.');
    error.code = 'SMTP_NOT_CONFIGURED';
    throw error;
  }

  const transporter = transporterOverride || createTransporter(smtp);

  await transporter.sendMail({
    from: `"Nexora Digital" <${smtp.user || 'noreply@nexoradigital.example.com'}>`,
    to: smtp.adminEmail || smtp.user,
    replyTo: contact.email,
    subject: `New Inquiry: ${contact.service} — ${contact.name}`,
    html: buildAdminEmailHtml(contact),
  });

  // Best-effort customer confirmation; failure here should not fail admin notification
  try {
    await transporter.sendMail({
      from: `"Nexora Store" <${smtp.user || 'noreply@nexorastore.example.com'}>`,
      to: contact.email,
      subject: 'We received your message — Nexora Store',
      html: buildCustomerConfirmationHtml(contact),
    });
  } catch {
    // Customer confirmation is optional; ignore bounce/failure
  }
};

export const sendSignupOtpEmail = async ({ name, email, otp }, transporterOverride = null) => {
  const { smtp } = getConfig();

  if (!transporterOverride && !isSmtpConfigured(smtp)) {
    const error = new Error('SMTP credentials are not configured.');
    error.code = 'SMTP_NOT_CONFIGURED';
    throw error;
  }

  const transporter = transporterOverride || createTransporter(smtp);
  const safeName = escapeHtml(name || 'Customer');
  const safeOtp = escapeHtml(otp);

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify Your Email - Nexora Store</title>
</head>
<body style="margin:0;padding:0;background-color:#F6F6F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="560" cellspacing="0" cellpadding="0" style="max-width:560px;width:100%;background-color:#FFFFFF;border:1px solid #E5E5E0;">
          <tr>
            <td style="background-color:#111827;padding:24px 32px;">
              <h1 style="margin:0;font-size:20px;color:#FFFFFF;font-weight:700;letter-spacing:0.06em;">NEXORA STORE</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 14px;font-size:15px;color:#111827;">Hi ${safeName},</p>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#4B5563;">
                Thank you for signing up at Nexora Store. Enter the 6-digit verification code below within <strong>15 minutes</strong> to complete your registration:
              </p>
              <div style="margin:24px 0;padding:18px;background-color:#F6F6F4;border:1px solid #E5E5E0;text-align:center;">
                <span style="font-size:30px;letter-spacing:8px;font-weight:800;color:#16386D;">${safeOtp}</span>
              </div>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#6B7280;">
                If you did not create an account on Nexora Store, you can safely ignore this email.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  await transporter.sendMail({
    from: `"Nexora Store" <${smtp.user}>`,
    to: email,
    subject: `${otp} is your Nexora Store signup verification code`,
    html,
  });
};

export const sendPasswordResetEmail = async ({ name, email, otp }, transporterOverride = null) => {
  const { smtp } = getConfig();

  if (!transporterOverride && !isSmtpConfigured(smtp)) {
    const error = new Error('SMTP credentials are not configured.');
    error.code = 'SMTP_NOT_CONFIGURED';
    throw error;
  }

  const transporter = transporterOverride || createTransporter(smtp);
  const safeName = escapeHtml(name || 'Customer');
  const safeOtp = escapeHtml(otp);

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Password Reset Code - Nexora Store</title>
</head>
<body style="margin:0;padding:0;background-color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#101828;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="560" cellspacing="0" cellpadding="0" style="max-width:560px;width:100%;background-color:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0;">
          <tr>
            <td style="background-color:#101828;padding:24px 32px;">
              <h1 style="margin:0;font-size:20px;color:#FFFFFF;font-weight:700;">Nexora Store</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 14px;font-size:15px;color:#101828;">Hi ${safeName},</p>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#475467;">
                We received a request to reset your Nexora Store account password. Use the 6-digit verification code below within <strong>15 minutes</strong>:
              </p>
              <div style="margin:24px 0;padding:18px;background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;text-align:center;">
                <span style="font-size:30px;letter-spacing:8px;font-weight:800;color:#3867FF;">${safeOtp}</span>
              </div>
              <p style="margin:0;font-size:13px;line-height:1.6;color:#667085;">
                If you did not request a password reset, you can safely ignore this email.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  await transporter.sendMail({
    from: `"Nexora Store" <${smtp.user}>`,
    to: email,
    subject: 'Your Password Reset Code — Nexora Store',
    html,
  });
};

export const sendWelcomeEmail = async ({ name, email }, transporterOverride = null) => {
  const { smtp } = getConfig();
  if (!transporterOverride && !isSmtpConfigured(smtp)) return;

  const transporter = transporterOverride || createTransporter(smtp);
  const safeName = escapeHtml(name);

  try {
    await transporter.sendMail({
      from: `"Nexora Store" <${smtp.user}>`,
      to: email,
      subject: 'Welcome to Nexora Store!',
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #E2E8F0;border-radius:10px;">
          <h2 style="color:#101828;margin-top:0;">Welcome to Nexora Store, ${safeName}!</h2>
          <p style="color:#475467;line-height:1.6;">Your account has been created successfully. You can now sign in, save your cart, and place orders anytime.</p>
        </div>
      `,
    });
  } catch {
    // Best-effort welcome email
  }
};

export const buildAdminLoginAlertHtml = ({
  loginMethod = 'Admin Portal',
  adminEmail = 'Admin User',
  ipAddress = 'Unknown',
  userAgent = 'Unknown',
  loginAt = new Date().toISOString(),
}) => {
  const safeMethod = escapeHtml(loginMethod);
  const safeAdmin = escapeHtml(adminEmail);
  const safeIp = escapeHtml(ipAddress);
  const safeUa = escapeHtml(userAgent);
  const safeTime = escapeHtml(new Date(loginAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }));

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Portal Login Alert - Nexora Store</title>
</head>
<body style="margin:0;padding:0;background-color:#F6F6F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="560" cellspacing="0" cellpadding="0" style="max-width:560px;width:100%;background-color:#FFFFFF;border:1px solid #E5E5E0;">
          <tr>
            <td style="background-color:#111827;padding:22px 28px;">
              <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#93C5FD;">Security Alert</p>
              <h1 style="margin:0;font-size:19px;color:#FFFFFF;font-weight:700;">Nexora Admin Portal Login</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#4B5563;">
                A login event was just recorded on the Nexora Store Admin Portal.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #E5E5E0;font-size:13px;">
                <tr>
                  <td style="padding:10px 14px;background-color:#F6F6F4;border-bottom:1px solid #E5E5E0;width:140px;font-weight:600;color:#4B5563;">Method</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E5E5E0;color:#111827;">${safeMethod}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;background-color:#F6F6F4;border-bottom:1px solid #E5E5E0;font-weight:600;color:#4B5563;">Account</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E5E5E0;color:#111827;">${safeAdmin}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;background-color:#F6F6F4;border-bottom:1px solid #E5E5E0;font-weight:600;color:#4B5563;">Time (IST)</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E5E5E0;color:#111827;">${safeTime}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;background-color:#F6F6F4;border-bottom:1px solid #E5E5E0;font-weight:600;color:#4B5563;">IP Address</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E5E5E0;color:#111827;">${safeIp}</td>
                </tr>
                <tr>
                  <td style="padding:10px 14px;background-color:#F6F6F4;font-weight:600;color:#4B5563;">Device / Browser</td>
                  <td style="padding:10px 14px;color:#4B5563;word-break:break-word;">${safeUa}</td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

export const sendAdminLoginAlertEmail = async (
  { loginMethod, adminEmail, ipAddress, userAgent, recipientEmail },
  transporterOverride = null
) => {
  const { smtp } = getConfig();

  if (!transporterOverride && !isSmtpConfigured(smtp)) {
    const error = new Error('SMTP credentials are not configured.');
    error.code = 'SMTP_NOT_CONFIGURED';
    throw error;
  }

  const targetEmail = recipientEmail || smtp.adminAlertEmail || 'vishaldubey2210@gmail.com';
  const transporter = transporterOverride || createTransporter(smtp);

  await transporter.sendMail({
    from: `"Nexora Security" <${smtp.user || 'noreply@nexorastore.example.com'}>`,
    to: targetEmail,
    subject: `Nexora Admin Portal Login Alert (${loginMethod})`,
    html: buildAdminLoginAlertHtml({
      loginMethod,
      adminEmail,
      ipAddress,
      userAgent,
      loginAt: new Date().toISOString(),
    }),
  });
};

