// server.js
const express = require("express");
const path = require("path");
const compression = require("compression");

const app = express();
const PORT = process.env.PORT || 3000;

// เปิด gzip/deflate เพื่อลด data ที่ส่งไป browser
app.use(compression());

// เลือกโฟลเดอร์ static ตามโหมด
const staticRoot =
    process.env.NODE_ENV === "production"
        ? path.join(__dirname, "dist")
        : path.join(__dirname, "public");

console.log("Serving static from:", staticRoot);

// เสิร์ฟไฟล์ static (html, css, js, รูป ฯลฯ)
app.use(express.static(staticRoot));

// route พื้นฐาน เช่น /, /member, /pages/xxx
// ถ้าเป็น multi-page ธรรมดา ใช้แบบนี้:
app.get("/", (req, res) => {
    res.sendFile(path.join(staticRoot, "index.html"));
});

// ตัวอย่างหน้าอื่น (เช่น member.html อยู่ใน /public/pages/)
app.get("/member", (req, res) => {
    res.sendFile(path.join(staticRoot, "pages", "member.html"));
});

// ถ้าอยาก fallback ให้ index.html สำหรับทุก route (กรณี SPA)
// ให้เอาอันนี้ไว้ท้ายสุด (ถ้าใช้ ให้ระวังซ้อนกับ route ข้างบน)
// app.get("*", (req, res) => {
//     res.sendFile(path.join(staticRoot, "index.html"));
// });

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});