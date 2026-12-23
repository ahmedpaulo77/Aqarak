import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import authRoutes from './routes/auth'
import dashboardRoutes from './routes/dashboard'
import propertiesRoutes from './routes/properties'
import peopleRoutes from './routes/people'
import contractsRoutes from './routes/contracts'
import paymentsRoutes from './routes/payments'
import maintenanceRoutes from './routes/maintenance'
import reportsRoutes from './routes/reports'
import { seedIfEmpty } from './lib/seedIfEmpty'

const app = express()
const PORT = Number(process.env.PORT || 4000)

app.use(helmet())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
    credentials: true,
  })
)
app.use(express.json({ limit: '2mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'aqarak-api', timestamp: new Date().toISOString() })
})

app.use('/api/auth', authRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/properties', propertiesRoutes)
app.use('/api/people', peopleRoutes)
app.use('/api/contracts', contractsRoutes)
app.use('/api/payments', paymentsRoutes)
app.use('/api/maintenance', maintenanceRoutes)
app.use('/api/reports', reportsRoutes)

// Global error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled API Error:', err)
  res.status(500).json({ error: 'حدث خطأ داخلي في الخادم' })
})

app.listen(PORT, async () => {
  console.log(`🚀 Aqarak API running on http://localhost:${PORT}`)
  try {
    await seedIfEmpty()
  } catch (err) {
    console.error('Auto-seed skipped/failed:', err)
  }
})
