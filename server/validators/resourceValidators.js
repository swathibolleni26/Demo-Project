import { z } from 'zod'

const text = (max = 5000) => z.string().trim().max(max)
const url = z.string().url().or(z.literal('')).optional()
const array = z.array(z.string().trim()).default([])
const base = (shape, required = []) => {
  const schema = z.object(shape).strip()
  const create = required.length ? schema.required(Object.fromEntries(required.map((key) => [key, true]))) : schema
  return { create, update: schema.partial() }
}

export const resourceValidators = {
  profiles: base({ name: text(120), title: text(160), bio: text(3000), email: z.string().email(), location: text(160).optional(), availability: text(160).optional(), resumeUrl: url, socialLinks: z.array(z.object({ label: text(80), url: z.string().url(), icon: text(50).optional() })).optional(), seo: z.record(z.string(), z.unknown()).optional() }, ['name', 'title', 'bio', 'email']),
  projects: base({ title: text(140), slug: text(180).optional(), type: text(80), description: text(500), body: text(12000).optional(), technologies: array, category: text(80).optional(), role: text(120).optional(), year: z.coerce.number().int().min(1900).max(2200).optional(), liveUrl: url, repositoryUrl: url, gallery: z.array(z.string()).optional(), featured: z.boolean().optional(), published: z.boolean().optional(), displayOrder: z.number().int().optional(), seo: z.record(z.string(), z.unknown()).optional() }, ['title', 'type', 'description']),
  skills: base({ name: text(100), category: text(100).optional(), icon: text(80).optional(), proficiency: text(80).optional(), displayOrder: z.number().int().optional(), visible: z.boolean().optional() }, ['name']),
  experiences: base({ company: text(140), role: text(140), location: text(140).optional(), employmentType: text(80).optional(), startDate: z.coerce.date().optional(), endDate: z.coerce.date().optional(), current: z.boolean().optional(), description: text(3000).optional(), achievements: array, technologies: array, displayOrder: z.number().int().optional() }, ['company', 'role']),
  education: base({ institution: text(180), degree: text(180), field: text(180).optional(), startDate: z.coerce.date().optional(), endDate: z.coerce.date().optional(), description: text(3000).optional(), grade: text(80).optional() }, ['institution', 'degree']),
  certifications: base({ name: text(180), issuer: text(180), issueDate: z.coerce.date().optional(), expiryDate: z.coerce.date().optional(), credentialUrl: url, credentialId: text(180).optional() }, ['name', 'issuer']),
  achievements: base({ title: text(180), organization: text(180).optional(), date: z.coerce.date().optional(), description: text(3000).optional(), url }, ['title']),
  articles: base({ title: text(180), slug: text(180).optional(), excerpt: text(500).optional(), content: text(30000), coverImageId: z.string().optional(), tags: array, readingTime: z.number().int().min(1).optional(), published: z.boolean().optional(), publishedAt: z.coerce.date().optional(), seo: z.record(z.string(), z.unknown()).optional() }, ['title', 'content']),
  testimonials: base({ author: text(140), role: text(140).optional(), company: text(140).optional(), quote: text(1000), avatarId: z.string().optional(), visible: z.boolean().optional(), displayOrder: z.number().int().optional() }, ['author', 'quote']),
  services: base({ title: text(180), description: text(2000), deliverables: array, priceLabel: text(120).optional(), displayOrder: z.number().int().optional(), visible: z.boolean().optional() }, ['title', 'description']),
  inquiries: base({ name: text(120), email: z.string().email(), subject: text(180).optional(), message: text(5000), status: z.enum(['new', 'read', 'replied', 'archived']).optional() }, ['name', 'email', 'message']),
}
