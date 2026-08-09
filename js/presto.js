// presto.js — the whole point of this project.
//
// This page looks different depending on HOW you view it. That is not a bug:
// it is the fastest way to feel why a development server exists. Read the
// console (F12 / Cmd+Opt+J) while you try each scenario in docs/INSTRUCTIONS.md.

function checkEnvironment() {
  const { protocol, port } = window.location;
  const statusEl = document.getElementById("status-message");

  console.log(`Protocol: ${protocol} | Port: ${port || "(none)"}`);

  if (protocol === "file:") {
    console.log("You opened this file directly (file://) — no server involved.");
    console.log("Try: npm run serve");
    statusEl.textContent =
      'This page needs a real dev server to show what it can do. Run "npm run serve".';
    return;
  }

  if (port !== "3000") {
    console.log(`A server is running, but on port ${port || "(default)"}, not 3000.`);
    console.log("This project only reveals itself on port 3000. Try: npm run serve");
    statusEl.textContent = `Close! You're being served on port ${port || "(default)"}, but the magic is tuned to port 3000. Try "npm run serve".`;
    return;
  }

  console.log("Correct server, correct port. Loading generated content…");
  loadMagic();
}

async function loadMagic() {
  try {
    const response = await fetch("/generated/cowsay-content.html");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    activate(html);
  } catch (err) {
    console.log("No generated content found yet.");
    console.log("Try: npm run generate  (or npm run dev to do both steps)");
    document.getElementById("status-message").textContent =
      'Server is right, but there is nothing to show yet. Run "npm run generate", then refresh.';
  }
}

function activate(html) {
  document.getElementById("boring").hidden = true;
  document.getElementById("magic-content").innerHTML = html;
  document.getElementById("magic").hidden = false;
  document.body.classList.add("awesome");
  document.title = "Presto! 🎩";

  console.log("Presto! npm scripts just generated content and a server just delivered it.");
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
