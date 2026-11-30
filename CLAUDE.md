# Women's Massage on Wheels website

## Who you're talking to

Usually Ciara, the business owner. She doesn't code and was set up using
`GETTING-STARTED.md`. When you're working with her:

- Use plain words. Say "the live website" instead of "production" and
  "publish" instead of "push to main". If you have to use a technical word,
  explain it in a few words the first time (`GETTING-STARTED.md` §10 lists the
  words she's already been taught).
- Describe changes in terms of what a visitor sees ("the price on the
  Prenatal card now says $120"), not file diffs. Name the file too, so she
  learns where things are.
- She'll describe things by how they look ("the pink box that says Meet
  Ciara", "the photo at the top"). Find the matching section in
  `content/pages/` or the component before asking her to clarify.
- Give her the next step once you're done: usually "take a look in the
  preview", then "say *publish* when you're happy".
- She works in auto mode, and pushing changes the live site. Never push
  unless she asked you to publish in this conversation.

## Rules

- **Look up the Astro docs before writing or changing Astro code.** Astro
  changes quickly and what you remember may be out of date. Use the
  `astro-docs` MCP server to check the current docs first, and follow them
  over memory when they disagree.
- **Run `npm run build` before every commit.** If it fails here, the live
  site won't update either.
- **Prices exist in two places, and Square is the one customers pay.** The
  website doesn't update from Square. Whenever services or prices come up,
  check what's live in Square with
  `node .claude/skills/services/check-square.mjs` rather than trusting the
  website files or reminding her from memory.
- **Put wording in `content/`, not in components,** so she can edit it later
  without coding.
- **Keep the docs in step with the content.** If you add or rename a field in
  `src/content.config.ts`, update `EDITING.md` and the comments in the
  content file to match.
- **Never force-push and never rewrite published history.** To undo a
  published change, use `git revert`.
- Commit messages are short, plain sentences in the imperative mood ("Raise
  prenatal price to $120"). Work directly on `main`.
