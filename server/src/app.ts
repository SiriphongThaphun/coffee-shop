import { Hono } from 'hono'
import { coffeesRoute } from './routes/coffees.ts'

// ส่งต่อชนิดข้อมูลจาก service เพื่อให้ไฟล์ test เดิมของบทที่ 4 ที่ import จาก app.ts ยังใช้ได้
export type { Coffee, CoffeeType } from './services/CoffeeService.ts'

// ทุก endpoint อยู่ใต้ /api
export const app = new Hono().route('/api/coffees', coffeesRoute)

// ใช้กับ Hono RPC และการทดสอบ
export type AppType = typeof app