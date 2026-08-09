# Instructions

Work through this in order, in VS Code, with the integrated terminal open
(`` Ctrl+` `` on Windows and Linux, `` Cmd+` `` on Mac). Before you start, make
sure the terminal is sitting in this project's folder.

**Estimated time: 30-40 minutes.**

## Part 1: See the boring version (2 minutes)

Open **index.html** directly in your browser. You can double-click the file or
drag it into a browser tab. You'll see a plain "Nova Filing Co." page, and a
"Loading..." message that sits there and never resolves.

Now open your browser's dev console (F12, or Cmd+Option+J on Mac) and read the
messages there. This project talks to you through the console the whole way
through, so get in the habit of checking it.

Here's why the page says that. The file **js/presto.js** looks at
`window.location.protocol`. When you open a file by double-clicking it, that
protocol is `file:`, which means no server is involved at all. A lot of what the
modern web does won't work that way. Fetching another file is one example, and
it's the exact thing this page is trying to do. That's the problem you're about
to fix.

## Part 2: Set up npm (10-15 minutes)

In the terminal, in this folder:

```
npm init -y
```

This creates **package.json**, a short file that describes your project and
lists what it depends on. Open it and read it before you go on.

Now install the two tools this project needs:

```
npm install --save-dev cowsay http-server
```

**cowsay** prints text inside ASCII art, originally a cow, which is where the
name comes from. You'll use it to generate the content this page displays.
**http-server** is a small local web server, and it serves your files over
`http://` instead of `file://`. That difference is exactly what makes the
message from Part 1 go away.

Open **package.json** again. You'll now see a `"devDependencies"` block listing
both packages, and a **node_modules** folder will have appeared next to it. That
folder is ignored by git and you never commit it.

## Part 3: Write the npm scripts (5-10 minutes)

Open **package.json**, find the `"scripts"` block, and replace it with this:

```json
"scripts": {
  "generate": "cowsay 'Presto!' > generated/hello.txt && cowsay -f dragon 'Guarding the archives.' > generated/dragon.txt && cowsay -f tux 'Served correctly, finally.' > generated/tux.txt && node scripts/build-content.js",
  "serve": "http-server -p 3000 -o",
  "dev": "npm run generate && npm run serve"
}
```

Read that `generate` line slowly before you run it. It's four commands chained
together with `&&`, which means "run the next one only if this one succeeded."
The three `cowsay` calls each write one file into **generated/**, and then
`node scripts/build-content.js` reads all three of those files and collects them
into a single JSON file that the page loads. Turning a multi-step job into one
command is the real skill in this project, and it's the same thing you'll be
doing later on much bigger projects.

**⚠️ IMPORTANT NOTE:** the quotes and the `>` characters matter. If you retype
this instead of copying it, check it character by character. Be sure to save
**package.json** before you move on, or the next step runs the old version.

## Part 4: Run it (5 minutes)

```
npm run dev
```

That runs `generate` and then `serve`. Watch the terminal while it goes: cowsay's
ASCII art should scroll past, and then http-server should report that it's
listening on port 3000. Your browser should open by itself at
`http://localhost:3000`. If it doesn't, type that address in yourself.

This is the moment the page should visibly change. The filing-office content
disappears, the page goes dark and gold, and the cowsay art you just generated
shows up. If you see that, it worked.

## Part 5: Break it on purpose (5-10 minutes)

This is the part that shows you what a development server is actually for. Try
each of these and read what the console and the page tell you each time.

1. Stop the server with `Ctrl+C` in the terminal, then open **index.html**
   directly as a file again, the way you did in Part 1. You'll get the same
   message as before, because you're back on `file://`.
2. If you have the **Live Server** extension in VS Code, right-click
   **index.html** and choose "Open with Live Server." It'll open on a different
   port, usually 5500. Read what the page says now. It can tell that it's being
   served, just not on the port this project is looking for.
3. Run `npm run serve` again and go back to `http://localhost:3000`. You should
   be back to the full transformation.

You changed nothing in the files, and got a different result at each address.
That's the point worth taking away: how a page is delivered changes what the page
can do, and the port number is part of how it's delivered.

## You're done

If `npm run dev` opens the transformed page in your browser, you're finished.
Go through **docs/CHECKLIST.md** to be sure you didn't skip anything.

If you're still stuck after working through Part 5, contact your Instructor!
