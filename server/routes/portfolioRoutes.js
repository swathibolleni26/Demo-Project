import { Router } from 'express'
import { requireAdmin } from '../middlewares/admin.js'
import { validate } from '../middlewares/validation.js'
import { resourceController } from '../controllers/resourceController.js'
import { resourceValidators } from '../validators/resourceValidators.js'
import { Profile, Project, Skill, Experience, Education, Certification, Achievement, Article, Testimonial, Service, Inquiry } from '../models/portfolio.js'

const router = Router()
const resources = [
  ['profiles', Profile, 'profile', false], ['projects', Project, 'project', true], ['skills', Skill, 'skill', false], ['experiences', Experience, 'experience', false], ['education', Education, 'education', false], ['certifications', Certification, 'certification', false], ['achievements', Achievement, 'achievement', false], ['articles', Article, 'article', true], ['testimonials', Testimonial, 'testimonial', false], ['services', Service, 'service', false], ['inquiries', Inquiry, 'inquiry', false],
]

for (const [path, Model, name, slugField] of resources) {
  const controller = resourceController({ Model, name, slugField })
  const validator = resourceValidators[path]
  const route = Router()
  route.get('/', controller.list)
  route.get('/:id', controller.get)
  route.post('/', ...(path === 'inquiries' ? [] : [requireAdmin]), validate(validator.create), controller.create)
  route.patch('/:id', requireAdmin, validate(validator.update), controller.update)
  route.delete('/:id', requireAdmin, controller.remove)
  router.use(`/${path}`, route)
}

export default router
