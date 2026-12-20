import { describe, it, expect } from 'vitest'
import { app, type Coffee } from '../app.ts'

// app.request() ส่ง Request เข้า app โดยตรง ไม่ต้องเปิด server จริง
function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('GET /api/coffees', () => {
  it('แสดงเมนูทั้งหมด', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })
  it('แสดงเมนู id เดี่ยว', async () => {
    const res = await app.request('/api/coffees/1')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(false)
  })
})

describe('POST then GET /api/coffees', () => {
  it('POST เมนูใหม่ then GET', async () => {
    const res = await sendJson(
        'POST',
        '/api/coffees',
        { "name": "Espresso", "price": 50, "type": "hot", "available": true }
    )
    const created = (await res.json()) as Coffee
    expect(res.status).toBe(201)
    expect(Array.isArray(created)).toBe(false)
    
    
    const resCreated = await app.request(`/api/coffees/${created.id}`)
    expect(resCreated.status).toBe(200)
    expect(Array.isArray(await resCreated.json())).toBe(false)

  })
})

describe('GET /api/coffees (เพิ่มเติม)', () => {
  it('(ก) ได้ 200 และเป็น array', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })

  it('id ที่ไม่มีได้ 404 พร้อม error', async () => {
    const res = await app.request('/api/coffees/999')
    expect(res.status).toBe(404)
    expect(await res.json()).toHaveProperty('error')
  })
})

describe('POST /api/coffees', () => {
  it('(ข) ข้อมูลครบได้ 201 แล้วนำ id ไป GET ได้ 200', async () => {
    const created = await sendJson('POST', '/api/coffees', { name: 'Matcha', price: 75, type: 'frappe' })
    expect(created.status).toBe(201)
    const coffee = (await created.json()) as Coffee
    // ไม่ได้ส่ง description/available ต้องได้ค่าเริ่มต้น '' และ true
    expect(coffee).toMatchObject({ name: 'Matcha', type: 'frappe', description: '', available: true })

    const found = await app.request(`/api/coffees/${coffee.id}`)
    expect(found.status).toBe(200)
    expect(await found.json()).toEqual(coffee)
  })

  it('(ค) ข้อมูลไม่ครบได้ 400', async () => {
    const res = await sendJson('POST', '/api/coffees', { name: 'Matcha' })
    expect(res.status).toBe(400)
    expect(await res.json()).toHaveProperty('error')
  })

  it('price ที่เป็น string ได้ 400', async () => {
    const res = await sendJson('POST', '/api/coffees', { name: 'Matcha', price: '75', type: 'hot' })
    expect(res.status).toBe(400)
  })
})

describe('PATCH และ DELETE /api/coffees/:id', () => {
  it('PATCH แก้เฉพาะฟิลด์ที่ส่งมา และเปลี่ยน available เป็น false ได้', async () => {
    const res = await sendJson('PATCH', '/api/coffees/1', { available: false })
    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ id: 1, name: 'Espresso', available: false })
  })

  it('PATCH id ที่ไม่มีได้ 404', async () => {
    const res = await sendJson('PATCH', '/api/coffees/999', { price: 10 })
    expect(res.status).toBe(404)
  })

  it('DELETE ได้ 204 ไม่มี body แล้ว GET ซ้ำได้ 404', async () => {
    const res = await app.request('/api/coffees/2', { method: 'DELETE' })
    expect(res.status).toBe(204)
    expect(await res.text()).toBe('')
    expect((await app.request('/api/coffees/2')).status).toBe(404)
  })

  it('DELETE id ที่ไม่มีได้ 404', async () => {
    const res = await app.request('/api/coffees/999', { method: 'DELETE' })
    expect(res.status).toBe(404)
  })
})
