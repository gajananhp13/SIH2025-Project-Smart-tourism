import { z } from 'zod';
import { User } from '../models/User.js';

const onboardingSchema = z.object({
  emergencyContacts: z.array(z.object({ name: z.string(), phone: z.string(), relationship: z.string() })).min(1),
  itinerary: z.array(z.object({ day: z.number(), location: z.string(), geo: z.object({ lat: z.number(), lng: z.number() }) })).min(1),
  kyc: z.object({ passportNumber: z.string().optional(), aadhaar: z.string().optional(), nationality: z.string(), dob: z.string() }),
});

export async function submitOnboarding(req: any, res: any) {
  try {
    const data = onboardingSchema.parse(req.body);
    const user = await User.findByIdAndUpdate((req as any).user.sub, data, { new: true });
    return res.json({ ok: true, user });
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }
}
