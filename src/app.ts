import { fileURLToPath } from 'node:url'
import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
  listByPriceRange,
  countByType,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'
import { loadMenu } from './load-menu.ts'

// พิมพ์เมนูหนึ่งรายการให้อ่านง่าย
function show(c: Coffee): string {
  return `#${c.id} ${c.name} (${c.type}) ${c.price} บาท${c.available ? '' : ' [หมด]'}`
}

console.log(`จำนวนเมนูใน initialMenu ตอนเริ่ม: ${initialMenu.length}`)

// ===== ส่วนที่ 1: ฟังก์ชัน (ทำงานกับสำเนาของ initialMenu) =====
console.log('\n===== ส่วนที่ 1: ฟังก์ชัน =====')
const menu = initialMenu.slice()

console.log('เมนูที่พร้อมขาย:')
for (const c of listAvailable(menu)) {
  console.log('  ' + show(c))
}

const found = findCoffee(menu, 3)
console.log('ค้นหา id 3:', found ? show(found) : 'ไม่พบ')
const notFound = findCoffee(menu, 99)
console.log('ค้นหา id 99:', notFound ? show(notFound) : 'ไม่พบ')

try {
  console.log('ออร์เดอร์ [1, 2, 2]: รวม', orderTotal(menu, [1, 2, 2]), 'บาท')
} catch (error) {
  if (error instanceof Error) console.log('สั่งไม่ได้:', error.message)
}
try {
  console.log('ออร์เดอร์ [1, 5]: รวม', orderTotal(menu, [1, 5]), 'บาท')
} catch (error) {
  if (error instanceof Error) console.log('ออร์เดอร์ [1, 5] สั่งไม่ได้:', error.message)
}
try {
  console.log('ออร์เดอร์ [2, 99]: รวม', orderTotal(menu, [2, 99]), 'บาท')
} catch (error) {
  if (error instanceof Error) console.log('ออร์เดอร์ [2, 99] สั่งไม่ได้:', error.message)
}

addCoffee(menu, { id: 7, name: 'Cocoa', price: 45, type: 'hot', available: true })
console.log(`เพิ่ม id 7 แล้ว มี ${menu.length} เมนู`)
try {
  addCoffee(menu, { id: 1, name: 'Americano ซ้ำ', price: 50, type: 'hot', available: true })
} catch (error) {
  if (error instanceof Error) console.log('เพิ่มไม่ได้:', error.message)
}
console.log('ลบ id 2:', removeCoffee(menu, 2), `(เหลือ ${menu.length} เมนู)`)
console.log('ลบ id 99:', removeCoffee(menu, 99))
console.log('ราคาเฉลี่ย:', averagePrice(menu).toFixed(2), 'บาท')
console.log('ราคาเฉลี่ยของตัวแปรชุดว่าง:', averagePrice([]).toFixed(2))

// ===== ส่วนที่ 2: คลาส CoffeeMenu =====
console.log('\n===== ส่วนที่ 2: คลาส CoffeeMenu =====')
const shop = new CoffeeMenu(initialMenu)
console.log('จำนวนเมนู (count):', shop.count)

console.log('เมนูที่พร้อมขาย:')
for (const c of shop.listAvailable()) {
  console.log('  ' + show(c))
}
console.log('เมนูประเภท iced:', shop.listByType('iced').map((c) => c.name).join(', '))

const f1 = shop.findById(6)
console.log('ค้นหา id 6:', f1 ? show(f1) : 'ไม่พบ')
const f2 = shop.findById(42)
console.log('ค้นหา id 42:', f2 ? show(f2) : 'ไม่พบ')

try {
  console.log('ออร์เดอร์ [3, 4, 4]: รวม', shop.orderTotal([3, 4, 4]), 'บาท')
} catch (error) {
  if (error instanceof Error) console.log('สั่งไม่ได้:', error.message)
}
try {
  console.log('ออร์เดอร์ [5]: รวม', shop.orderTotal([5]), 'บาท')
} catch (error) {
  if (error instanceof Error) console.log('ออร์เดอร์ [5] สั่งไม่ได้:', error.message)
}
try {
  console.log('ออร์เดอร์ [42]: รวม', shop.orderTotal([42]), 'บาท')
} catch (error) {
  if (error instanceof Error) console.log('ออร์เดอร์ [42] สั่งไม่ได้:', error.message)
}

shop.add({ id: 8, name: 'Iced Thai Tea', price: 55, type: 'iced', available: true })
console.log('เพิ่ม id 8 แล้ว count =', shop.count)
try {
  shop.add({ id: 3, name: 'Iced Mocha ซ้ำ', price: 65, type: 'iced', available: true })
} catch (error) {
  if (error instanceof Error) console.log('เพิ่มไม่ได้:', error.message)
}
console.log('ลบ id 1:', shop.remove(1), '→ count =', shop.count)
console.log('ลบ id 42:', shop.remove(42))
console.log('ราคาเฉลี่ย:', shop.averagePrice().toFixed(2), 'บาท')

// ===== ส่วนที่ 3: ใบงานข้อ 2.5 (อ่านเมนูจากไฟล์ JSON) =====
console.log('\n===== ส่วนที่ 3: loadMenu / listByPriceRange / countByType =====')
try {
  const menuPath = fileURLToPath(new URL('../data/menu.json', import.meta.url))
  const loaded = await loadMenu(menuPath)
  console.log(`โหลดได้ ${loaded.length} เมนูที่ผ่านการตรวจ`)
  for (const c of loaded) {
    console.log('  ' + show(c))
  }

  console.log('เมนูราคา 50–70 บาท (ถูกไปแพง):')
  for (const c of listByPriceRange(loaded, 50, 70)) {
    console.log('  ' + show(c))
  }
  console.log('ลำดับ id เดิมของ loaded (ต้องไม่เปลี่ยน):', loaded.map((c) => c.id).join(', '))
  console.log('นับตามประเภท:', countByType(loaded))
} catch (error) {
  if (error instanceof Error) console.log('โหลดเมนูไม่สำเร็จ:', error.message)
}

// ท้ายโปรแกรม: ยืนยันว่า initialMenu ไม่ถูกแก้ไข
console.log(`\nจำนวนเมนูใน initialMenu ตอนจบ: ${initialMenu.length}`)
