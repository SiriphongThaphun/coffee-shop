# Coffee Shop ☕

ระบบร้านกาแฟ — แบบปฏิบัติการรายวิชา **273372 การโปรแกรมเว็บฝั่งเซิร์ฟเวอร์ (Server Side Programming)** ภาคเรียนที่ 2/2569

ประกอบด้วยโค้ดจากแบบปฏิบัติการท้ายบทที่ 2 (พื้นฐาน TypeScript) ใน `src/` และ Coffee Shop API ด้วย Hono จากแบบปฏิบัติการท้ายบทที่ 4 ใน `server/`

## โครงสร้างโปรเจกต์

```
coffee-shop/
├── docs/
│   └── coffees.http       # คำขอสำหรับทดสอบ API ด้วย REST Client
├── server/                # Coffee Shop API (บทที่ 4)
│   ├── src/
│   │   ├── app.ts         # Route ทั้งหมดใต้ /api/coffees
│   │   ├── index.ts       # เปิด server ที่พอร์ต 8081
│   │   └── test/coffees.test.ts
│   ├── package.json
│   └── tsconfig.json
├── screenshots/
├── data/
│   └── menu.json          # ข้อมูลเมนูตัวอย่าง
├── src/
│   ├── app.ts             # ไฟล์หลัก รันตัวอย่างทั้งหมด
│   ├── coffee.ts          # type Coffee และเมนูเริ่มต้น
│   ├── menu-functions.ts  # ฟังก์ชันจัดการเมนู
│   ├── coffee-menu.ts     # คลาส CoffeeMenu
│   ├── load-menu.ts       # อ่านและตรวจเมนูจากไฟล์ JSON
│   └── user.ts
├── package.json
└── tsconfig.json
```

## ความต้องการของระบบ

- Node.js 24 LTS (24.15 ขึ้นไป)

## วิธีติดตั้งและรัน

```bash
npm install
npm start          # รัน src/app.ts
npm run typecheck  # ตรวจชนิดข้อมูลด้วย tsc
```

## รัน server (บทที่ 4)

```bash
cd server
npm install
npm run dev        # http://localhost:8081
```

| Method | Path | สำเร็จ | ผิดพลาด |
| --- | --- | --- | --- |
| GET | /api/coffees | 200 | – |
| GET | /api/coffees/:id | 200 | 404 |
| POST | /api/coffees | 201 | 400 |
| PATCH | /api/coffees/:id | 200 | 404 |
| DELETE | /api/coffees/:id | 204 | 404 |

## ทดสอบ server

- ด้วยมือ: รัน server แล้วเปิด `docs/coffees.http` ใน VS Code (ส่วนขยาย REST Client) กด Send Request ทีละรายการจากบนลงล่าง
- อัตโนมัติ:

```bash
cd server
npm run typecheck
npm test
```

## ผู้จัดทำ

- รหัสนักศึกษา 67315909 (GitHub: SiriphongThaphun)
