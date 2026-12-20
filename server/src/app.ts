import { Hono } from 'hono'

export type CoffeeType = 'hot' | 'iced' | 'frappe'

// ต่อยอดจากชนิด Coffee ในแบบปฏิบัติการท้ายบทที่ 2 โดยเพิ่ม description
export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

// ข้อมูลเก็บใน array ในหน่วยความจำ ข้อมูลจะกลับเป็นค่าตั้งต้นเมื่อ server เริ่มใหม่
export const initialMenu: Coffee[] = [
  { id: 1, name: 'Espresso', price: 50, type: 'hot', description: 'กาแฟเข้มข้นช็อตเดียว', available: true },
  { id: 2, name: 'Latte', price: 70, type: 'iced', description: 'เอสเปรสโซกับนมสด', available: true },
  { id: 3, name: 'Mocha', price: 70, type: 'frappe', description: 'กาแฟผสมช็อกโกแลตปั่น', available: false },
  { id: 4, name: 'Americano', price: 55, type: 'iced', description: 'เอสเปรสโซเติมน้ำ', available: true },
  { id: 5, name: 'Cappuccino', price: 60, type: 'hot', description: 'เอสเปรสโซกับฟองนมหนา', available: true },
]

let nextId = 6

// ใช้ตรวจว่า type ที่ส่งมาเป็นหนึ่งในสามค่าที่อนุญาต
const coffeeTypes: CoffeeType[] = ['hot', 'iced', 'frappe']

function isCoffeeType(value: unknown): value is CoffeeType {
  return coffeeTypes.includes(value as CoffeeType)
}

// ทุก endpoint อยู่ใต้ /api
export const app = new Hono()
  // อ่านเมนูทั้งหมด
  .get('/api/coffees', (c) => c.json(initialMenu))

  // อ่านเมนูตาม id (path parameter เป็น string เสมอ ต้องแปลงเป็นตัวเลขก่อน)
  .get('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    // ต้องใช้ .find() เพื่อค้นหา item จากค่าของ attribute (ไม่ใช่ initialMenu[id] ซึ่งเป็นตำแหน่งใน array)
    const coffee = initialMenu.find((item) => item.id === id)
    if (!coffee) return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
    return c.json(coffee, 200)
  })

  // สร้างเมนูใหม่ ตอบ 201 Created
  .post('/api/coffees', async (c) => {
    const body = await c.req.json<Partial<Coffee>>()
    // ตรวจ price ด้วย typeof เพราะ !body.price จะมองราคา 0 ว่าไม่ได้ส่ง และยอมรับ "50" ที่เป็น string
    if (!body.name || typeof body.price !== 'number' || !isCoffeeType(body.type)) {
      return c.json({ error: 'กรุณาส่ง name, price (ตัวเลข) และ type (hot, iced หรือ frappe)' }, 400)
    }
    const coffee: Coffee = {
      id: nextId++,
      name: body.name,
      price: body.price,
      type: body.type, // ใช้ค่าที่ client ส่งมา ไม่ fix เป็น 'hot'
      description: body.description ?? '', // ไม่ได้ส่งมาให้ใช้ ''
      available: body.available ?? true, // ไม่ได้ส่งมาให้ใช้ true
    }
    initialMenu.push(coffee)
    return c.json(coffee, 201)
  })

  // แก้ไขบางฟิลด์ (PATCH) ฟิลด์ที่ไม่ได้ส่งมาจะคงค่าเดิม
  .patch('/api/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = initialMenu.find((item) => item.id === id)
    if (!coffee) return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)

    const body = await c.req.json<Partial<Coffee>>()
    // ใช้ !== undefined เพื่อให้เปลี่ยน available เป็น false และ price เป็น 0 ได้ (หัวข้อ 4.6.4)
    if (body.name !== undefined) coffee.name = body.name
    if (body.price !== undefined) coffee.price = body.price
    if (body.type !== undefined) coffee.type = body.type
    if (body.description !== undefined) coffee.description = body.description
    if (body.available !== undefined) coffee.available = body.available
    return c.json(coffee, 200)
  })

  // ลบเมนู ตอบ 204 No Content (ไม่มี body)
  .delete('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const index = initialMenu.findIndex((item) => item.id === id)
    if (index === -1) return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
    initialMenu.splice(index, 1)
    return c.body(null, 204)
  })

// ใช้กับ Hono RPC และการทดสอบ
export type AppType = typeof app
