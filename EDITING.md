# How to update the website

This guide is for making everyday changes (prices, services, wording, contact
details, photos) **without any coding**. You can do everything right in your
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
| Photos & logo (the picture files)         | `public/images/`                     |
| Which photo goes where                    | the page's file in `content/pages/`  |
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
> needs fixing. Click it, then click **build** to read the message. It names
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
- Lines starting with `#` are notes for you. The website ignores them.
- Wrap a word or two in `*stars*` inside a heading to make it _italic and
  terracotta colored_, like `Ready to be *tended to*?`

Below the second `---` (on some pages) is regular writing. Leave a blank line
between paragraphs.

---

## Common tasks

### Change a price

Open the service in `content/services/` and change the `price:` line under
the length you want (each service lists its lengths under `options:`).

> Prices on the website don't update Square, and Square doesn't update the
> website. When you change a price, change it in both places.

### Add a length to a service (e.g. a 90-minute option)

1. In Square, create the new length for the service and copy its link (see
   **Getting a service's Square link** below).
2. In the service's file, copy an existing option (all three lines: the one
   starting with `-` and the two under it), paste it below the others, and
   change the details:

   ```yaml
   options:
     - length: 1 hour
       price: "$100"
       link: https://book.squareup.com/appointments/…/services/ACEOMH6M6XGNMSI62YGEREPZ
     - length: 90 minutes
       price: "$150"
       link: https://book.squareup.com/appointments/…/services/PASTE-NEW-ID-HERE
   ```

   Keep the spacing exactly as shown. `- length` starts two spaces in, and
   `price` and `link` start four spaces in. The first option's price is the
   one shown in the round stamp, so list the shortest length first.

### Getting a service's Square link

Each "Book" row on the website opens that exact service in Square, so the
visitor only has to tap **Add** and pick a time. To get the link:

1. Open the booking page: https://square.site/book/LH99AP9P34NP7/womens-massage-on-wheels
2. Click the service and length you want.
3. Copy the address from your browser's address bar. It ends in
   `/services/` followed by a long code. Paste that as the option's `link:`.

If you leave `link:` out, that row opens the general booking page instead.

### Add a new service

1. Open `content/services/`, then click **Add file → Create new file**.
2. Name it with a number and a short name, like `09-hot-stone.md`.
   **The number controls the order** services appear in.
3. Paste this in and fill it out:

   ```markdown
   ---
   name: Hot Stone Massage
   category: for-you
   booking: online
   featured: false
   options:
     - length: 1 hour
       price: "$130"
       link: https://book.squareup.com/appointments/…/services/PASTE-ID-HERE
   ---
   A short, friendly description of the service goes here.
   ```

   - `category`: which group it appears under on the Services page:
     `for-you`, `on-site`, or `little-ones` (these are set in
     `content/pages/services.md`).
   - `booking`: `online` makes each length a "Book" link to Square;
     `contact` lists the prices without links and shows a "Contact to book"
     button instead.
   - `featured`: `true` also shows it on the Home page.
   - `options`: one entry per length (see above).
   - Optional extra line: `note: A consent form is required.` shows a small
     highlighted note on the card.

### Hide a service for now (without deleting it)

Add the line `hidden: true` between the `---` lines of that service.

### Remove a service

Open the file, click the **⋯** menu (top right), and choose **Delete file**.

### Add a photo of Ciara

1. Open `public/images/`, click **Add file → Upload files**, and upload the
   photo (a portrait/tall photo works best, e.g. `ciara.jpg`).
   Please keep photos under ~500 KB (https://squoosh.app can shrink them).
2. Open `content/pages/about.md` and set:
   ```yaml
   photo: "/images/ciara.jpg"
   ```
   The photo appears in the arch frame on the About and Home pages.

### Change a photo

Every photo on the site is set by one line in a content file:

| Photo | File | Line |
| --- | --- | --- |
| Arch window at the top of the Home page | `content/pages/home.md` | `image:` under `hero:` |
| Photo behind the whole page (stays put as you scroll) | that page's file in `content/pages/` | `pageBackground:` |
| Photo the page fades to while you're at a Home section | `content/pages/home.md` | `background:` under `places:` or `services:` |
| Background of the booking band (every page) | `content/pages/home.md` | `image:` under `cta:` |
| Photo shown while the page title is on screen | `services.md`, `about.md`, `contact.md` | `headerImage:` |
| Photo the page fades to at a service group | `content/pages/services.md` | `background:` under that group |
| Photo the page fades to at "A practice under the trees" | `content/pages/about.md` | `background:` under `vision:` |
| Logo | `content/settings.yaml` | `logo:` and `logoPortrait:` |

To swap one:

1. Upload the new picture to `public/images/` (**Add file → Upload files**).
   Keep it under ~500 KB (https://squoosh.app can shrink it). Soft, blurry
   flower photos work beautifully as backgrounds. The site blurs them and adds
   a strong wash on top so the text always stays readable, so you don't need to
   lighten them yourself.
2. Change the line to the new file name, e.g. `headerImage: "/images/my-flowers.jpg"`.
3. Add a line to `IMAGE-CREDITS.md` saying where the photo came from.

> **Only use photos you're allowed to use:** your own, or ones marked free for
> commercial use (for example on unsplash.com, pexels.com, or public-domain
> CC0 photos).

To hide a photo, set its line to `""`.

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

Open `src/styles/theme.css`. The colors are named after the "desert rose"
palette (petal, rosewood, sunset, sage, twilight, and the three sky colors
behind every page) and each has a note saying where it's used. Replace a code
like `#a8475a` with a new one. If you change a **text** color,
check it's still easy to read at https://webaim.org/resources/contrastchecker/.

---

## Need a hand?

For anything beyond these (new pages, layout changes, something broken),
see **[GETTING-STARTED.md](GETTING-STARTED.md)** to set up your computer and
have Claude Code help, or reach out to the site's developer.
