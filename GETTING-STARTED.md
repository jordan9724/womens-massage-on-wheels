# Getting started

This guide takes you from a brand-new computer to making a change and
publishing it on the live website. No coding experience needed. Do the steps
in order; each one only has to be done **once**.

> **Only changing a price, some wording or a photo?** You don't need any of
> this. You can do it right on the GitHub website. See **[EDITING.md](EDITING.md)**.
> This guide is for when you want to work on your own computer, preview changes
> before they go live, or have Claude help you with bigger changes.

The website lives in the **womensmassageonwheels** organization on GitHub:
https://github.com/womensmassageonwheels/womensmassageonwheels.github.io

---

## Contents

1. [How it all fits together](#1-how-it-all-fits-together)
2. [Make a GitHub account](#2-make-a-github-account)
3. [Install the tools](#3-install-the-tools)
4. [Get the project onto your computer](#4-get-the-project-onto-your-computer)
5. [Preview the site on your computer](#5-preview-the-site-on-your-computer)
6. [Where to make changes](#6-where-to-make-changes)
7. [Publish your changes](#7-publish-your-changes)
8. [Using Claude Code](#8-using-claude-code)
9. [When something goes wrong](#9-when-something-goes-wrong)
10. [Words you'll see](#10-words-youll-see)

---

## 1. How it all fits together

There are three places the website exists:

```
  Your computer            GitHub                    The live website
  ─────────────   push    ─────────────   automatic  ─────────────────
  your copy of    ─────►  the main copy   ─────────►  what visitors see
  the files               of the files    (~2 min)
```

- **Your computer** has a copy of the website's files. You edit them here and
  preview the result privately. Nobody else sees it.
- **GitHub** (github.com) holds the main copy. When you send ("push") your
  changes there, GitHub keeps a full history of every change ever made, so
  nothing is ever truly lost.
- **The live website** is rebuilt by GitHub automatically every time the main
  copy changes.

### What is GitHub Pages?

GitHub Pages is GitHub's free website hosting. Instead of paying a company
like Wix or Squarespace to host the site, GitHub turns the files in this
project into a website and serves it to visitors at no cost.

The project includes a small set of instructions (`.github/workflows/deploy.yml`)
that tells GitHub: "every time something changes, build the website and put it
online." You don't have to do anything to make that happen. You can watch it
work on the project's **Actions** tab on GitHub.

The website's address is https://womensmassageonwheels.github.io/ (or your
own domain, if one is set up later). You can always check it on the project's
GitHub page under **Settings → Pages**; it's shown at the top.

---

## 2. Make a GitHub account

1. Go to https://github.com/signup and create a free account.
2. Let the site's developer know your username. They'll make sure you own the
   organization the website lives in.
3. Turn on two-factor authentication when GitHub asks. It protects the website
   from anyone who guesses your password.

---

## 3. Install the tools

You'll install four things. Each is free except Claude, which needs a paid plan.

| Tool          | What it's for                                              |
| ------------- | ---------------------------------------------------------- |
| **VS Code**   | The app you'll open the project in, edit files and run things |
| **Git**       | Keeps track of changes and sends them to GitHub            |
| **Node.js**   | Builds the website so you can preview it                   |
| **Claude Code** | An AI assistant that can make changes for you            |

### 3a. VS Code

VS Code (Visual Studio Code) is a free text editor made by Microsoft. Think of
it as Word, but for website files. It also has a built-in **terminal**: a
window where you type commands instead of clicking buttons.

**Windows**

1. Go to https://code.visualstudio.com and click **Download for Windows**.
2. Open the downloaded file and click through the installer. On the
   **Select Additional Tasks** screen, tick everything, especially
   **Add to PATH**.

**Mac**

1. Go to https://code.visualstudio.com and click **Download for Mac**.
2. Open the downloaded file. Drag **Visual Studio Code** into your
   **Applications** folder.
3. Open VS Code from Applications. If your Mac asks whether you're sure you
   want to open it, click **Open**.

### 3b. Git

**Windows**

1. Go to https://git-scm.com/downloads/win and download the
   **Git for Windows** installer.
2. Run it. There are a lot of screens; **the default choices are all fine**,
   just keep clicking **Next**, then **Install**.

**Mac**

1. Open the **Terminal** app (press `Cmd + Space`, type `Terminal`, press Enter).
2. Type this and press Enter:
   ```
   xcode-select --install
   ```
3. A window pops up. Click **Install** and wait for it to finish. (If it says
   the tools are already installed, you're done.)

### 3c. Node.js

1. Go to https://nodejs.org and download the version marked **LTS**
   (it says "Long Term Support"; it should be version 24 or newer).
2. Open the downloaded file and click through the installer with the default
   choices.

**Windows only:** Windows blocks some commands by default. To allow them, open
the Start menu, type **PowerShell**, open it, and paste this line, then press
Enter:

```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Type `Y` and press Enter if it asks. You can close that window afterwards.

### 3d. Claude Code

Claude Code is an AI assistant made by Anthropic that can read the project,
explain it, and make changes when you ask in plain English, like
*"add a 90-minute option to prenatal massage for $140."* You preview the
result on your computer before anything goes live.

**First, get a Claude plan.** Claude Code needs a paid plan. Go to
https://claude.ai, make an account, and subscribe to **Pro** (or **Max** if you
find yourself using it a lot and hitting limits).

**Then install it.** There are two ways; the first is easiest.

**Option A: inside VS Code (recommended)**

1. Open VS Code.
2. Click the **Extensions** icon on the left edge (four little squares), or
   press `Ctrl + Shift + X` (Windows) / `Cmd + Shift + X` (Mac).
3. Search for **Claude Code**, and click **Install** on the one published by
   **Anthropic**.
4. Once you have the project open (step 4), click the Claude icon (a small
   orange spark) at the top right of the editor to open the Claude panel. The
   first time, it opens your web browser to sign in with your Claude account.

**Option B: in the terminal**

On **Windows**, open PowerShell (Start menu → type **PowerShell**) and run:

```
irm https://claude.ai/install.ps1 | iex
```

On **Mac**, open Terminal and run:

```
curl -fsSL https://claude.ai/install.sh | bash
```

Then, from inside the project folder (see step 4), type `claude` and press
Enter. The first time, it opens your web browser to sign in.

> After installing anything, **quit and reopen VS Code** so it notices the new
> tools.

---

## 4. Get the project onto your computer

Copying a project from GitHub to your computer is called **cloning**.

1. Open VS Code.
2. On the Welcome screen, click **Clone Git Repository…**
   (or press `Ctrl + Shift + P` / `Cmd + Shift + P`, type `Git: Clone`, and
   press Enter).
3. Choose **Clone from GitHub**. Your browser opens and asks you to sign in to
   GitHub and allow VS Code. Click **Authorize**.
4. Back in VS Code, pick **womensmassageonwheels/womensmassageonwheels.github.io** from the list.
   (Or paste `https://github.com/womensmassageonwheels/womensmassageonwheels.github.io.git`.)
5. Pick where to put it. A folder like `Documents` is good. VS Code makes a
   `womensmassageonwheels.github.io` folder inside it.
6. When it asks **Would you like to open the cloned repository?**, click **Open**.
7. If it asks **Do you trust the authors of the files in this folder?**, click
   **Yes, I trust the authors**.
8. If a message in the bottom right offers to install **recommended
   extensions**, click **Install**. They add colors and helpful warnings when
   editing the site's files.

### Tell Git your name

Every saved change is labeled with who made it. Open the terminal in VS Code
(menu **Terminal → New Terminal**; a panel appears at the bottom) and run these
two lines, one at a time, with your own name and the email you used for GitHub:

```
git config --global user.name "Ciara Roth"
git config --global user.email "you@example.com"
```

### Download the website's building blocks

Still in the terminal, run:

```
npm install
```

This downloads the pieces the website is built from into a folder called
`node_modules`. It takes a minute or two and prints a lot of text; that's
normal. You only need to do this once (and again if Claude or the developer
tells you a new piece was added).

---

## 5. Preview the site on your computer

In the VS Code terminal, run:

```
npm start
```

After a few seconds your web browser opens the website at
**http://localhost:4321**. This is a private preview running on your computer
only; nobody else can see it.

- **Leave it running while you work.** Every time you save a file, the
  preview updates on its own within a second or two.
- **To stop it**, click into the terminal and press `Ctrl + C`.
- **To start it again later**, open the project in VS Code and run `npm start`
  again.

### Preview on your phone

Run `npm run host` instead of `npm start`. It prints a **Network** address
like `http://192.168.1.23:4321`. Type that into your phone's browser (your
phone must be on the same Wi-Fi as your computer).

### Check for mistakes before publishing

```
npm run build
```

This does exactly what GitHub does before putting the site online. If it ends
without any red errors, your changes are safe to publish. If something's wrong
(for example, a missing quote in a price), it tells you which file and which
line to fix.

---

## 6. Where to make changes

All of the words, prices, services and photos live in the **`content`**
folder, kept separate from the code so you can edit them safely. In VS Code,
the files are listed on the left side (click the top icon, **Explorer**, if
you don't see them). Click a file to open it, make your change, and save with
`Ctrl + S` / `Cmd + S`.

| I want to change…                         | Open this file                       |
| ----------------------------------------- | ------------------------------------ |
| Phone, email, booking link, Facebook      | `content/settings.yaml`              |
| A service's price, length, or description | `content/services/` (one file each)  |
| Text on a page                            | `content/pages/` (one file per page) |
| Photos & logo (the picture files)         | `public/images/`                     |
| Colors                                    | `src/styles/theme.css`               |

**[EDITING.md](EDITING.md) explains every one of these in detail**, with the
rules for the text files and step-by-step instructions for common tasks
(changing a price, adding a service, swapping a photo). Everything in it works
the same on your computer, except instead of clicking the pencil icon on
GitHub, you open the file in VS Code.

Files outside `content`, `public/images` and `theme.css` are the code that
makes the website work. For changes there, ask Claude (step 8) or the developer.

> **Tip:** In VS Code, press `Ctrl + P` / `Cmd + P` and start typing a file
> name (like `prenatal`) to jump straight to it.

---

## 7. Publish your changes

When you're happy with how the preview looks, send your changes to GitHub.
The live site updates about 2 minutes later.

### Using VS Code's buttons

1. Click the **Source Control** icon on the left edge (it looks like a little
   branching line, and shows a number: how many files you've changed).
2. You'll see a list of changed files. Click one to see exactly what changed:
   red is the old version, green is the new one. Make sure it all looks right.
3. In the **Message** box at the top, write a short note about what you
   changed, like `Raise prenatal price to $120`.
4. Click **Commit**. (If it asks about "staging" changes, click **Yes** or
   **Always**.)
5. Click **Sync Changes** (or **Push**). Your changes are now on GitHub.

### Or ask Claude

Tell Claude: *"commit and push my changes."* It will write the note for you
and send them. In auto mode (the default) it won't stop to ask first, so check
the preview before you ask it to publish. See [Modes](#modes-how-much-claude-asks-first).

### Make sure it worked

1. Go to the project on GitHub and click the **Actions** tab.
2. The newest row is your change. A yellow dot means it's still building, a
   green ✓ means the live site is updated, and a red ✗ means something went
   wrong (click it, then click **build** to read the error).
3. Refresh the live website. If you don't see your change, wait a minute and
   refresh again; browsers sometimes hold onto the old version briefly.

### Always get the latest before you start

If you (or anyone else) ever edits on the GitHub website, your computer's copy
is now out of date. **Before you start working each time**, click the
**Source Control** icon and then **Sync Changes** (or click the circular
arrows at the bottom left of VS Code). That pulls down anything new so you
don't end up with two different versions.

---

## 8. Using Claude Code

Claude can do nearly everything in this guide for you, from making edits and
running the preview to publishing. Open it from the Claude icon in VS Code (or type
`claude` in the terminal), then just describe what you want.

### Good things to ask

- *"Change the price of the 1 hour therapeutic massage to $110."*
- *"Add a new service called Hot Stone Massage, $130 for an hour, under the
  'for you' group. Here's the Square link: …"*
- *"Swap the photo on the About page for the file I just added called
  ciara.jpg."*
- *"Start the preview so I can see the site."*
- *"Why does the build say there's an error?"*
- *"What's the difference between the home.md and services.md files?"*
- *"Commit and push my changes."*

Claude already knows this project's routines for the jobs that come up most:
**previewing**, **publishing**, **undoing**, **prices & services**, and
**photos**. You don't need to do anything to turn them on; just ask in your
own words. If you like, you can also type a shortcut: `/preview`,
`/publish`, `/undo`, `/services` or `/photos`.

### Modes: how much Claude asks first

Claude has a few **modes** that control whether it checks with you before it
does something. You can see the current mode next to the message box (in VS
Code) or at the bottom of the screen (in the terminal). In the terminal, press
`Shift + Tab` to switch between modes; in VS Code, click the mode name.

| Mode | What it does | When to use it |
| --- | --- | --- |
| **Auto** (the default) | Claude goes ahead with ordinary work like editing files, running the preview and publishing, without stopping to ask each time. It still checks with you before anything risky or unusual. | Everyday changes. This is how most people use it. |
| **Plan** | Claude looks around and writes up a plan of what it would change, but doesn't change anything until you approve the plan. | Bigger changes, or whenever you want to see the idea before anything happens. |
| **Manual** | Claude asks your permission before every edit and every command. | When you want to watch each step, or when you're learning how it works. |

Because auto mode doesn't stop to ask, **asking Claude to publish ("commit
and push") puts your change on the live website about 2 minutes later.** Look
at the preview first, and if you want to see exactly what changed before it
goes out, ask *"show me what you changed"* or look in VS Code's **Source
Control** panel (step 7) before you tell it to publish.

### Tips

- **Talk to it like a helpful person, not a search engine.** Full sentences,
  with as much detail as you'd give someone doing the job for you. Mention
  the page and section you mean ("the pink box on the Home page that says
  Meet Ciara").
- **Always check the preview.** Claude is very capable but can make mistakes.
  Look at the change in your browser (`npm start`) before you publish.
- **Ask it to explain.** "What did you just change?" or "Explain that like I've
  never coded before" are always fair questions.
- **One task at a time.** When you finish one job and start something
  unrelated, type `/clear` to give Claude a fresh start. It works better
  without old conversations in its head.
- **You can stop it.** Press `Esc` to interrupt if it's heading the wrong way,
  then tell it what you'd prefer.
- **Undo is possible.** If you don't like a change, say *"undo that"*. If
  you've already published something you regret, say *"undo my last published
  change"*. Because GitHub keeps the full history, any earlier version can be
  brought back.
- **Keep secrets out of it.** Don't paste passwords or bank or card details
  into Claude.
- **Paste error messages in.** If something shows a red error, copy the whole
  message and paste it to Claude with "what does this mean and can you fix it?"
- **Screenshots work too.** You can paste or drag a screenshot into Claude
  to show it what you're looking at.

---

## 9. When something goes wrong

| What you see | What to do |
| --- | --- |
| `'npm' is not recognized` or `command not found: npm` | Node.js isn't installed, or VS Code was open while you installed it. Quit and reopen VS Code. If it still happens, reinstall Node.js (step 3c). |
| `npm.ps1 cannot be loaded because running scripts is disabled` (Windows) | Run the `Set-ExecutionPolicy` line from step 3c. |
| `git` is not recognized / not found | Install Git (step 3b), then quit and reopen VS Code. |
| `claude` is not recognized / not found | Close and reopen the terminal or VS Code. If it still happens, reinstall (step 3d). |
| `Port 4321 is in use` | The preview is already running in another terminal. Use that one, or close it with `Ctrl + C`. |
| `Make sure you configure your user.name and user.email` | Do "Tell Git your name" in step 4. |
| Push was **rejected** | Someone changed GitHub since you last synced. Click **Sync Changes** to pull their changes first, then push again. Or ask Claude to sort it out. |
| Red ✗ on GitHub's Actions tab | Click it, then click **build**, and read the message near the bottom. It names the file and line. Paste it to Claude if you're unsure. |
| The live site didn't change | Check the Actions tab for a green ✓. Then hard-refresh the page: `Ctrl + Shift + R` (Windows) / `Cmd + Shift + R` (Mac). |

Still stuck? Ask Claude, or reach out to the site's developer.

---

## 10. Words you'll see

| Word | Meaning |
| --- | --- |
| **Repository** (repo) | The project: all of the website's files plus their history. |
| **Clone** | Copy a repository from GitHub onto your computer. |
| **Commit** | Save a snapshot of your changes with a short note about them. |
| **Push** | Send your commits from your computer up to GitHub. |
| **Pull** | Bring down changes from GitHub to your computer. **Sync** does both. |
| **Branch** | A separate line of changes. This project just uses one, `main`. |
| **Terminal** | A window where you type commands. In VS Code: **Terminal → New Terminal**. |
| **Build** | Turning the project's files into the finished website. |
| **Deploy** | Putting the built website online. GitHub does this for you. |
| **localhost** | Your own computer. `http://localhost:4321` is the private preview. |
| **Markdown (`.md`)** | A plain-text file format where `*stars*` and `#` add simple formatting. |
| **YAML (`.yaml`)** | A plain-text format of `label: value` lines, used for the settings. |
