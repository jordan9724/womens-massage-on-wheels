---
name: photos
description: Add or swap a photo on the website, including shrinking it to a web-friendly size and crediting it. Use when the user says "use this picture", "change the photo", "add a photo of me", "swap the background", "the flowers at the top", "new logo", or drops/attaches an image file.
---

# Add or change a photo

## 1. Get the picture

Ask where the file is if it isn't obvious. It might be in `public/images/`,
in their Downloads folder, or dragged into the chat. If they pasted it into
the chat with no file on disk, ask them to save it somewhere (for example
the Downloads folder) and tell you the name.

## 2. Check we're allowed to use it

Ask where it came from unless they've already said. It must be one of:

- their own photo, or taken for them with permission;
- marked free for commercial use (Unsplash, Pexels, or public domain / CC0).

If it's from a Google image search, Pinterest or another business's site,
explain kindly that it can't be used, and suggest unsplash.com or pexels.com.

## 3. Shrink it

Run the helper, which saves a web-sized `.webp` into `public/images/`:

```
node .claude/skills/photos/optimize.mjs "<path to picture>" <short-name> [width]
```

- `<short-name>`: lowercase words with dashes, describing the picture
  (`ciara-portrait`, `lavender-field`).
- `width`: leave it out (1600) for backgrounds. Use `1000` for Ciara's
  portrait on the About page.

It prints the new size, which should be under ~500 KB. If they copied the
original into `public/images/` themselves, offer to delete that large copy.

## 4. Put it in place

Find which line controls the spot they mean using the "Change a photo" table
in `EDITING.md` (the hero arch, page background, header image, section
fade-in photos, the booking band, the About photo, the logo). Set it to
`"/images/<short-name>.webp"`. If it's unclear which spot they mean, ask
using the page and what's around it ("the arch at the top of the Home page,
or the photo behind the booking band?").

- **About photo of Ciara:** also check `photoAlt` describes her.
- **Logo:** `logo` is the full square logo and `logoPortrait` the round
  crop. Keep the original in `design/` and update `logoAlt` if the picture
  changes.

## 5. Credit it

Add a row to `IMAGE-CREDITS.md`: the file, what it shows, the source (a link,
or "Ciara's own photo"), and the license. Remove the row of any photo that is
no longer used anywhere (`grep` the `content/` folder) and offer to delete
that file.

## 6. Check it

Run `npm run build`. Background photos are blurred and washed so text stays
readable. If the new one is much darker than the current pastel flowers,
check the page in the preview for readable text (see "Background photos &
contrast" in `README.md`). Then tell them which page to look at, and to say
*"publish"* when happy.
