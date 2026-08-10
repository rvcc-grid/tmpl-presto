# Troubleshooting

Something not working? Find it below. The headings are the messages you'll
actually see on screen, so you can search this page for whatever the terminal or
the browser just told you.

Two things will make this a lot easier. Keep the browser console open while you
work, since this project explains itself there the whole way through. Press F12,
or Cmd+Option+J on a Mac.

And when a command fails, read the last few lines of what it printed instead of
the whole wall of text. Error output tends to be long, and the part that tells
you what actually happened is usually near the bottom.

## `npm: command not found` or `'npm' is not recognized`

Node.js isn't installed, or VS Code was already open when you installed it and
hasn't noticed yet.

Quit VS Code completely and reopen it, then run `node --version` and
`npm --version`. Both should print a version number. If either one still fails,
you need to install Node.js before you can do anything else in this project.

## `cowsay: command not found`

Either `npm install` hasn't run yet, or your terminal isn't sitting in the
project folder.

Check where you are first:

```
pwd
ls
```

You should see **index.html**, **css**, **js**, and **scripts** listed. If you
don't, `cd` into the project folder and try again. If you are in the right place,
run the install command from Part 2 again and watch it finish without errors.

`command not found` has a general form worth knowing, since it comes up with
tools other than cowsay. The lab's command set page covers it, along with the
navigation commands above: https://hap-build.netlify.app/reference/commands/

## `Missing script: "generate"`

Your **package.json** doesn't have the scripts in it. Almost always this means
the file wasn't saved.

Open **package.json**, look for the dot next to the filename in its VS Code tab,
and save it with Cmd+S or Ctrl+S. Check that the `"scripts"` block is really
there and really has `generate`, `serve`, and `dev` in it. Then run the command
again.

## Your cow is saying something that looks wrong

The page changed, the art showed up, and everything looks like it worked. The
only thing off is the text inside the speech bubble, which has stray quote marks
around it or looks garbled in some other way.

Your terminal is the thing to fix here, and the project files are fine. On
Windows, you want **Git Bash** rather than PowerShell or Command Prompt. The
setup note at the top of **docs/INSTRUCTIONS.md** walks through how to switch.

Once you've switched, open a new terminal and run `npm run generate` again, so
the text files get rebuilt with the right contents.

## `EADDRINUSE`

Something is already using port 3000, and only one program can have a port at a
time. Usually it's a server you started earlier and left running in another
terminal tab.

Look through your open terminal tabs for one that says it's serving on port 3000,
click into it, and press `Ctrl+C`. Then run `npm run dev` again.

If you want the longer version of what a port is and why only one program gets
one, the lab's command set page lists this error alongside the others worth
recognising: https://hap-build.netlify.app/reference/commands/

## The page says it needs a development server, but you started one

You're looking at the wrong browser tab. Starting a server doesn't change the tab
you already had open.

Check the address bar. If it starts with `file:///`, that's the old tab from
Part 1. Go to `http://localhost:3000` instead.

## The page says you're on the wrong port

Something other than your own `npm run serve` is serving the page, and Live
Server is the usual culprit. It typically uses port 5500.

Stop Live Server, then run `npm run serve` and open `http://localhost:3000`. This
is the same behavior you looked at on purpose in Part 5, so the message is the
project working correctly.

## The page says there's nothing to show yet

The server is right, but the content hasn't been generated, or generating it
stopped partway through.

Look inside the **generated/** folder. You want four files: **hello.txt**,
**dragon.txt**, **tux.txt**, and **cowsay-content.json**. If any are missing, run
`npm run generate` and read the terminal output from the top, since the first
error is what stopped the rest of the chain.

## The page looks exactly the same after you changed something

Your browser saved a copy of the old files and is showing you that instead of the
new ones.

Do a hard refresh, which is Cmd+Shift+R on a Mac and Ctrl+Shift+R on Windows. A
regular refresh isn't always enough to clear it out.

## Still stuck?

Contact your Instructor! Bring the message you're seeing, word for word, and tell
me what you already tried. Those two things together are usually enough to sort
it out quickly.

One warning about looking it up yourself. Search engines and chatbots will answer
very confidently about npm in general, but they don't know how this project is
put together. Students who follow that advice often end up changing files that
were fine to begin with, which turns a small problem into a bigger one.
