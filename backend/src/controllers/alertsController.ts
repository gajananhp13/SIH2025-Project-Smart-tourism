import { z } from 'zod';
import { Alert } from '../models/Alert.js';

const alertSchema = z.object({
  type: z.enum(['panic','geofence_enter','geofence_exit','anomaly']),
  location: z.object({ lat: z.number(), lng: z.number() }).optional(),
  meta: z.record(z.string(), z.any()).optional(),
});

export async function createAlert(req: any, res: any) {
  try {
    const data = alertSchema.parse(req.body);
    const alert = await Alert.create({ ...data, userId: (req as any).user.sub });
    return res.status(201).json(alert);
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }
}

export async function listMyAlerts(req: any, res: any) {
  const items = await Alert.find({ userId: (req as any).user.sub }).sort({ createdAt: -1 });
  return res.json(items);
}
