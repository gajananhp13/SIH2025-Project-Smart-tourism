import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { z } from 'zod';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2),
});

export async function register(req: any, res: any) {
  try {
    const data = registerSchema.parse(req.body);
    const existing = await User.findOne({ email: data.email });
    if (existing) return res.status(409).json({ message: 'Email exists' });
    const hash = await bcrypt.hash(data.password, 10);
    const user = await User.create({ ...data, password: hash });
    return res.status(201).json({ id: user._id });
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function login(req: any, res: any) {
  try {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email }).select('+password');
    if (!user) return res.status(401).json({ message: 'Invalid creds' });
    const ok = await bcrypt.compare(data.password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid creds' });
    const token = jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET || 'dev', { expiresIn: '7d' });
    return res.json({ token });
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }
}

// Demo login (mock auth) for showcasing functionality
const demoSchema = z.object({
  role: z.enum(['tourist', 'authority']).optional().default('tourist'),
});

export async function demoLogin(req: any, res: any) {
  if (process.env.DEMO_MODE !== 'true') return res.status(403).json({ message: 'Demo disabled' });
  try {
    const { role } = demoSchema.parse(req.body || {});
    const email = role === 'authority' ? 'authority.demo@example.com' : 'tourist.demo@example.com';
    let user = await User.findOne({ email });
    if (!user) {
      if (role === 'authority') {
        user = await User.create({
          email,
          password: 'x',
          name: 'Authority Demo',
          role: 'authority',
        });
      } else {
        user = await User.create({
          email,
          password: 'x',
          name: 'Tourist Demo',
          role: 'tourist',
          kyc: { passportNumber: 'P1234567', aadhaar: 'XXXX-XXXX-1234', nationality: 'IN', dob: new Date('1995-01-01') },
          emergencyContacts: [{ name: 'Alice', phone: '+91-90000-00000', relationship: 'Friend' }],
          itinerary: [
            { day: 1, location: 'New Delhi', geo: { lat: 28.6139, lng: 77.209 } },
            { day: 2, location: 'Agra', geo: { lat: 27.1767, lng: 78.0081 } },
          ],
        });
      }
    }
    const token = jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET || 'dev', { expiresIn: '7d' });
    return res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } });
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }
}

export async function logout(req: any, res: any) {
  // For JWT, logout is client-side (remove token)
  // This endpoint exists for consistency and future token blacklisting
  return res.json({ message: 'Logged out successfully' });
}
