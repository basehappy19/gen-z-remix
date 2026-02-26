// build.js
const fs = require("fs/promises");
const path = require("path");
const { minify: minifyHTML } = require("html-minifier-terser");
const csso = require("csso");
const terser = require("terser");

const srcDir = path.join(__dirname, "public");
const outDir = path.join(__dirname, "dist");

async function ensureDir(dir) {
    await fs.mkdir(dir, { recursive: true });
}

async function processFile(srcPath, destPath) {
    const ext = path.extname(srcPath).toLowerCase();

    const content = await fs.readFile(srcPath, "utf8");

    if (ext === ".html") {
        const result = await minifyHTML(content, {
            collapseWhitespace: true,
            removeComments: true,
            removeRedundantAttributes: true,
            removeEmptyAttributes: true,
            useShortDoctype: true,
            minifyCSS: true,
            minifyJS: true,
        });
        await fs.writeFile(destPath, result, "utf8");
        console.log("HTML  minified:", path.relative(srcDir, srcPath));
    } else if (ext === ".css") {
        const result = csso.minify(content).css;
        await fs.writeFile(destPath, result, "utf8");
        console.log("CSS   minified:", path.relative(srcDir, srcPath));
    } else if (ext === ".js") {
        const result = await terser.minify(content);
        if (result.error) {
            console.warn(
                "JS minify error, copying original:",
                path.relative(srcDir, srcPath),
                result.error,
            );
            await fs.writeFile(destPath, content, "utf8");
        } else {
            await fs.writeFile(destPath, result.code, "utf8");
            console.log("JS    minified:", path.relative(srcDir, srcPath));
        }
    } else {
        // binary / รูป / ฟอนต์ → copy ตรง ๆ
        await fs.copyFile(srcPath, destPath);
        console.log("Asset copied :", path.relative(srcDir, srcPath));
    }
}

async function walk(src, dest) {
    await ensureDir(dest);
    const entries = await fs.readdir(src, { withFileTypes: true });

    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);

        if (entry.isDirectory()) {
            await walk(srcPath, destPath);
        } else {
            await processFile(srcPath, destPath);
        }
    }
}

(async () => {
    console.log("Building from", srcDir, "to", outDir);
    await ensureDir(outDir);
    await walk(srcDir, outDir);
    console.log("✅ Build finished.");
})();
