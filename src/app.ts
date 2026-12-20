import { initialMenu, formatCoffee } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'

// แปลง error เป็นข้อความ
function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

// พิมพ์รายการเมนูทีละบรรทัด
function printMenu(items: Coffee[]): void {
  for (const c of items) {
    console.log(formatCoffee(c))
  }
}

// พิมพ์ผลรวมออร์เดอร์ หรือข้อความเมื่อสั่งไม่สำเร็จ
function printOrder(ids: number[], calc: (ids: number[]) => number): void {
  const label = `ออร์เดอร์ [${ids.join(', ')}]`
  try {
    console.log(`${label}: ${calc(ids)} บาท`)
  } catch (error) {
    console.log(`${label}: ไม่สำเร็จ - ${errorMessage(error)}`)
  }
}

const matcha: Coffee = { id: 6, name: 'Matcha', price: 75, type: 'frappe', available: true }

// ===== ส่วนที่ 1: ฟังก์ชัน (ทำงานบนสำเนาของ initialMenu) =====
console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')
const menu = initialMenu.slice()

console.log('เมนูที่พร้อมขาย:')
printMenu(listAvailable(menu))

console.log(`ค้นหา id 2: ${findCoffee(menu, 2)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${findCoffee(menu, 9)?.name ?? 'ไม่พบ'}`)

printOrder([1, 2, 2], (ids) => orderTotal(menu, ids))
printOrder([3], (ids) => orderTotal(menu, ids))
printOrder([9], (ids) => orderTotal(menu, ids))

addCoffee(menu, matcha)
console.log('เพิ่ม Matcha: สำเร็จ')
try {
  addCoffee(menu, matcha)
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch (error) {
  console.log(`เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${errorMessage(error)}`)
}

const removed1 = removeCoffee(menu, 1)
const removed1Again = removeCoffee(menu, 1)
console.log(`ลบ id 1: ${removed1} | ลบ id 1 ซ้ำ: ${removed1Again}`)

console.log('เมนูทั้งหมดหลังเพิ่ม/ลบ:')
printMenu(menu)
console.log(`ราคาเฉลี่ย: ${averagePrice(menu).toFixed(2)} บาท`)

// ===== ส่วนที่ 2: คลาส CoffeeMenu =====
console.log('===== ส่วนที่ 2: คลาส CoffeeMenu =====')
const shop = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
printMenu(shop.listAvailable())
console.log('เมนูแบบเย็น:')
printMenu(shop.listByType('iced'))

console.log(`ค้นหา id 4: ${shop.findById(4)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${shop.findById(9)?.name ?? 'ไม่พบ'}`)

printOrder([2, 4, 4], (ids) => shop.orderTotal(ids))
printOrder([3, 9], (ids) => shop.orderTotal(ids))

shop.add(matcha)
console.log(`เพิ่ม Matcha: สำเร็จ มี ${shop.count} เมนู`)
try {
  shop.add(matcha)
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch (error) {
  console.log(`เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ - ${errorMessage(error)}`)
}

const removed3 = shop.remove(3)
const removed3Again = shop.remove(3)
console.log(`ลบ id 3: ${removed3} | ลบ id 3 ซ้ำ: ${removed3Again} | เหลือ ${shop.count} เมนู`)
console.log(`ราคาเฉลี่ย: ${shop.averagePrice().toFixed(2)} บาท`)
console.log(`initialMenu ยังมี ${initialMenu.length} เมนู (ไม่ถูกแก้ไข)`)
