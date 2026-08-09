#!/usr/bin/env node
// build-content.js takes the three cowsay text files and collects them into a
// single JSON file, which presto.js then fetches and puts on the page. This is
// the last step in the chain that "npm run generate" runs.
//
// It writes JSON rather than HTML on purpose. The page builds its own elements
// from this data, so nothing here is ever treated as markup. That's the habit
// you want: data goes in, the page decides how to display it.

const fs = require("fs");
const path = require("path");

const generatedDir = path.join(__dirname, "..", "generated");

const files = [
  { file: "hello.txt", title: "Hello" },
  { file: "dragon.txt", title: "Dragon" },
  { file: "tux.txt", title: "Tux" },
];

function read(filePath) {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch {
    return null;
  }
}

const sections = files.map(({ file, title }) => {
  const text = read(path.join(generatedDir, file));
  return text === null
    ? { title, text: `Couldn't find ${file}. Did "npm run generate" get as far as running cowsay?` }
    : { title, text };
});

fs.writeFileSync(path.join(generatedDir, "cowsay-content.json"), JSON.stringify(sections, null, 2));

console.log("Built generated/cowsay-content.json from the cowsay text files.");
