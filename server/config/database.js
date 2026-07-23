import mongoose from 'mongoose'
import { env } from './environment.js'

let connectionPromise

export function connectDatabase() {
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(env.mongoUri, {
      maxPoolSize: env.mongoMaxPoolSize,
      minPoolSize: 0,
      maxIdleTimeMS: 300000,
      connectTimeoutMS: 10000,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 30000,
    }).then(() => mongoose.connection)
  }
  return connectionPromise
}

export async function disconnectDatabase() {
  connectionPromise = undefined
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect()
}
