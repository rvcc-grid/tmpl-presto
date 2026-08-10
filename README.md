# Presto

A boring filing-office webpage that turns into something else once you serve it
correctly. That's the whole project. You'll set up npm, write three chained
scripts, and watch the page change in real time.

## What you're learning

- Starting a project with `npm init`
- Installing packages as dev dependencies
- Writing npm scripts, including scripts that run other scripts
- Why a development server matters, which you work out for yourself in Part 5 by
  breaking the page three different ways

## The reading behind this

HAP's Learning Lab **How Sites Get Built** covers what Node is, what npm is as a
separate thing from Node, what `node_modules` holds, and why a page served over
`http://` can do things the same page opened as a file can't.

https://hap-build.netlify.app/

These instructions assume you've read it. They explain what each command does at
the moment you run it, but they don't start from the beginning.

## Start here

Open **docs/INSTRUCTIONS.md** and work through it from the top. Budget about
30-40 minutes. When you think you're finished, **docs/CHECKLIST.md** is how you
check.

## Quick reference (once you've set things up)

```
npm run generate   # builds the content the page displays
npm run serve      # starts a development server on port 3000
npm run dev        # does both, in order
```

## What "done" looks like

Running `npm run dev` opens a page in your browser that has visibly changed from
the one you started with. The filing-office text is gone, the page fills with
color and oversized type, and cowsay art you generated yourself is on it. If you
see that, you're done.

There are no screenshots to take and nothing extra to write up. Your own commits,
and the fact that the project runs, are the evidence.

Stuck on any of it? **docs/TROUBLESHOOTING.md** is organized by the exact error
message you're looking at. After that, contact your Instructor!
