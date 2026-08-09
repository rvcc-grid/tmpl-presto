#!/usr/bin/env node
// build-content.js takes the three cowsay text files and combines them into a
// single HTML snippet, which presto.js then fetches and puts on the page. This
// is the last step in the chain that "npm run generate" runs.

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
    : `<p>Couldn't find ${file}. Did "npm run generate" get as far as running cowsay?</p>`;
});

const html = `<div class="cowsay-content">${sections.join("\n")}</div>`;

fs.writeFileSync(path.join(generatedDir, "cowsay-content.html"), html);
console.log("Built generated/cowsay-content.html from the cowsay text files.");
