# Checklist

Work through **docs/INSTRUCTIONS.md** first, then come back here to confirm
you're done. This is a self-check. You don't submit it separately.

- [ ] **package.json** exists and has a `"devDependencies"` block listing
      `cowsay` and `http-server`.
- [ ] **package.json** has a `"scripts"` block with `generate`, `serve`, and
      `dev` in it, matching Part 3 of the instructions.
- [ ] `npm run generate` runs with no errors and creates **hello.txt**,
      **dragon.txt**, **tux.txt**, and **cowsay-content.json** inside
      **generated/**.
- [ ] `npm run dev` opens `http://localhost:3000`, the filing-office text is
      replaced by your cowsay art, and the whole page changes color and type.
- [ ] You opened the dev console at least once, and you can say in your own
      words why the page behaves one way on `file://`, another way on port
      3000, and another way on some other port such as Live Server's.
- [ ] You committed and pushed your work, including **package.json** and
      **package-lock.json**, the way Part 6 describes. `git status` shows no
      **node_modules** and nothing from **generated/**.

If every box is checked, you're finished and there's nothing else to submit.

If a box won't check, look up what you're seeing in **docs/TROUBLESHOOTING.md**.
If that doesn't sort it out, contact your Instructor!
