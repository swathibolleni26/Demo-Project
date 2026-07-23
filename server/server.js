import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import { connectDatabase, disconnectDatabase } from './config/database.js'
import { env } from './config/environment.js'
import { errorHandler } from './middlewares/errorHandler.js'
import { notFound } from './middlewares/notFound.js'
import portfolioRoutes from './routes/portfolioRoutes.js'
import mediaRoutes from './routes/mediaRoutes.js'

const app = express()

app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({ origin: env.corsOrigins, credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb' }))
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'))
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false }))

app.get('/health', (_req, res) => res.json({ success: true, data: { status: 'ok', service: 'portfolio-api', timestamp: new Date().toISOString() } }))
app.use('/api/v1', portfolioRoutes)
app.use('/api/v1/media', mediaRoutes)
app.use(notFound)
app.use(errorHandler)

const server = await connectDatabase().then(() => app.listen(env.port, () => console.log(`Portfolio API listening on port ${env.port}`)))

const shutdown = async (signal) => {
	console.log(`${signal} received, shutting down gracefully`)
	server.close(async () => { await disconnectDatabase(); process.exit(0) })
}
process.on('SIGTERM', () => shutdown('SIGTERM'))
process.on('SIGINT', () => shutdown('SIGINT'))
process.on('unhandledRejection', (error) => { console.error('Unhandled rejection', error); shutdown('unhandledRejection') })

export default app
