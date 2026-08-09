# Checklist

Work through `docs/INSTRUCTIONS.md` first. Come back here to confirm you're
done — this is a self-check, not something you submit separately.

- [ ] `package.json` exists and has a `"devDependencies"` block listing
      `cowsay` and `http-server`.
- [ ] `package.json` has a `"scripts"` block with `generate`, `serve`, and
      `dev` — matching Part 3 of the instructions.
- [ ] `npm run generate` runs with no errors and creates `hello.txt`,
      `dragon.txt`, `tux.txt`, and `cowsay-content.html` inside `generated/`.
- [ ] `npm run dev` opens `http://localhost:3000` in a browser and the page
      visibly transforms — different content, different colors, a sparkle.
- [ ] You opened the dev console at least once and can say, in your own
      words, why the page behaves differently on `file://` vs. port 3000
      vs. a different port (Live Server or otherwise).
- [ ] You committed your work, including `package.json` and
      `package-lock.json`. `node_modules/` and the generated files should
      **not** be in your commit — check `.gitignore` covers them.

If every box is checked, you're finished. There is nothing else to submit.
