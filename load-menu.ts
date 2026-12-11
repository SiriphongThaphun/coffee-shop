import { readFile } from 'node:fs/promises'
import type { Coffee } from './coffee.ts'

// ใบงานข้อ 2.4: ตรวจทุก property รวมทั้งค่าของ type ต้องเป็น 'hot' | 'iced' | 'frappe' เท่านั้น
export function isCoffee(value: unknown): value is Coffee {
  return (
    typeof value === 'object' && value !== null &&
    'id' in value && typeof value.id === 'number' &&
    'name' in value && typeof value.name === 'string' &&
    'price' in value && typeof value.price === 'number' &&
    'type' in value &&
    (value.type === 'hot' || value.type === 'iced' || value.type === 'frappe') &&
    'available' in value && typeof value.available === 'boolean'
  )
}

// อ่านไฟล์ JSON แล้วเก็บเฉพาะรายการที่ผ่าน isCoffee รายการที่ไม่ผ่านพิมพ์คำเตือน
export async function loadMenu(path: string): Promise<Coffee[]> {
  const text = await readFile(path, 'utf8')
  const data: unknown = JSON.parse(text)
  if (!Array.isArray(data)) {
    throw new Error(`ไฟล์ ${path} ต้องเป็นตัวแปรชุด (array)`)
  }
  const menu: Coffee[] = []
  data.forEach((item: unknown, index: number) => {
    if (isCoffee(item)) {
      menu.push(item)
    } else {
      console.warn(`คำเตือน: ข้ามรายการที่ ${index + 1} เพราะรูปแบบไม่ถูกต้อง:`, JSON.stringify(item))
    }
  })
  return menu
}
