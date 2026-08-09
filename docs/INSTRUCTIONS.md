# Instructions

Work through this in order, in VS Code, with the integrated terminal open
(`` Ctrl+` `` on Windows/Linux, `` Cmd+` `` on Mac). Make sure you're in this
project's folder in the terminal before you start.

## Part 1 — See the boring version (2 minutes)

Open `index.html` directly in your browser — double-click the file, or drag
it into a browser tab. You'll see a plain "Nova Filing Co." page with a
"Loading…" message that never finishes loading.

Open your browser's dev console (F12, or Cmd+Option+J on Mac) and look at the
messages. This project talks to you through the console the whole way
through — get in the habit of checking it.

**Why it says that:** `js/presto.js` looks at `window.location.protocol`. When
you open a file directly, the protocol is `file:` — there is no server
involved at all. A lot of things that make the modern web work (fetching
files, for instance) don't work over `file://`. That's what you're about to
fix.

## Part 2 — Set up npm (10–15 minutes)

In the terminal, in this folder:

```
npm init -y
```

This creates `package.json` — a file that describes your project and lists
what it depends on. Open it and look at it; it's short.

Now install the two tools this project needs:

```
npm install --save-dev cowsay http-server
```

- **cowsay** prints text inside ASCII art (originally a cow — hence the name).
  You'll use it to generate the content this page displays.
- **http-server** is a tiny local web server. It serves files over `http://`
  instead of `file://`, which is what makes the difference in Part 1 go away.

Open `package.json` again. You'll now see a `"devDependencies"` block listing
both packages, and a `node_modules/` folder will have appeared alongside it
(that folder is ignored by git — you never commit it).

## Part 3 — Write the npm scripts (5–10 minutes)

Open `package.json` and find the `"scripts"` block. Replace it with:

```json
"scripts": {
  "generate": "cowsay 'Presto!' > generated/hello.txt && cowsay -f dragon 'Guarding the archives.' > generated/dragon.txt && cowsay -f tux 'Served correctly, finally.' > generated/tux.txt && node scripts/build-content.js",
  "serve": "http-server -p 3000 -o",
  "dev": "npm run generate && npm run serve"
}
```

Read that `generate` line slowly. It's four commands chained with `&&`, which
means "run the next one only if this one succeeds." Three `cowsay` calls each
write one file into `generated/`, then `node scripts/build-content.js` reads
all three and combines them into one HTML snippet. This is the actual
professional skill in this project: automating a multi-step task into one
command.

## Part 4 — Run it (5 minutes)

```
npm run dev
```

This runs `generate` then `serve`. Watch the terminal output — you should see
cowsay's ASCII art scroll by, then a message that `http-server` is listening
on port 3000. Your browser should open automatically to
`http://localhost:3000`.

If it doesn't open automatically, navigate there yourself. **This is the
moment the page should visibly transform** — the boring filing-office content
disappears, the page goes dark and gold, and the cowsay art you just generated
appears with a little sparkle animation. If you see that, the project worked.

## Part 5 — Break it on purpose (5–10 minutes)

This is the part that actually teaches you what a dev server is for. Try each
of these and read what the console and the page say each time:

1. **Stop the server** (`Ctrl+C` in the terminal), then open `index.html`
   directly as a file again, like Part 1. Same message as before — you're
   back to `file://`.
2. **If you have the "Live Server" VS Code extension**, right-click
   `index.html` and choose "Open with Live Server." It'll open on a different
   port (usually 5500). Read what the page says now — it knows you're being
   served, just not correctly.
3. Run `npm run serve` again and go back to `http://localhost:3000`. You
   should be back to the full transformation.

Three different URLs, three different outcomes, from the exact same files.
That's the lesson: *how* a page is delivered changes what it can do, and a
dev server on the right port is not a formality.

## You're done

If `npm run dev` opens a fully transformed page in your browser, you're done.
Check `docs/CHECKLIST.md` to be sure you didn't skip a step.
