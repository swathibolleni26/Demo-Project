import mongoose from 'mongoose'

const { Schema, model } = mongoose
const options = { timestamps: true, versionKey: false, strict: true }
const seoSchema = new Schema({ title: String, description: String, keywords: [String] }, { _id: false })
const linkSchema = new Schema({ label: String, url: { type: String, required: true }, icon: String }, { _id: false })

const profileSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  title: { type: String, required: true, trim: true, maxlength: 160 },
  bio: { type: String, required: true, maxlength: 3000 },
  location: String,
  email: { type: String, required: true, lowercase: true, trim: true },
  availability: { type: String, default: 'Available for select projects' },
  resumeUrl: String,
  profileImageId: { type: Schema.Types.ObjectId, ref: 'Media' },
  socialLinks: [linkSchema],
  seo: seoSchema,
}, options)

const projectSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  slug: { type: String, required: true, unique: true, index: true },
  type: { type: String, required: true, maxlength: 80 },
  description: { type: String, required: true, maxlength: 500 },
  body: { type: String, maxlength: 12000 },
  technologies: { type: [String], default: [] },
  category: String,
  role: String,
  year: Number,
  liveUrl: String,
  repositoryUrl: String,
  gallery: [{ type: Schema.Types.ObjectId, ref: 'Media' }],
  featured: { type: Boolean, default: false, index: true },
  published: { type: Boolean, default: true, index: true },
  displayOrder: { type: Number, default: 0, index: true },
  seo: seoSchema,
}, options)
projectSchema.index({ published: 1, featured: 1, displayOrder: 1 })

const skillSchema = new Schema({ name: { type: String, required: true, trim: true, unique: true }, category: String, icon: String, proficiency: String, displayOrder: { type: Number, default: 0 }, visible: { type: Boolean, default: true } }, options)
const experienceSchema = new Schema({ company: { type: String, required: true }, role: { type: String, required: true }, location: String, employmentType: String, startDate: Date, endDate: Date, current: Boolean, description: String, achievements: [String], technologies: [String], displayOrder: { type: Number, default: 0 } }, options)
const educationSchema = new Schema({ institution: { type: String, required: true }, degree: { type: String, required: true }, field: String, startDate: Date, endDate: Date, description: String, grade: String }, options)
const certificationSchema = new Schema({ name: { type: String, required: true }, issuer: { type: String, required: true }, issueDate: Date, expiryDate: Date, credentialUrl: String, credentialId: String }, options)
const achievementSchema = new Schema({ title: { type: String, required: true }, organization: String, date: Date, description: String, url: String }, options)
const articleSchema = new Schema({ title: { type: String, required: true, maxlength: 180 }, slug: { type: String, required: true, unique: true, index: true }, excerpt: { type: String, maxlength: 500 }, content: { type: String, required: true }, coverImageId: { type: Schema.Types.ObjectId, ref: 'Media' }, tags: [String], readingTime: Number, published: { type: Boolean, default: false, index: true }, publishedAt: Date, seo: seoSchema }, options)
articleSchema.index({ published: 1, publishedAt: -1 })
const testimonialSchema = new Schema({ author: { type: String, required: true }, role: String, company: String, quote: { type: String, required: true, maxlength: 1000 }, avatarId: { type: Schema.Types.ObjectId, ref: 'Media' }, visible: { type: Boolean, default: true }, displayOrder: { type: Number, default: 0 } }, options)
const serviceSchema = new Schema({ title: { type: String, required: true }, description: { type: String, required: true }, deliverables: [String], priceLabel: String, displayOrder: { type: Number, default: 0 }, visible: { type: Boolean, default: true } }, options)
const inquirySchema = new Schema({ name: { type: String, required: true, maxlength: 120 }, email: { type: String, required: true, lowercase: true, trim: true }, subject: { type: String, maxlength: 180 }, message: { type: String, required: true, maxlength: 5000 }, status: { type: String, enum: ['new', 'read', 'replied', 'archived'], default: 'new', index: true }, source: String, userAgent: String }, options)
inquirySchema.index({ createdAt: -1 })

export const Profile = model('Profile', profileSchema)
export const Project = model('Project', projectSchema)
export const Skill = model('Skill', skillSchema)
export const Experience = model('Experience', experienceSchema)
export const Education = model('Education', educationSchema)
export const Certification = model('Certification', certificationSchema)
export const Achievement = model('Achievement', achievementSchema)
export const Article = model('Article', articleSchema)
export const Testimonial = model('Testimonial', testimonialSchema)
export const Service = model('Service', serviceSchema)
export const Inquiry = model('Inquiry', inquirySchema)
