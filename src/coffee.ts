// ชนิดข้อมูลของเมนูกาแฟ
export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  available: boolean
}

// เมนูเริ่มต้น 5 เมนู (Mocha หมดชั่วคราว)
export const initialMenu: Coffee[] = [
  { id: 1, name: 'Espresso', price: 50, type: 'hot', available: true },
  { id: 2, name: 'Latte', price: 65, type: 'iced', available: true },
  { id: 3, name: 'Mocha', price: 70, type: 'frappe', available: false },
  { id: 4, name: 'Americano', price: 55, type: 'iced', available: true },
  { id: 5, name: 'Cappuccino', price: 60, type: 'hot', available: true },
]

// แสดงเมนู 1 รายการให้อ่านง่าย เช่น "  1. Espresso    hot    50 บาท"
export function formatCoffee(c: Coffee): string {
  const soldOut = c.available ? '' : ' (หมด)'
  return `  ${c.id}. ${c.name.padEnd(12)}${c.type.padEnd(7)}${c.price} บาท${soldOut}`
}
