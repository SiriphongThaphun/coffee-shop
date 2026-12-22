import { Hono } from 'hono'
import { CoffeeService, type CoffeeRepository, type CoffeeType, type NewCoffee } from '../services/CoffeeService.ts'

// สร้าง service ครั้งเดียวที่ระดับโมดูล ประกาศชนิดเป็นสัญญา CoffeeRepository
const service: CoffeeRepository = new CoffeeService([
  { name: 'Espresso', price: 50, type: 'hot', description: 'กาแฟเข้มข้นช็อตเดียว', available: true },
  { name: 'Latte', price: 70, type: 'iced', description: 'เอสเปรสโซกับนมสด', available: true },
  { name: 'Mocha', price: 70, type: 'frappe', description: 'กาแฟผสมช็อกโกแลตปั่น', available: false },
  { name: 'Americano', price: 55, type: 'iced', description: 'เอสเปรสโซเติมน้ำ', available: true },
  { name: 'Cappuccino', price: 60, type: 'hot', description: 'เอสเปรสโซกับฟองนมหนา', available: true },
])

// ใช้ตรวจว่า type ที่ส่งมาเป็นหนึ่งในสามค่าที่อนุญาต
const coffeeTypes: CoffeeType[] = ['hot', 'iced', 'frappe']

function isCoffeeType(value: unknown): value is CoffeeType {
  return coffeeTypes.includes(value as CoffeeType)
}

// ใช้ path ย่อย ('/' และ '/:id') เพราะ app.ts mount ไว้ที่ /api/coffees แล้ว
export const coffeesRoute = new Hono()
  // อ่านเมนูทั้งหมด
  .get('/', async (c) => c.json(await service.findAll()))

  // อ่านเมนูตาม id
  .get('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = await service.findById(id)
    if (!coffee) return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
    return c.json(coffee, 200)
  })

  // สร้างเมนูใหม่ ตอบ 201 Created
  .post('/', async (c) => {
    const body = await c.req.json<Partial<NewCoffee>>()
    if (!body.name || typeof body.price !== 'number' || !isCoffeeType(body.type)) {
      return c.json({ error: 'กรุณาส่ง name, price (ตัวเลข) และ type (hot, iced หรือ frappe)' }, 400)
    }
    const coffee = await service.create({
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    })
    return c.json(coffee, 201)
  })

  // แก้ไขบางฟิลด์ (PATCH)
  .patch('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const body = await c.req.json<Partial<NewCoffee>>()
    const coffee = await service.update(id, body)
    if (!coffee) return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
    return c.json(coffee, 200)
  })

  // ลบเมนู ตอบ 204 No Content
  .delete('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const removed = await service.remove(id)
    if (!removed) return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
    return c.body(null, 204)
  })