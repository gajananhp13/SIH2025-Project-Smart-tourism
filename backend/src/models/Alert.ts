import mongoose, { Schema } from 'mongoose';
const alertSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['panic','geofence_enter','geofence_exit','anomaly'], required: true },
  location: { lat: Number, lng: Number },
  meta: Schema.Types.Mixed,
}, { timestamps: true });
export const Alert = mongoose.model('Alert', alertSchema);
