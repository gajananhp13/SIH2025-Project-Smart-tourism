import mongoose, { Schema } from 'mongoose';

const digitalIdSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  blockchainTx: String,
  qrData: String,
  expiresAt: Date,
}, { timestamps: true });

export const DigitalId = mongoose.model('DigitalId', digitalIdSchema);
