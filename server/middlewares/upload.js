import multer from 'multer'

const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif'])

export const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => callback(null, allowedTypes.has(file.mimetype)),
}).single('image')
