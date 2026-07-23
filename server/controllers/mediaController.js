import sharp from 'sharp'
import { Media } from '../models/media.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { HttpError } from '../utils/httpError.js'

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) throw new HttpError(400, 'An image file is required in the image field')
  const image = sharp(req.file.buffer, { failOn: 'error' })
  const metadata = await image.metadata()
  const optimized = await image.rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82, effort: 4 }).toBuffer()
  const media = await Media.create({ filename: `${Date.now()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '-')}.webp`, originalName: req.file.originalname, mimeType: 'image/webp', size: optimized.byteLength, width: metadata.width, height: metadata.height, alt: req.body.alt || '', data: optimized })
  res.status(201).json({ success: true, data: { id: media.id, filename: media.filename, mimeType: media.mimeType, size: media.size, width: media.width, height: media.height, alt: media.alt, url: `/api/v1/media/${media.id}` } })
})

export const getImage = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id).select('+data')
  if (!media) throw new HttpError(404, 'Image not found')
  res.set({ 'Content-Type': media.mimeType, 'Content-Length': media.data.length, 'Cache-Control': 'public, max-age=31536000, immutable', 'ETag': media.id })
  res.send(media.data)
})

export const deleteImage = asyncHandler(async (req, res) => {
  const media = await Media.findByIdAndDelete(req.params.id)
  if (!media) throw new HttpError(404, 'Image not found')
  res.status(204).send()
})
