import type { Coffee, CoffeeType } from './coffee.ts'

// คืนเฉพาะเมนูที่พร้อมขาย
export function listAvailable(menu: Coffee[]): Coffee[] {
  return menu.filter((c) => c.available)
}

// ค้นหาเมนูจาก id ไม่พบคืน undefined
export function findCoffee(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((c) => c.id === id)
}

// รวมราคาตามรายการ id (สั่ง id ซ้ำได้) ถ้าไม่มีเมนูหรือเมนูหมดจะ throw
export function orderTotal(menu: Coffee[], ids: number[]): number {
  let total = 0
  for (const id of ids) {
    const coffee = findCoffee(menu, id)
    if (coffee === undefined) {
      throw new Error(`ไม่มีเมนู id ${id}`)
    }
    if (!coffee.available) {
      throw new Error(`${coffee.name} หมดชั่วคราว`)
    }
    total += coffee.price
  }
  return total
}

// เพิ่มเมนู ถ้า id ซ้ำให้ throw
export function addCoffee(menu: Coffee[], coffee: Coffee): void {
  if (findCoffee(menu, coffee.id) !== undefined) {
    throw new Error(`id ${coffee.id} ซ้ำ`)
  }
  menu.push(coffee)
}

// ลบเมนู คืน true เมื่อลบสำเร็จ
export function removeCoffee(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((c) => c.id === id)
  if (index === -1) {
    return false
  }
  menu.splice(index, 1)
  return true
}

// ราคาเฉลี่ย ถ้าไม่มีเมนูคืน 0
export function averagePrice(menu: Coffee[]): number {
  if (menu.length === 0) {
    return 0
  }
  const sum = menu.reduce((acc, c) => acc + c.price, 0)
  return sum / menu.length
}

// เมนูที่ราคาอยู่ระหว่าง min ถึง max เรียงจากถูกไปแพง
export function listByPriceRange(menu: Coffee[], min: number, max: number): Coffee[] {
  return menu
    .filter((c) => c.price >= min && c.price <= max)
    .toSorted((a, b) => a.price - b.price)
}

// นับจำนวนเมนูแต่ละประเภท
export function countByType(menu: Coffee[]): Record<CoffeeType, number> {
  const result: Record<CoffeeType, number> = { hot: 0, iced: 0, frappe: 0 }
  for (const c of menu) {
    result[c.type] += 1
  }
  return result
}
