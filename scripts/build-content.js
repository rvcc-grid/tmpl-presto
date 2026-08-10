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

// Some ways this goes wrong don't look like failures. The page still builds and
// the art still appears, so nothing tells you to go looking. These two checks
// say it out loud instead.
function warnAboutContent(file, text) {
  if (text.trim() === "") {
    console.log(`Warning: ${file} came out empty. See docs/TROUBLESHOOTING.md.`);
    return;
  }

  // Only the speech bubble is worth checking. The animals themselves are drawn
  // with apostrophes and slashes, so searching the whole file finds quote marks
  // that are supposed to be there. The bubble is everything above the row of
  // dashes that closes it.
  const lines = text.split("\n");
  const bubbleEnd = lines.findIndex((line, i) => i > 0 && /^\s*-+\s*$/.test(line));
  const bubble = lines.slice(0, bubbleEnd === -1 ? lines.length : bubbleEnd).join("\n");

  // None of the three messages contain a quote mark. If one shows up anyway,
  // the terminal passed the quotes through as part of the text instead of
  // using them to mark where the text starts and stops.
  if (bubble.includes("'") || bubble.includes('"')) {
    console.log(`Warning: the text in ${file} has stray quote marks in it.`);
    console.log("On Windows this means you're not using Git Bash. See docs/TROUBLESHOOTING.md.");
  }
}

const sections = files.map(({ file, title }) => {
  const text = read(path.join(generatedDir, file));

  if (text === null) {
    console.log(`Warning: couldn't find ${file}. See docs/TROUBLESHOOTING.md.`);
    return {
      title,
      text: `Couldn't find ${file}. Did "npm run generate" get as far as running cowsay?`,
    };
  }

  warnAboutContent(file, text);
  return { title, text };
});

fs.writeFileSync(path.join(generatedDir, "cowsay-content.json"), JSON.stringify(sections, null, 2));

console.log("Built generated/cowsay-content.json from the cowsay text files.");
