---
name: undo
description: Undo changes to the website, before or after they were published. Use when the user says "undo that", "put it back", "go back to how it was", "I don't like it", "undo my last published change", "bring back the old version", or "I broke something".
---

# Undo a change

The goal is to get back to how things were **without ever losing history**.
GitHub keeps every published version, so mistakes can always be reversed.

## Work out what they want undone

Run `git fetch` first so you know what's really on GitHub, then
`git status` and `git log --oneline -10`, then `git log origin/main -1` to
see what's already published. If GitHub has changes this computer doesn't
have yet (for example edits made on the GitHub website), say so. Undoing
one of those means pulling them down first. Sort the change into one of these:

- **A. Not saved yet** (only on this computer, not committed). Example: an
  edit you just made in this conversation.
- **B. Saved but not published** (committed, not pushed yet).
- **C. Already on the live website** (pushed).

If it's unclear which change they mean, list the recent ones in plain words
with dates ("Yesterday: raised the prenatal price to $120") and ask.

## A. Not saved yet

Show what will be thrown away in plain words and **ask before discarding
it**. This can't be recovered. Then `git restore <file>` for just those
files (and delete any new files that were added only for that change).
For an edit you made in this conversation, it's often simpler to reverse it
by hand.

## B. Saved but not published

`git reset --soft HEAD~1` (or back to the right commit) keeps the edits as
unsaved changes, then continue as in A. Only do this for commits that aren't
on `origin/main`.

## C. Already on the live website

1. `git revert <commit>` (for several, newest first). This adds a new change
   that reverses the old one. **Never** use `reset`, `rebase` or `--force` on
   published commits.
2. Run `npm run build` to make sure it still works.
3. Tell them what the site will look like after the undo, and ask
   *"Want me to publish the undo now?"* If they say yes, follow the
   `publish` skill.

If a price was involved, run `node .claude/skills/services/check-square.mjs`
to see whether Square needs changing back too.

## Afterwards

Say in one sentence what's been undone and where things stand now: on this
computer only, or published.
