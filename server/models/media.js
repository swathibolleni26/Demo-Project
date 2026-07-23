import mongoose from 'mongoose'

const mediaSchema = new mongoose.Schema({
  filename: { type: String, required: true, trim: true },
  originalName: { type: String, required: true, trim: true },
  mimeType: { type: String, required: true, enum: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'] },
  size: { type: Number, required: true, max: 8 * 1024 * 1024 },
  width: Number,
  height: Number,
  alt: { type: String, default: '' },
  data: { type: Buffer, required: true, select: false },
}, { timestamps: true, versionKey: false })

export const Media = mongoose.model('Media', mediaSchema)
