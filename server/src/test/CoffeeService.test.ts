import { describe, it, expect } from 'vitest'
import { CoffeeService, type NewCoffee } from '../services/CoffeeService.ts'

// ข้อมูลตั้งต้น test ทุกข้อสร้าง new CoffeeService(...) ใหม่ จึงไม่กระทบกัน
const seed: NewCoffee[] = [
  { name: 'Espresso', price: 50, type: 'hot', description: '', available: true },
  { name: 'Latte', price: 70, type: 'iced', description: '', available: true },
  { name: 'Mocha', price: 70, type: 'frappe', description: '', available: false },
]

describe('CoffeeService', () => {
  it('(ก) constructor กำหนด id อัตโนมัติเริ่มที่ 1', async () => {
    const service = new CoffeeService(seed)
    const all = await service.findAll()
    expect(all.map((c) => c.id)).toEqual([1, 2, 3])
    expect(all[0]).toMatchObject({ id: 1, name: 'Espresso' })
  })

  it('ไม่ส่งข้อมูลเริ่มต้นได้รายการว่าง', async () => {
    const service = new CoffeeService()
    expect(await service.findAll()).toEqual([])
  })

  it('(ข) create ได้ id ถัดไป แล้ว findById เจอ', async () => {
    const service = new CoffeeService(seed)
    const created = await service.create({ name: 'Matcha', price: 75, type: 'frappe', description: 'ชาเขียว', available: true })
    expect(created.id).toBe(4)
    expect(await service.findById(4)).toEqual(created)
  })

  it('(ค) update เปลี่ยนเฉพาะฟิลด์ที่ส่งมา และเปลี่ยน available เป็น false ได้', async () => {
    const service = new CoffeeService(seed)
    const updated = await service.update(1, { available: false })
    expect(updated).toEqual({ id: 1, name: 'Espresso', price: 50, type: 'hot', description: '', available: false })
  })

  it('(ค) update เปลี่ยน price เป็น 0 ได้', async () => {
    const service = new CoffeeService(seed)
    expect((await service.update(2, { price: 0 }))?.price).toBe(0)
  })

  it('(ง) update และ findById id ที่ไม่มีได้ undefined', async () => {
    const service = new CoffeeService(seed)
    expect(await service.update(99, { price: 10 })).toBeUndefined()
    expect(await service.findById(99)).toBeUndefined()
  })

  it('(จ) remove ได้ true แล้วลบซ้ำได้ false', async () => {
    const service = new CoffeeService(seed)
    expect(await service.remove(2)).toBe(true)
    expect(await service.remove(2)).toBe(false)
    expect(await service.findById(2)).toBeUndefined()
  })
})