import nodemailer from 'nodemailer';

export type SendEmailParams = {
  to: string;
  subject: string;
  text?: string;
  html?: string;
};

export function renderOtpHtml(params: { code: string; ttlMin: number; purpose: 'login' | 'reset' }) {
  const { code, ttlMin, purpose } = params;
  const title = purpose === 'reset' ? 'Password Reset OTP' : 'Your Login OTP';
  const description =
    purpose === 'reset'
      ? `Use this one-time code to reset your password.`
      : `Use this one-time code to sign in to your account.`;
  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <style>
      body { background:#f6f7fb; margin:0; padding:24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif; color:#0f172a; }
      .container { max-width:560px; margin:0 auto; }
      .card { background:#ffffff; border-radius:12px; padding:24px; box-shadow:0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.1); }
      .title { font-size:20px; font-weight:700; margin:0 0 8px; }
      .desc { font-size:14px; color:#475569; margin:0 0 20px; }
      .otp { display:inline-block; letter-spacing:6px; font-weight:800; font-size:28px; padding:14px 18px; border-radius:10px; background:#0ea5e9; color:#ffffff; }
      .meta { margin-top:18px; font-size:12px; color:#64748b; }
      .footer { margin-top:24px; font-size:12px; color:#94a3b8; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="card">
        <h1 class="title">${title}</h1>
        <p class="desc">${description}</p>
        <div>
          <span class="otp">${code}</span>
        </div>
        <div class="meta">
          This code expires in ${ttlMin} minutes. If you did not request this, you can ignore this email.
        </div>
        <div class="footer">
          Sent automatically · Please do not reply
        </div>
      </div>
    </div>
  </body>
</html>
`.trim();
}

export async function sendEmail({ to, subject, text, html }: SendEmailParams) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  // If SMTP not configured, log to console as a dev fallback
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    // eslint-disable-next-line no-console
    console.log(`[DEV EMAIL FALLBACK] To: ${to}\nSubject: ${subject}\nText: ${text}\nHTML:\n${html}`);
    return { previewUrl: undefined };
  }

  const portNum = Number(SMTP_PORT);
  const secure = portNum === 465;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: portNum,
    secure,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const info = await transporter.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to,
    subject,
    text,
    html,
  });

  // Log Ethereal preview URL if available
  const previewUrl = nodemailer.getTestMessageUrl(info) || undefined;
  if (previewUrl) {
    // eslint-disable-next-line no-console
    console.log(`Ethereal preview URL: ${previewUrl}`);
  }

  return { previewUrl };
}

export async function sendOtpEmail(params: {
  to: string;
  purpose: 'login' | 'reset';
  code: string;
  ttlMin: number;
}) {
  const { to, purpose, code, ttlMin } = params;
  const subject =
    purpose === 'reset' ? 'Password reset OTP' : 'Your login OTP';
  const text = `Your OTP is ${code}. It expires in ${ttlMin} minutes.`;
  const html = renderOtpHtml({ code, ttlMin, purpose });

  return sendEmail({ to, subject, text, html });
}

