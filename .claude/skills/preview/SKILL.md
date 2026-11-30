---
name: preview
description: Start the private preview of the website on this computer. Use when the user says things like "show me the site", "start the preview", "let me see it", "open the website", "I want to see my changes", "see it on my phone", or "the preview isn't working".
---

# Start the preview

The preview is a private copy of the website that runs only on this computer.
It updates by itself whenever a file is saved.

1. **Building blocks installed?** If `node_modules/` is missing, or
   `package-lock.json` changed since it was installed (for example after a
   pull), run `npm install` first. Tell the user it takes a minute or two.
2. **Already running?** If a preview is already serving port 4321, don't
   start a second one. Just give the address again.
3. **Start it** in the background so the conversation can keep going:
   - Normal: `npm start` (also opens the browser).
   - "On my phone" or "on my iPad": `npm run host`. Read the **Network**
     address from the output (like `http://192.168.1.23:4321`) and tell them
     to type it into the phone's browser. The phone must be on the same
     Wi-Fi.
4. **Wait for it to be ready**, then give the address:
   **http://localhost:4321**. If you just changed something, tell them which
   page to look at ("open the Services page and scroll to Prenatal").
5. **If it fails,** read the error and fix the cause. Usually it's a typo in
   a `content/` file, and the message names the file and field. Explain the
   problem in one plain sentence, fix it, and confirm the preview is working.
   `GETTING-STARTED.md` §9 lists the common setup problems (Node not
   installed, PowerShell script policy, port in use).

To stop it, they can press `Ctrl + C` in the terminal it's running in, or ask
you to stop it.
