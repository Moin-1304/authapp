import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/dbConnect';
import { User } from '@/backend/models/user';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });
  try {
    await dbConnect();
    const { email, code, newPassword } = req.body || {};
    if (!email || !code || !newPassword) {
      return res.status(400).json({ message: 'Invalid parameters' });
    }
    // Delegate to verify-otp logic (purpose reset)
    const user = await User.findOne({ email: email.toLowerCase() }).select('+otpCode +otpPurpose +otpExpiresAt +password');
    if (!user || !user.otpCode || !user.otpPurpose || !user.otpExpiresAt) {
      return res.status(400).json({ message: 'No OTP pending' });
    }
    if (user.otpPurpose !== 'reset') return res.status(400).json({ message: 'OTP purpose mismatch' });
    if (user.otpCode !== code) return res.status(400).json({ message: 'Invalid OTP' });
    if (user.otpExpiresAt.getTime() < Date.now()) return res.status(400).json({ message: 'OTP expired' });
    user.password = newPassword;
    user.otpCode = null;
    user.otpPurpose = null;
    user.otpExpiresAt = null;
    await user.save();
    res.status(200).json({ message: 'Password reset successfully' });
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
}


