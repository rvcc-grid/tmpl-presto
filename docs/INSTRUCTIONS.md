# Instructions

Work through this in order, in VS Code, with the integrated terminal open
(`` Ctrl+` `` on Windows and Linux, `` Cmd+` `` on Mac). Before you start, make
sure the terminal is sitting in this project's folder.

**⚠️ IMPORTANT NOTE:** on Windows, use **Git Bash** as your terminal, not
PowerShell and not Command Prompt. In the terminal panel, click the dropdown
arrow next to the **+**, choose **Select Default Profile**, pick **Git Bash**,
then close the terminal and open a new one.

Here's why it matters. The commands you write in Part 3 wrap words in quote
marks, and Command Prompt treats those quote marks differently than Git Bash
does. If you use the wrong terminal, everything looks like it worked, and your
cow ends up saying something a little bit wrong. That's a hard thing to notice
and an annoying thing to chase down later.

If you're on a Mac or Linux, your terminal already does the right thing. Skip
ahead.

**Estimated time: 30-40 minutes.**

## Part 1: See the boring version (2 minutes)

Open **index.html** directly in your browser. You can double-click the file or
drag it into a browser tab. You'll see a plain "Nova Filing Co." page, and it
will tell you that it needs a development server before it can show you what it
does.

That message is the page telling you what's wrong, and it's right. You haven't
broken anything. There's a more interesting version of this page, and you can't
get to it yet.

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
folder is ignored by git and you never commit it. The lab page
[npm is not Node](https://hap-build.netlify.app/npm-is-not-node/) is where that
folder gets explained properly.

If either of those commands gave you an error instead of finishing, stop here and
sort it out before you go on. Both `npm: command not found` and `cowsay: command
not found` have their own entries in **docs/TROUBLESHOOTING.md**.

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

If you forget to save, the next command you run will tell you
`Missing script: "generate"`. That's the most common thing to go wrong in this
whole project, and there's an entry for it in **docs/TROUBLESHOOTING.md**.

## Part 4: Run it (5 minutes)

```
npm run dev
```

That runs `generate` and then `serve`. Watch the terminal while it goes: cowsay's
ASCII art should scroll past, and then http-server should report that it's
listening on port 3000. Your browser should open by itself at
`http://localhost:3000`. If it doesn't, type that address in yourself.

If you get a wall of red text instead, read the last few lines of it. If you see
`EADDRINUSE` in there, it means you already have a server running on port 3000,
usually left over in another terminal tab from an earlier try. Only one program
can use a port at a time. Find that tab, press `Ctrl+C` to stop the old server,
and run `npm run dev` again.

Watch the terminal for any line that starts with `Warning:`. The build script
looks over the files it just made and tells you when one came out empty, or when
the text inside it looks off. Those are worth stopping for. Unlike a real error,
they let everything keep running, so nothing else is going to point them out to
you.

This is the moment the page should visibly change. The filing-office content
disappears, the page fills with color and oversized type, and the cowsay art you
just generated shows up. If you see that, it worked.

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

## Part 6: Commit and push (5 minutes)

Your commits are what you turn in for this project, so don't stop at getting the
page to work.

```
git add package.json package-lock.json
git commit -m "Set up npm and add the project scripts"
git push
```

Notice that you're adding two files by name, rather than adding everything at
once. **package.json** is the file you wrote. **package-lock.json** is the one
npm wrote for you, and it records the exact version of every package that got
installed. That's what lets someone else end up with the same setup you have.

Now run:

```
git status
```

You should not see **node_modules** listed, and you should not see anything from
**generated/** either. The **.gitignore** file that came with this project
already keeps them out of your commits, so you don't have to do anything about
them. That's on purpose. **node_modules** is thousands of files you didn't write,
and anyone who needs them can get them back by running `npm install`.

## You're done

If `npm run dev` opens the transformed page in your browser and your work is
pushed, you're finished. Go through **docs/CHECKLIST.md** to be sure you didn't
skip anything.

If something didn't behave the way this page said it would, look in
**docs/TROUBLESHOOTING.md** before you do anything else. It's organized by the
message you're looking at, so you can search it for whatever the terminal or the
browser just told you.

If you're still stuck after that, contact your Instructor!
