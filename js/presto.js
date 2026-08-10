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
    console.log(
      "If you try that and end up back here, look this message up in docs/TROUBLESHOOTING.md.",
    );
    statusEl.textContent =
      'This page needs a development server before it can show you what it does. Run "npm run serve" in the terminal.';
    return;
  }

  if (port !== "3000") {
    console.log(`A server is running, but on port ${port || "(default)"}, not 3000.`);
    console.log("This project only does its thing on port 3000, so start your own server there.");
    console.log("Try: npm run serve");
    console.log(
      "If you try that and end up back here, look this message up in docs/TROUBLESHOOTING.md.",
    );
    statusEl.textContent = `You're close. Something is serving this page on port ${port || "(default)"}, but this project is looking for port 3000. Run "npm run serve" in the terminal.`;
    return;
  }

  console.log("The server and the port are both right. Loading the content you generated...");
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
    console.log(
      "If you try that and end up back here, look this message up in docs/TROUBLESHOOTING.md.",
    );
    document.getElementById("status-message").textContent =
      'The server is right, but there\'s nothing to show yet. Run "npm run generate", then refresh this page.';
  }
}

function activate(sections) {
  const target = document.getElementById("magic-content");

  // Each section becomes real elements, and the cowsay text goes in with
  // textContent rather than innerHTML. Text that arrives from a file is data,
  // not markup, and textContent is what keeps it that way.
  sections.forEach(({ title, text }, i) => {
    const panel = document.createElement("article");
    panel.className = "art-card";
    // The CSS reads this number to delay each panel's entrance a little more
    // than the last one, so they arrive in sequence.
    panel.style.setProperty("--stagger", i);

    const heading = document.createElement("h3");
    heading.className = "art-title";
    heading.textContent = title;

    const art = document.createElement("pre");
    art.textContent = text;

    // Wide art gets a panel that spans the whole grid, so nothing has to
    // scroll sideways. The width comes from the art itself: the longest line
    // in the file, measured in characters.
    const widest = Math.max(...text.split("\n").map((line) => line.length));
    if (widest > 44) {
      panel.classList.add("art-card-wide");
    }

    panel.append(heading, art);
    target.append(panel);
  });

  document.getElementById("boring").hidden = true;
  document.getElementById("magic").hidden = false;
  document.body.classList.add("awesome");
  document.title = "Presto! 🎩";

  console.log(
    "Presto! The scripts you wrote generated that content, and your server delivered it.",
  );
  sparkle();
  confetti();
}

function sparkle() {
  const heading = document.getElementById("magic-heading");
  const marks = ["✨", "⭐", "🌟"];
  marks.forEach((mark, i) => {
    setTimeout(() => {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = " " + mark;
      heading.append(s);
      setTimeout(() => s.remove(), 1200);
    }, i * 250);
  });
}

// A one-time burst from the middle of the screen. Each piece gets its own
// direction and spin through custom properties, and the CSS animation does the
// moving. Everything is removed again when it finishes.
function confetti() {
  const marks = ["✨", "🎩", "⭐", "🐉", "🐧", "🌟", "🃏", "💫"];

  marks.forEach((mark, i) => {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = mark;
    piece.setAttribute("aria-hidden", "true");

    const angle = (i / marks.length) * Math.PI * 2;
    piece.style.setProperty("--dx", Math.round(Math.cos(angle) * 260));
    piece.style.setProperty("--dy", Math.round(Math.sin(angle) * 200));
    piece.style.setProperty("--spin", `${i % 2 ? 320 : -320}deg`);

    document.body.append(piece);
    setTimeout(() => piece.remove(), 1800);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", checkEnvironment);
} else {
  checkEnvironment();
}
