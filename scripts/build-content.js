#!/usr/bin/env node
// build-content.js — combines the three cowsay text files into one HTML
// snippet that presto.js fetches. This is what "npm run generate" runs.

const fs = require("fs");
const path = require("path");

const generatedDir = path.join(__dirname, "..", "generated");

const files = [
  { file: "hello.txt", title: "Hello" },
  { file: "dragon.txt", title: "Dragon" },
  { file: "tux.txt", title: "Tux" },
];

function readEscaped(filePath) {
  try {
    return fs
      .readFileSync(filePath, "utf8")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  } catch {
    return null;
  }
}

const sections = files.map(({ file, title }) => {
  const content = readEscaped(path.join(generatedDir, file));
  return content
    ? `<div><h3>${title}</h3><pre>${content}</pre></div>`
    : `<p>Missing ${file} — did "npm run generate" run cowsay first?</p>`;
});

const html = `<div class="cowsay-content">${sections.join("\n")}</div>`;

fs.writeFileSync(path.join(generatedDir, "cowsay-content.html"), html);
console.log("Built generated/cowsay-content.html from the cowsay text files.");
