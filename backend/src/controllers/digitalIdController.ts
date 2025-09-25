import qrcode from 'qrcode';
import crypto from 'crypto';
import { DigitalId } from '../models/DigitalId.js';
import { User } from '../models/User.js';
import { registerDigitalId } from '../services/blockchainService.js';

export async function issueDigitalId(req: any, res: any) {
  try {
    const user = await User.findById((req as any).user.sub);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);
    const kycString = JSON.stringify({ kyc: user.kyc, itinerary: user.itinerary });
    const kycHash = crypto.createHash('sha256').update(kycString).digest('hex');
    const chain = await registerDigitalId({ userId: String(user._id), kycHash, expiresAt: expiresAt.toISOString() });
    const qrPayload = { userId: user._id, tx: chain.txId, exp: expiresAt.getTime() };
    const qr = await qrcode.toDataURL(JSON.stringify(qrPayload));
    const doc = await DigitalId.create({ userId: user._id, blockchainTx: chain.txId, qrData: qr, expiresAt });
    return res.status(201).json({ id: doc._id, qr: qr, expiresAt, tx: chain.txId });
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }
}

export async function getMyDigitalId(req: any, res: any) {
  const doc = await DigitalId.findOne({ userId: (req as any).user.sub }).sort({ createdAt: -1 });
  if (!doc || !doc.expiresAt || doc.expiresAt.getTime() < Date.now()) return res.status(404).json({ message: 'No active ID' });
  return res.json({ id: doc._id, qr: doc.qrData, expiresAt: doc.expiresAt, tx: doc.blockchainTx });
}
