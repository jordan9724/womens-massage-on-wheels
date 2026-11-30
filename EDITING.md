# How to update the website

This guide is for making everyday changes — prices, services, wording, contact
details, photos — **without any coding**. You can do everything right in your
web browser on GitHub. Each time you save a change, the live website updates
on its own within about 2 minutes.

---

## Where everything lives

| I want to change…                         | Open this file                       |
| ----------------------------------------- | ------------------------------------ |
| Phone, email, booking link, Facebook      | `content/settings.yaml`              |
| A service's price, length, or description | `content/services/` (one file each)  |
| Text on the Home page                     | `content/pages/home.md`              |
| Text on the Services page / its groups    | `content/pages/services.md`          |
| Ciara's story / photo on the About page   | `content/pages/about.md`             |
| Text on the Contact page                  | `content/pages/contact.md`           |
| Photos                                    | `public/images/`                     |
| Colors                                    | `src/styles/theme.css`               |

You shouldn't need to touch anything else.

---

## Editing a file on GitHub

1. Go to the project on GitHub and click into the file (for example
   `content` → `services` → `02-therapeutic.md`).
2. Click the **pencil icon** ✏️ (top right of the file).
3. Make your change.
4. Click **Commit changes…**, write a short note like "Raise therapeutic price",
   and click **Commit changes** again.
5. Wait about 2 minutes, then refresh the website.

> **Did it work?** Click the **Actions** tab at the top of the GitHub project.
> A green ✓ means the site updated. A red ✗ means something in your change
> needs fixing — click it, then click **build** to read the message. It names
> the file and the line that needs attention. Fix it the same way and save again.

---

## The rules of the text files

Most files start with a block between two `---` lines. Each line is a
**label**, a colon, then the **value**:

```yaml
price: "$120"
duration: 60 minutes
```

- **Only change what's after the colon.** Keep the label exactly as it is.
- If your text contains a colon `:` or starts with a symbol, wrap it in
  "double quotes".
- Keep the same indentation (spaces at the start of the line) as the lines around it.
- Lines starting with `#` are notes for you — the website ignores them.
- Wrap a word or two in `*stars*` inside a heading to make it _italic and
  terracotta colored_, like `Ready to be *tended to*?`

Below the second `---` (on some pages) is regular writing. Leave a blank line
between paragraphs.

---

## Common tasks

### Change a price

Open the service in `content/services/` and change the `price:` line.

### Add a new service

1. Open `content/services/`, then click **Add file → Create new file**.
2. Name it with a number and a short name, like `09-hot-stone.md`.
   **The number controls the order** services appear in.
3. Paste this in and fill it out:

   ```markdown
   ---
   name: Hot Stone Massage
   price: "$130"
   duration: 75 minutes
   category: for-you
   booking: online
   featured: false
   ---
   A short, friendly description of the service goes here.
   ```

   - `category` — which group it appears under on the Services page:
     `for-you`, `on-site`, or `little-ones` (these are set in
     `content/pages/services.md`).
   - `booking` — `online` shows a "Book online" button; `contact` shows
     "Contact to book" instead.
   - `featured` — `true` also shows it on the Home page.
   - Optional extra line: `note: A consent form is required.` shows a small
     highlighted note on the card.

### Hide a service for now (without deleting it)

Add the line `hidden: true` between the `---` lines of that service.

### Remove a service

Open the file, click the **⋯** menu (top right), and choose **Delete file**.

### Add a photo of Ciara

1. Open `public/images/`, click **Add file → Upload files**, and upload the
   photo (a portrait/tall photo works best, e.g. `ciara.jpg`).
   Please keep photos under ~500 KB — https://squoosh.app can shrink them.
2. Open `content/pages/about.md` and set:
   ```yaml
   photo: "/images/ciara.jpg"
   ```
   The photo appears in the arch frame on the About and Home pages.

### Show the service area or hours

Fill in `serviceArea:` or `hours:` in `content/settings.yaml`. They appear on
the Contact page. Leave them as `""` to hide them.

### Turn on a contact form

The site doesn't have a contact form by default (people can call, text,
email or book online). To add one:

1. Make a free account at https://formspree.io and create a form.
2. Copy its address (looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it into `contactFormUrl:` in `content/settings.yaml`.

Messages will arrive in the email used for Formspree.

### Change a color

Open `src/styles/theme.css`. Each color has a note saying where it's used.
Replace a code like `#a9532f` with a new one. If you change a **text** color,
check it's still easy to read at https://webaim.org/resources/contrastchecker/.

---

## Need a hand?

For anything beyond these (new pages, layout changes, something broken),
reach out to the site's developer.
