---
name: services
description: Change the massage services shown on the website. Use for prices, lengths, descriptions, adding a new service, hiding or removing one, reordering, moving one to another group, showing one on the Home page, or Square booking links. Triggers on things like "raise the price", "add a 90 minute option", "add hot stone massage", "take prenatal off the site for now", "change the booking link".
---

# Change services and prices

Each service is one file in `content/services/`. The number at the start of
the file name sets the order on the page. `EDITING.md` ("Common tasks")
explains every field, and `src/content.config.ts` (`services`) is the exact
rulebook. Read both before editing.

## Check Square first

Square (the booking system) is where people actually pay, so it's the source
of truth for prices and lengths. Before and after any change, run:

```
node .claude/skills/services/check-square.mjs
```

It reads Square's public booking page (no login needed) and lists:

- **Differences** between the website and Square, option by option.
- Website options with **no Square link** (services marked "contact to
  book" are skipped, since they're not in Square).
- Services **in Square that the website doesn't link to yet**, with the
  ready-made booking link. Use it for a new length or service instead of
  asking for the link.

If the check fails (no internet, or Square changed its page), say so and ask
them to check Square by hand. Don't skip the check without saying so.

## Find the right service

Match what the user says ("the prenatal one", "chair massage for events") to
the file by its `name:` line. If two could match, ask which.

## Common jobs

- **Price or length:** edit that option under `options:`. The first option's
  price is the one shown in the round stamp, so keep the shortest length
  first.
- **New length:** add an option (`length`, `price`, `link`) in length order.
  Take the link from the check's "in Square but not linked" list. If it's
  not in Square yet, leave `link:` out (that row then opens the general
  booking page) and tell them to add it in Square first.
- **New service:** make a new file with the next free number and a short
  name (`09-hot-stone.md`). Ask for anything you can't sensibly fill in
  yourself: price, length, which group (`category` must match an `id` in
  `content/pages/services.md`), whether to book online or "contact to book",
  and the Square link. Offer to write the description from what they tell
  you, in the warm, plain voice of the existing ones, and let them approve
  it. Take the Square links from the check output.
- **Hide for now:** add `hidden: true`. Prefer this over deleting unless
  they clearly want it gone forever.
- **Reorder:** rename the files' numbers. Keep the numbers unique.
- **Show on the Home page:** `featured: true`.
- **New group** (heading on the Services page): add it under `categories:`
  in `content/pages/services.md`, then point services at its `id`.

Prices always go in quotes: `price: "$120"`.

## Finish

1. Run `npm run build` to check the files are valid.
2. Say what changed as a visitor would see it.
3. **Run the Square check again.** The website and Square don't update each
   other. If something doesn't match, tell them exactly what to change in
   Square ("in Square, set Prenatal Therapy Massage, 1 hour, to $120"). Once
   they say it's done, run the check again to confirm.
4. Suggest they look at the Services page in the preview, then say
   *"publish"* when they're happy.
