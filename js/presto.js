// presto.js is where this project earns its name.
//
// The page behaves differently depending on how you open it, and that's
// deliberate. Seeing the difference yourself is much faster than reading an
// explanation of why a development server exists. Keep the console open
// (F12, or Cmd+Opt+J on Mac) while you work through Part 5 of
// docs/INSTRUCTIONS.md, and read what it says at each step.

function checkEnvironment() {
  const { protocol, port } = window.location;
  const statusEl = document.getElementById("status-message");

  console.log(`Protocol: ${protocol} | Port: ${port || "(none)"}`);

  if (protocol === "file:") {
    console.log("You opened this file directly, over file://, so no server is involved.");
    console.log("Try: npm run serve");
    statusEl.textContent =
      'This page needs a development server before it can show you what it does. Run "npm run serve" in the terminal.';
    return;
  }

  if (port !== "3000") {
    console.log(`A server is running, but on port ${port || "(default)"}, not 3000.`);
    console.log("This project only does its thing on port 3000. Try: npm run serve");
    statusEl.textContent = `Close. You're being served on port ${port || "(default)"}, but this project is looking for port 3000. Try "npm run serve".`;
    return;
  }

  console.log("Right server, right port. Loading the content you generated...");
  loadMagic();
}

async function loadMagic() {
  try {
    const response = await fetch("/generated/cowsay-content.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const sections = await response.json();
    activate(sections);
  } catch (err) {
    console.log("The server is running, but there's no generated content to load yet.");
    console.log("Try: npm run generate  (or npm run dev to do both steps at once)");
    document.getElementById("status-message").textContent =
      'The server is right, but there\'s nothing to show yet. Run "npm run generate", then refresh this page.';
  }
}

function activate(sections) {
  const target = document.getElementById("magic-content");

  // Each section becomes real elements, and the cowsay text goes in with
  // textContent rather than innerHTML. Text that arrives from a file is data,
  // not markup, and textContent is what keeps it that way.
  sections.forEach(({ title, text }) => {
    const wrapper = document.createElement("div");

    const heading = document.createElement("h3");
    heading.textContent = title;

    const art = document.createElement("pre");
    art.textContent = text;

    wrapper.append(heading, art);
    target.append(wrapper);
  });

  document.getElementById("boring").hidden = true;
  document.getElementById("magic").hidden = false;
  document.body.classList.add("awesome");
  document.title = "Presto! 🎩";

  console.log("Presto! Your npm scripts generated that content and your server delivered it.");
  sparkle();
}

function sparkle() {
  const spot = document.getElementById("magic");
  const marks = ["✨", "⭐", "🌟"];
  marks.forEach((mark, i) => {
    setTimeout(() => {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = " " + mark;
      spot.querySelector("h2").appendChild(s);
      setTimeout(() => s.remove(), 1200);
    }, i * 250);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", checkEnvironment);
} else {
  checkEnvironment();
}
