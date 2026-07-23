import { z } from 'zod'

const values = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  MONGODB_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/developer_portfolio'),
  CORS_ORIGINS: z.string().default('http://localhost:5173'),
  ADMIN_API_KEY: z.string().optional(),
  MONGO_MAX_POOL_SIZE: z.coerce.number().int().positive().max(100).default(10),
}).parse(process.env)

export const env = {
  nodeEnv: values.NODE_ENV,
  port: values.PORT,
  mongoUri: values.MONGODB_URI,
  mongoMaxPoolSize: values.MONGO_MAX_POOL_SIZE,
  corsOrigins: values.CORS_ORIGINS.split(',').map((origin) => origin.trim()).filter(Boolean),
  adminApiKey: values.ADMIN_API_KEY,
}
