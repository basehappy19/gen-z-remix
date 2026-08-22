// server.js
const express = require("express");
const path = require("path");
const fs = require("fs");
const compression = require("compression");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

const distPath = path.join(__dirname, "dist");
const publicPath = path.join(__dirname, "public");

// ถ้า build แล้วให้ใช้ dist/, ถ้ายังไม่ build ให้ใช้ public/
const staticRoot = fs.existsSync(distPath) ? distPath : publicPath;

console.log("Serving static from:", staticRoot);

// gzip
app.use(compression());

// serve static files
app.use(express.static(staticRoot));

const pagesRoot = path.join(staticRoot, "pages");

// ⬅️ หน้า index จริง ๆ อยู่ใน /pages/index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(pagesRoot, "index.html"));
});

// ⬅️ หน้าอื่น เช่น member.html
app.get("/member", (req, res) => {
    res.sendFile(path.join(pagesRoot, "member.html"));
});

// หากต้องการ fallback หน้าอื่นใน /pages แบบ auto
// (เลือกใช้หรือไม่ก็ได้)
// app.get("/:page", (req, res) => {
//     const file = path.join(pagesRoot, `${req.params.page}.html`);
//     if (fs.existsSync(file)) {
//         res.sendFile(file);
//     } else {
//         res.status(404).send("Page not found");
//     }
// });

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});