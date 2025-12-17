import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

type EmailHealthResponse = {
  ok: boolean;
  configured: boolean;
  message: string;
  details?: {
    host?: string;
    port?: number;
    user?: string;
    from?: string;
    missing?: string[];
    secure?: boolean;
  };
};

export default async function handler(req: NextApiRequest, res: NextApiResponse<EmailHealthResponse>) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, configured: false, message: 'Method not allowed' });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  const missing: string[] = [];
  if (!SMTP_HOST) missing.push('SMTP_HOST');
  if (!SMTP_PORT) missing.push('SMTP_PORT');
  if (!SMTP_USER) missing.push('SMTP_USER');
  if (!SMTP_PASS) missing.push('SMTP_PASS');

  if (missing.length > 0) {
    return res.status(200).json({
      ok: true,
      configured: false,
      message:
        'SMTP not fully configured. OTP emails will be logged to the server console instead of being sent.',
      details: {
        host: SMTP_HOST,
        port: SMTP_PORT ? Number(SMTP_PORT) : undefined,
        user: SMTP_USER,
        from: SMTP_FROM,
        missing,
      },
    });
  }

  const portNum = Number(SMTP_PORT);
  const secure = portNum === 465; // implicit TLS on 465; STARTTLS on 587/25

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: portNum,
      secure,
      auth: { user: SMTP_USER!, pass: SMTP_PASS! },
    });

    // Verify connection configuration
    await transporter.verify();

    return res.status(200).json({
      ok: true,
      configured: true,
      message: 'SMTP connection verified successfully',
      details: { host: SMTP_HOST!, port: portNum, user: SMTP_USER!, from: SMTP_FROM, secure },
    });
  } catch (err: any) {
    return res.status(500).json({
      ok: false,
      configured: true,
      message: err?.message || 'Failed to verify SMTP connection',
      details: { host: SMTP_HOST!, port: portNum, user: SMTP_USER!, from: SMTP_FROM, secure },
    });
  }
}


