import type { Coffee, CoffeeType } from './coffee.ts'

export class CoffeeMenu {
  #items: Coffee[]

  // ไม่ใช้ parameter properties: ประกาศ field ไว้ด้านบน แล้วกำหนดค่าใน constructor
  // เก็บเป็นสำเนาด้วย slice() เพื่อไม่ให้การ add/remove ไปแก้ตัวแปรชุดที่ส่งเข้ามา
  constructor(items: Coffee[]) {
    this.#items = items.slice()
  }

  get count(): number {
    return this.#items.length
  }

  listAvailable(): Coffee[] {
    return this.#items.filter((c) => c.available)
  }

  listByType(type: CoffeeType): Coffee[] {
    return this.#items.filter((c) => c.type === type)
  }

  findById(id: number): Coffee | undefined {
    return this.#items.find((c) => c.id === id)
  }

  add(coffee: Coffee): void {
    if (this.findById(coffee.id) !== undefined) {
      throw new Error(`id ${coffee.id} มีอยู่แล้วในเมนู`)
    }
    this.#items.push(coffee)
  }

  remove(id: number): boolean {
    const index = this.#items.findIndex((c) => c.id === id)
    if (index === -1) {
      return false
    }
    this.#items.splice(index, 1)
    return true
  }

  orderTotal(ids: number[]): number {
    let total = 0
    for (const id of ids) {
      const coffee = this.findById(id)
      if (coffee === undefined) {
        throw new Error(`ไม่พบเมนู id ${id}`)
      }
      if (!coffee.available) {
        throw new Error(`เมนู ${coffee.name} (id ${id}) ไม่พร้อมขาย`)
      }
      total += coffee.price
    }
    return total
  }

  averagePrice(): number {
    if (this.#items.length === 0) {
      return 0
    }
    const sum = this.#items.reduce((acc, c) => acc + c.price, 0)
    return sum / this.#items.length
  }
}
