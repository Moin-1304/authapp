import type { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/dbConnect';
import { User } from '@/backend/models/user';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';

const clientId = process.env.GOOGLE_CLIENT_ID || '';
const googleClient = clientId ? new OAuth2Client(clientId) : null;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });
  try {
    await dbConnect();
    const { idToken } = req.body || {};
    if (!idToken) return res.status(400).json({ message: 'idToken required' });
    if (!googleClient) return res.status(500).json({ message: 'Google client not configured' });

    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: clientId,
    });
    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      return res.status(400).json({ message: 'Invalid Google token' });
    }
    const email = payload.email.toLowerCase();
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        email,
        firstName: payload.given_name || 'Google',
        lastName: payload.family_name || 'User',
        googleId: payload.sub,
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '30d' });
    res.status(200).json({
      message: 'Google login successful',
      user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email },
      token,
    });
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Server error' });
  }
}


