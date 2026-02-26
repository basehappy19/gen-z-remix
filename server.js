const express = require("express");
const path = require("path");
const fs = require("fs");
const compression = require("compression");

const app = express();
const PORT = process.env.PORT || 5000;

const distPath = path.join(__dirname, "dist");
const publicPath = path.join(__dirname, "public");

// ถ้ามี dist ให้เสิร์ฟ dist (production)
// ถ้ายังไม่ build (เช่น dev ใหม่ ๆ) ให้ใช้ public
const staticRoot = fs.existsSync(distPath) ? distPath : publicPath;

console.log("Serving static from:", staticRoot);

// gzip/deflate
app.use(compression());

// serve ไฟล์ static
app.use(express.static(staticRoot));

// หน้า index
app.get("/", (req, res) => {
    res.sendFile(path.join(staticRoot, "index.html"));
});

// ตัวอย่าง route สำหรับ member.html ที่อยู่ใน /public/pages/member.html
app.get("/member", (req, res) => {
    res.sendFile(path.join(staticRoot, "pages", "member.html"));
});

// app.get("*", (req, res) => {
//     res.sendFile(path.join(staticRoot, "index.html"));
// });

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
