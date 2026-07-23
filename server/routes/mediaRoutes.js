import { Router } from 'express'
import { imageUpload } from '../middlewares/upload.js'
import { requireAdmin } from '../middlewares/admin.js'
import { deleteImage, getImage, uploadImage } from '../controllers/mediaController.js'

const router = Router()
router.post('/', requireAdmin, imageUpload, uploadImage)
router.get('/:id', getImage)
router.delete('/:id', requireAdmin, deleteImage)
export default router
