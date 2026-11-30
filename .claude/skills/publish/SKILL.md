---
name: publish
description: Publish changes to the live website (commit and push to GitHub), then confirm it went live. Use only when the user asks for it to be published, e.g. "publish", "put it live", "make it live", "save it to the website", "commit and push", "send it to GitHub".
---

# Publish to the live website

Pushing to `main` updates the real website about 2 minutes later, so be
careful and keep the user informed.

## 1. See what's changed

Run `git fetch` first so you're comparing with what's really on GitHub,
then `git status` and `git diff`. If nothing has changed and nothing is waiting
to be pushed, say so and stop.

Summarize the changes **as a visitor would see them**, one bullet each, with
the file in brackets, for example:

- Prenatal massage 1 hour is now $120 *(content/services/03-prenatal.md)*

If anything looks unintended (a file they didn't mention, a stray test edit,
a huge photo), point it out and ask before going on.

## 2. Check for anything private

Everything pushed to GitHub can be seen by anyone and stays in the history
even if it's deleted later. Look through the changes about to go out (the
diff, any new files, and any commits not yet on `origin/main`) for:

- passwords, API keys, tokens, or login or account details;
- `.env` files or anything that looks like a credential file;
- bank, card or payment details;
- client information: names, contact details, health notes, booking
  records;
- personal details she might not mean to publish, like a home address.

The business phone, email, license number and booking links are meant to be
public. They're fine.

If you find something, **stop before committing**. Tell her what it is and
where, in plain words, and remove it (or move it somewhere that isn't
published) before going on. If it has already been pushed, say so clearly:
deleting it now won't remove it from GitHub's history. A password or key
should be changed, and she should contact the site's developer.

## 3. Check it builds

Run `npm run build`. If it fails, explain the problem in one plain sentence,
fix it, and build again. Never publish something that doesn't build: GitHub
will refuse it and the live site won't update.

## 4. Check Square matches

If anything in `content/services/` changed, run
`node .claude/skills/services/check-square.mjs`. If it shows differences,
tell them exactly what to change in Square and ask whether to publish now or
after they've fixed Square. Publishing a price that doesn't match what Square
charges is a real problem for their customers.

## 5. Commit, get the latest, then push

1. Stage only the files that belong to this change, and commit with a short
   plain message ("Raise prenatal price to $120").
2. `git pull --rebase` to bring in anything edited on the GitHub website
   since. If there's a conflict, explain it plainly (for example "you and
   GitHub both changed the prenatal price"), ask which version to keep,
   resolve it, and rebuild.
3. `git push`. **Never** use `--force`.

## 6. Confirm it went live

Take the repository address from `git remote get-url origin` and give them
the link to its **Actions** tab: the address without `.git`, followed by
`/actions`. Tell them the newest row at the top is their change:

- a yellow dot means it's still building (about 2 minutes);
- a green ✓ means it's live;
- a red ✗ means something went wrong. Ask them to click it, click
  **build**, and paste the message near the bottom to you.

Finish with one line: what's now live, and to hard-refresh
(`Ctrl + Shift + R` / `Cmd + Shift + R`) if they don't see it.
