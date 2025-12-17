import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/dbConnect';
import { User } from '@/backend/models/user';
import { generateOtpCode, minutesFromNow } from '@/lib/otp';
import { sendOtpEmail } from '@/lib/email';

// Email sending is handled by reusable helper in src/lib/email.ts

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });
  try {
    await dbConnect();
    const { email, purpose } = req.body || {};
    if (!email || !['login', 'reset'].includes(purpose)) {
      return res.status(400).json({ message: 'Invalid parameters' });
    }
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(404).json({ message: 'User not found' });
    const code = generateOtpCode(6);
    const ttlMin = Number(process.env.OTP_EXP_MINUTES || '10');
    user.otpCode = code;
    user.otpPurpose = purpose;
    user.otpExpiresAt = minutesFromNow(ttlMin);
    await user.save();
    await sendOtpEmail({ to: user.email, purpose, code, ttlMin });
    res.status(200).json({ message: 'OTP sent' });
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
}


