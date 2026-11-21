// Builds index.html from page.src.html + engine.js + boards.js.  Usage: node build.js [shareUrl]
const fs = require("fs"), path = require("path");
const here = p => path.join(__dirname, p);
const strip = src => src.split("\n").filter(l => !l.startsWith("if (typeof module")).join("\n");
const url = process.argv[2] || "https://claude.ai/artifact/PENDING";
let html = fs.readFileSync(here("page.src.html"), "utf8")
  .replace("/*ENGINE*/", strip(fs.readFileSync(here("engine.js"), "utf8")))
  .replace("/*BOARDS*/", strip(fs.readFileSync(here("boards.js"), "utf8")))
  .replace("/*SHARE_URL*/", url);
fs.writeFileSync(here("index.html"), html);
console.log("wrote index.html", html.length, "bytes");
