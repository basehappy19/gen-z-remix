// build.js
const fs = require("fs");
const path = require("path");
const minify = require("minify");

const srcDir = path.join(__dirname, "public");
const outDir = path.join(__dirname, "dist");

async function removeDist() {
    await fs.promises.rm(outDir, { recursive: true, force: true });
}

async function walk(dir) {
    const entries = await fs.promises.readdir(dir, { withFileTypes: true });
    const files = [];

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            files.push(...(await walk(fullPath)));
        } else if (entry.isFile()) {
            files.push(fullPath);
        }
    }

    return files;
}

async function build() {
    console.log("🧹 Cleaning dist...");
    await removeDist();

    console.log("📁 Scanning public/ ...");
    const files = await walk(srcDir);

    // นามสกุลที่เราจะ minify
    const textExt = new Set([".html", ".css", ".js", ".json", ".svg"]);

    for (const file of files) {
        const rel = path.relative(srcDir, file);
        const dest = path.join(outDir, rel);
        const ext = path.extname(file).toLowerCase();

        await fs.promises.mkdir(path.dirname(dest), { recursive: true });

        if (textExt.has(ext)) {
            // ใช้ minify กับไฟล์ที่รองรับ
            try {
                const output = await minify(file);
                await fs.promises.writeFile(dest, output, "utf8");
                console.log("✨ minified:", rel);
            } catch (err) {
                console.error("❌ Failed to minify:", rel, err.message);
                // ถ้าพังก็ fallback เป็น copy ตรง ๆ จะได้ไม่ล่มทั้ง build
                const buf = await fs.promises.readFile(file);
                await fs.promises.writeFile(dest, buf);
                console.log("➡️  copied (fallback):", rel);
            }
        } else {
            // รูป / ฟอนต์ / อื่น ๆ → copy ตรง ๆ
            await fs.promises.copyFile(file, dest);
            console.log("📎 copied:", rel);
        }
    }

    console.log("✅ Build complete! Output in dist/");
}

build().catch((err) => {
    console.error("Build failed:", err);
    process.exit(1);
});
