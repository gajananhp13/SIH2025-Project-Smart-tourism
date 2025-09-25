import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true, select: false },
  name: { type: String, required: true },
  role: { type: String, enum: ['tourist','authority'], default: 'tourist' },
  emergencyContacts: [{ name: String, phone: String, relationship: String }],
  itinerary: [{ day: Number, location: String, geo: { lat: Number, lng: Number } }],
  kyc: {
    passportNumber: String,
    aadhaar: String,
    nationality: String,
    dob: Date,
  },
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
