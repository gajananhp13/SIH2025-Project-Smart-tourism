import { z } from 'zod';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { DigitalId } from '../models/DigitalId.js';
import { User } from '../models/User.js';
import { Alert } from '../models/Alert.js';

const verifySchema = z.object({
	qrPayload: z.string(),
});

export async function verifyDigitalId(req: Request, res: Response) {
	try {
		const { qrPayload } = verifySchema.parse(req.body);
		const data = JSON.parse(qrPayload) as { userId: string; tx: string; exp: number };
		if (Date.now() > data.exp) {
			return res.status(410).json({ valid: false, reason: 'expired' });
		}
		const doc = await DigitalId.findOne({ userId: data.userId, blockchainTx: data.tx }).sort({ createdAt: -1 });
		if (!doc) return res.status(404).json({ valid: false, reason: 'not_found' });
		const user = await User.findById(data.userId);
		return res.json({ valid: true, user: { id: user?._id, name: user?.name, kyc: user?.kyc }, tx: data.tx, expiresAt: new Date(data.exp) });
	} catch (e: any) {
		return res.status(400).json({ error: e.message });
	}
}

export async function listRecentAlerts(_req: Request, res: Response) {
	const items = await Alert.find({}).sort({ createdAt: -1 }).limit(200).lean();
	return res.json(items);
}

const efirSchema = z.object({
	userId: z.string(),
	report: z.string().min(10),
});

export async function createEFIR(req: Request, res: Response) {
	try {
		const { userId, report } = efirSchema.parse(req.body);
		const token = jwt.sign({ userId, type: 'EFIR' }, process.env.JWT_SECRET || 'dev', { expiresIn: '30d' });
		return res.status(201).json({ caseId: 'EFIR-' + Date.now(), token });
	} catch (e: any) {
		return res.status(400).json({ error: e.message });
	}
}
