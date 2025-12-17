import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/dbConnect';
import { User } from '@/backend/models/user';
import jwt from 'jsonwebtoken';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });
  try {
    await dbConnect();
    const { email, code, purpose, newPassword } = req.body || {};
    if (!email || !code || !['login', 'reset'].includes(purpose)) {
      return res.status(400).json({ message: 'Invalid parameters' });
    }
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password +otpCode +otpPurpose +otpExpiresAt');
    if (!user || !user.otpCode || !user.otpPurpose || !user.otpExpiresAt) {
      return res.status(400).json({ message: 'No OTP pending' });
    }
    if (user.otpPurpose !== purpose) return res.status(400).json({ message: 'OTP purpose mismatch' });
    if (user.otpCode !== code) return res.status(400).json({ message: 'Invalid OTP' });
    if (user.otpExpiresAt.getTime() < Date.now()) return res.status(400).json({ message: 'OTP expired' });

    // Clear OTP fields
    user.otpCode = null;
    user.otpPurpose = null;
    user.otpExpiresAt = null;

    if (purpose === 'reset') {
      if (!newPassword) return res.status(400).json({ message: 'New password required' });
      user.password = newPassword;
      await user.save();
      return res.status(200).json({ message: 'Password reset successfully' });
    }

    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '30d' });
    res.status(200).json({
      message: 'OTP verified',
      user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email },
      token,
    });
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
}


