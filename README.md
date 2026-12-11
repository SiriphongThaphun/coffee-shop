# Coffee Shop ☕

ระบบร้านกาแฟ — แบบปฏิบัติการรายวิชา **273372 การโปรแกรมเว็บฝั่งเซิร์ฟเวอร์ (Server Side Programming)** ภาคเรียนที่ 2/2569

ตอนนี้เป็นโค้ดจากแบบปฏิบัติการท้ายบทที่ 2 (พื้นฐาน TypeScript) ได้แก่ ชนิดข้อมูลเมนูกาแฟ ฟังก์ชันจัดการเมนู คลาส `CoffeeMenu` และการอ่านเมนูจากไฟล์ JSON

## โครงสร้างโปรเจกต์

```
coffee-shop/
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

## ผู้จัดทำ

- รหัสนักศึกษา 67315909 (GitHub: SiriphongThaphun)
