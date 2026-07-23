import mongoose from 'mongoose'
import { asyncHandler } from '../utils/asyncHandler.js'
import { HttpError } from '../utils/httpError.js'
import { createSlug } from '../utils/slug.js'

const allowedFilters = new Set(['published', 'featured', 'visible', 'status', 'category'])
const parseBoolean = (value) => value === 'true' ? true : value === 'false' ? false : value

export const resourceController = ({ Model, name, slugField = false }) => ({
  list: asyncHandler(async (req, res) => {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1)
    const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 12, 1), 100)
    const filter = {}
    for (const [key, value] of Object.entries(req.query)) if (allowedFilters.has(key)) filter[key] = parseBoolean(value)
    if (req.query.search) filter.$or = [{ title: { $regex: req.query.search, $options: 'i' } }, { name: { $regex: req.query.search, $options: 'i' } }, { description: { $regex: req.query.search, $options: 'i' } }]
    const sort = req.query.sort === 'oldest' ? { createdAt: 1 } : { displayOrder: 1, createdAt: -1 }
    const [items, total] = await Promise.all([Model.find(filter).sort(sort).skip((page - 1) * limit).limit(limit), Model.countDocuments(filter)])
    res.json({ success: true, data: items, meta: { page, limit, total, pages: Math.ceil(total / limit) } })
  }),
  get: asyncHandler(async (req, res) => {
    const query = slugField && !mongoose.isValidObjectId(req.params.id)
      ? { slug: req.params.id }
      : mongoose.isValidObjectId(req.params.id)
        ? { _id: req.params.id }
        : null
    if (!query) throw new HttpError(400, 'Invalid resource id or slug')
    const item = await Model.findOne(query)
    if (!item) throw new HttpError(404, `${name} not found`)
    res.json({ success: true, data: item })
  }),
  create: asyncHandler(async (req, res) => {
    const payload = { ...req.body }
    if (slugField && !payload.slug && payload.title) payload.slug = createSlug(payload.title)
    const item = await Model.create(payload)
    res.status(201).json({ success: true, data: item })
  }),
  update: asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Invalid resource id')
    const payload = { ...req.body }
    if (slugField && payload.title && !payload.slug) payload.slug = createSlug(payload.title)
    const item = await Model.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true })
    if (!item) throw new HttpError(404, `${name} not found`)
    res.json({ success: true, data: item })
  }),
  remove: asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) throw new HttpError(400, 'Invalid resource id')
    const item = await Model.findByIdAndDelete(req.params.id)
    if (!item) throw new HttpError(404, `${name} not found`)
    res.status(204).send()
  }),
})
