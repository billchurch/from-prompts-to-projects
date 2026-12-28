# From Prompts to Projects

*From ChatGPT to Codex*

[Open the course](https://billchurch.github.io/from-prompts-to-projects/) · [Download the offline lessons and labs](https://github.com/billchurch/from-prompts-to-projects/archive/refs/heads/main.zip)

Your sketch works. You paste in a replacement to change one button. Now the dashboard looks right, but the sensor readings have stopped. Which lines changed? Can you get the working version back without losing the button?

This course teaches you to answer those questions on your own Mac. You'll build an environmental monitor without buying a board, then take an Arduino project of your own through the same process.

## Start in a browser

Start with [Lesson 01](lessons/01.md). The practice labs run in your browser without Git, an account or hardware. Later lessons show you how to repeat the work on a Mac with your own tools and private repository.

To work offline, download the course ZIP, or choose **Code → Download ZIP** on GitHub. Extract the whole ZIP so the folders stay together. Open `index.html` in a browser. The ZIP contains the written course and labs. YouTube videos need an internet connection.

For guided practice, open the extracted course folder in Codex. Ask: “Read AGENTS.md. Tutor me through Lesson 01. Ask for my prediction before showing me each result.” Keep your own project in a separate folder.

## Course outline

Each lesson ends with something you can show. You can start in a browser without Git or a GitHub account.

| Lesson | What you'll do |
| --- | --- |
| [01 · Beyond copy and paste](lessons/01.md) | Compare two sketches and identify a change you didn't ask for. |
| [02 · Git, GitHub and Codex](lessons/02.md) | Predict which changes are on your Mac and which are on GitHub. |
| [03 · Set up a Mac](lessons/03.md) | Check the tools already installed. Review installation prompts for Git, Homebrew, GitHub CLI and VS Code. |
| [04 · Meet Codex desktop](lessons/04.md) | Sign in, select a project folder and ask for a read-only inspection. Explain which actions need approval. |
| [05 · Start a repository](lessons/05.md) | Run `git init` in a practice folder. Use `git status` to distinguish untracked files from ignored files. |
| [06 · Save a working version](lessons/06.md) | Compare the working copy, staged changes and a commit. Paste a replacement and inspect `git diff`. |
| [07 · Put it on GitHub](lessons/07.md) | Create an account, authenticate locally, publish privately and verify the pushed commit in the browser. |
| [08 · Recover a working version](lessons/08.md) | Undo a bad commit with `git revert` and check that earlier work survives. |
| [09 · Start a fresh conversation](lessons/09.md) | Separate files from chat context. Resume a task after a usage limit without relying on chat history. |
| [10 · Have Codex interview you](lessons/10.md) | Describe the monitor. Ask Codex to identify missing decisions before it creates your own project repository. |
| [11 · Write the project rules](lessons/11.md) | Review `AGENTS.md`, `README.md` and `.gitignore`. Start a new session and ask how it will verify a change. |
| [12 · Plan the application](lessons/12.md) | Agree on the sensor data format and divide the work into small, testable changes. |
| [13 · Track work on GitHub](lessons/13.md) | Write an issue with a testable outcome. Have Codex create it with `gh` and verify it online. |
| [14 · Simulate the sensor](lessons/14.md) | Produce a repeatable reading and a sensor failure without hardware. |
| [15 · Collect readings](lessons/15.md) | Send JSON to a Python API, restart it and retrieve the saved reading from SQLite. |
| [16 · Build a dashboard](lessons/16.md) | Show current and historical readings in a browser. Distinguish stale data from a live sensor. |
| [17 · Build firmware](lessons/17.md) | Compile an Arduino sketch with PlatformIO. Explain what compilation cannot prove about a real board. |
| [18 · Try a change on a branch](lessons/18.md) | Add a Fahrenheit display option and open a pull request without changing the stored data. |
| [19 · Review the change](lessons/19.md) | Read the diff and ask a fresh session to look for unrelated edits. Decide what to keep. |
| [20 · Verify before merging](lessons/20.md) | Check known temperatures, inspect automated checks and approve or reject the change. |
| [21 · Fix a regression](lessons/21.md) | Reproduce a broken reading, recover the working behavior and add a test that catches the failure. |
| [22 · Bring your own sketch](lessons/22.md) | Keep the original intact. Migrate a copy from Arduino IDE, exclude credentials and compare builds. |
| [23 · Work independently](lessons/23.md) | Take a new feature from issue to merge. Clone into a clean folder and rebuild using only your documentation. |

## Optional detours

Side reading for when you want the bigger picture. No lesson depends on it.

| Detour | From lesson | Time | What you'll get |
| --- | --- | --- | --- |
| [How Git actually works](detours/git.md) | [02](lessons/02.md) | 20 minutes | A picture of commits, branches and GitHub, and why they matter when an agent edits your files. |

## Optional hardware extension

Replace the simulator with a physical ESP32. Compare the board's local status page with the dashboard on your Mac. Record what you tested on the device separately from what compiled.

## Updating the site

Edit the lesson Markdown and the outline above. Add only shareable YouTube video IDs to `site/videos.json`, keyed by two-digit lesson number. Run `bun site/build.mjs` and include the generated `index.html`, `lessons/*.html` and `detours/*.html` with your changes. The videos stay on YouTube.

To add a detour, write `detours/name.md` with a matching title, add its row to **Optional detours** above, and link to it from that lesson. The page must link back to the lesson and its lab; the build checks both. Put any diagrams in `detours/img/` as SVG files with a `viewBox` about 360 wide, and describe each one in its Markdown alt text.
