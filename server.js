const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const publicPath = path.join(__dirname, "public");
const pagesPath = path.join(publicPath, "pages");

app.use(express.static(publicPath));

app.get("/", (req, res) => {
    res.sendFile(path.join(pagesPath, "index.html"));
});

app.get("/member", (req, res) => {
    res.sendFile(path.join(pagesPath, "member.html"));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});