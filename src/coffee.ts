// ชนิดข้อมูลของเมนูกาแฟ (ห้ามเปลี่ยนชื่อ property)
export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  available: boolean
}

// เมนูเริ่มต้น: 6 เมนู ครบทั้ง hot, iced, frappe และมีเมนูที่ไม่พร้อมขาย 1 รายการ (id 5)
export const initialMenu: Coffee[] = [
  { id: 1, name: 'Americano', price: 50, type: 'hot', available: true },
  { id: 2, name: 'Latte', price: 55, type: 'hot', available: true },
  { id: 3, name: 'Iced Mocha', price: 65, type: 'iced', available: true },
  { id: 4, name: 'Iced Espresso', price: 60, type: 'iced', available: true },
  { id: 5, name: 'Caramel Frappe', price: 75, type: 'frappe', available: false },
  { id: 6, name: 'Matcha Frappe', price: 80, type: 'frappe', available: true },
]
