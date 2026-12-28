# How Git actually works

**Optional detour · about 20 minutes · reading only.** Nothing to install or type. No later lesson requires this page. Leave whenever you like: [back to Lesson 02](../lessons/02.md#save-the-fix-and-send-it-to-github) or [its practice lab](../exercises/02/index.html).

You have a sketch that works. You paste in a replacement from a chat, and something else stops working. So you start keeping copies: `monitor.ino`, `monitor_v2.ino`, `monitor_final.ino`, `monitor_final_REALLY.ino`. A week later, which one worked? What is different between them?

**Git** is a program that answers those questions. It runs on your computer and keeps a history of a project folder. You decide when to record a version. Later you can see what changed, when, and why, and bring an earlier version back.

Git has a reputation for being hard. The commands have odd names, but the ideas under them are few. Learn the ideas and the commands become labels for things you can picture.

- [Where Git came from](#where-git-came-from)
- [Commits: the history](#commits-the-history)
- [The four places](#the-four-places)
- [Branches and merging](#branches-and-merging)
- [Undoing things](#undoing-things)
- [Git and GitHub](#git-and-github)
- [Working with an agent](#working-with-an-agent)
- [The words, in one place](#the-words-in-one-place)

## Where Git came from

Linux is the operating system kernel inside most web servers, Android phones and Raspberry Pi boards. Linus Torvalds started it in 1991. A kernel that popular has a problem: a great many people send changes to it.

For the first decade, people [passed changes around as patches and archive files](https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git). A patch is a small file that says "remove these lines, add those." In 2002 the project started using BitKeeper, a commercial version control system that its owner let the kernel developers use for free. In 2005, after a dispute, that free use was withdrawn.

Torvalds did not find a replacement he was willing to use, so [he wrote one](https://about.gitlab.com/blog/celebrating-gits-20th-anniversary-with-creator-linus-torvalds/). He made Git's [first commit on April 7, 2005](https://github.blog/open-source/git/git-turns-20-a-qa-with-linus-torvalds/), and it was managing the kernel within weeks. Junio Hamano took over as Git's maintainer that summer.

Why should you care, with one sketch and a small dashboard? Because the kernel's needs shaped the tool you're about to use:

- **Changes arrive from others, and someone has to check them.** Git is good at showing exactly what a change does. That is what you need when the "someone else" is a coding agent.
- **People work apart and often offline.** Your computer holds the whole history, not only the latest files. You don't need a server to save or inspect a version.
- **Many experiments happen at once.** Starting a side line of work is quick and cheap.

## Commits: the history

A **repository** (or "repo") is a project folder that Git is tracking, together with its saved history. The history lives in a hidden folder inside it, named `.git`. Delete `.git` and your files remain, but the local history is gone.

A **commit** is one recorded version of the project. Picture a labelled box on a shelf. It holds:

- a **snapshot** of every tracked file as it was, not only the lines you changed
- who made it, and when
- a **message** saying why, such as `Rename Go button to Read`
- a pointer to the commit before it, called its **parent**

(Git stores a file that didn't change only once, so all those snapshots take little room.)

Each commit gets an ID computed from its contents, a long string that you usually see shortened, like `4f2b810`. Change anything in a commit and you get a different ID. When two computers show the same ID, they have the same snapshot and the same history behind it.

Follow the parent pointers and you get a chain. That chain is your history. Here is the environment monitor after three commits, the last of which made a mistake: it reads the sensor every 50 milliseconds instead of every 5,000.

![Commit history, newest at the top. Commit a9c4e21, Speed up polling, has parent 4f2b810, Rename Go button to Read, whose parent is 1c8d044, Save working Go dashboard, the first commit. The label main points at a9c4e21 and HEAD marks main as the current branch.](img/commit-chain.svg)

Two labels sit on top. `main` is the name of this line of work, a **branch**. **`HEAD`** is Git's "you are here" marker: it says which branch you're working on. When you commit, the new box points back to the old one, and `main` moves up to the new box.

A **diff** is the difference between two versions. Git works it out when you ask, by comparing them:

```diff
 button.textContent = "Read";
 refresh();
-setInterval(refresh, 5000);
+setInterval(refresh, 50);
```

A `-` line is in the older version only. A `+` line is in the newer one only. Other lines are unchanged.

## The four places

This is the part that trips people up. Saving a file in your editor does **not** make a commit. Committing does **not** send anything to GitHub. A change travels through four places, and you move it each step of the way.

![Four places, top to bottom. Working folder, the files you edit, holds label Scan. git add copies to the staging area, the draft of the next commit, which holds Check. git commit records that draft in local commits, the history on your Mac, where the latest is Read. git push sends commits to GitHub, a copy online, where the latest is Go. All four can differ at the same time.](img/four-places.svg)

1. **Working folder.** The ordinary files you open and edit. Your editor and your agent change these.
2. **Staging area** (also called the **index**). A draft of your next commit. `git add app.js` copies the file, as it is *right now*, into the draft.
3. **Local commits.** `git commit` records the draft as a new commit on your computer.
4. **GitHub.** `git push` sends your new commits there.

Why is there a draft at all? Suppose you fixed the button label and also fiddled with the timer while testing. You can stage the label fix, leave the experiment out, and make a commit that does one thing. Git can even stage some lines of a file and not others.

The draft is a **copy**, not a bookmark. If you edit `app.js` after `git add`, the draft keeps the older contents until you add the file again. That is why the picture can show `Scan` in your folder and `Check` in the draft.

`git status` tells you where things stand. It lists files that are changed, staged, or **untracked** (new files Git has not been told about). Plain `git diff` shows what is in your folder but not yet staged. `git diff --staged` shows what the next commit would change.

Some files should never be committed: passwords, Wi-Fi keys, logs. List their names in a file called `.gitignore` and Git leaves them alone. This only works for files Git isn't already tracking. A secret that has been committed stays in the history, even if you delete it in a later commit.

One loop, start to finish:

```bash
git status                  # what has changed?
git diff                    # show me the lines
git add app.js              # put this file in the draft
git diff --staged           # check the draft
git commit -m "Rename Go button to Read"
git push                    # send it to GitHub
```

A plain `git push` works after the project has been connected to GitHub. [Lesson 07](../lessons/07.md) walks through that once.

## Branches and merging

You want to add a Fahrenheit button. It might take a few tries, and you don't want a half-built button mixed into the version that works.

A **branch** is a movable name that points at a commit. It is not a second copy of your project, which is why making one is instant. `git switch -c feature/fahrenheit` creates a branch where you are and moves you onto it. New commits move that name forward. `main` stays put.

Meanwhile you can switch back to `main` and add some setup notes. Now the history forks:

![Branching. After the shared commits Save Go and Read label, the history splits. main continues with a commit called Setup notes. The branch feature/fahrenheit has its own commit called Fahrenheit button.](img/branch.svg)

`git switch main` rewrites the files in your working folder to match `main`. The Fahrenheit button disappears from your files, and `git switch feature/fahrenheit` brings it back. It was never lost, because you committed it.

Commit or set aside your edits before switching. Uncommitted edits don't belong to any branch: Git carries them along with you, or refuses to switch if that would overwrite them.

**Merging** brings the work from one branch into another. Go to the branch that should receive it, then name the branch you want:

```bash
git switch main
git merge feature/fahrenheit
```

![Merging. The two lines of work join in a merge commit on main. It has two parents, Setup notes and Fahrenheit button, so main now has both.](img/merge.svg)

Git compares both sides with their last shared commit and combines the changes. The result is a **merge commit** with two parents. If `main` had not moved since you branched, there would be nothing to combine, and Git would by default just slide `main` forward. That is called a **fast-forward**.

If both sides changed the same lines in different ways, Git stops and reports a **merge conflict**. Nothing is broken. It marks both versions in the file and waits for you to choose. You edit the file, stage it and commit. Or you back out with `git merge --abort`.

A merge with no conflict only means the text fitted together. You still need to run the dashboard and check that it works.

## Undoing things

"Undo" means different things depending on how far the change has travelled.

| Where the mistake is | What to do |
| --- | --- |
| Edited, not staged | `git restore app.js` puts back the staged copy. **Your unstaged edits are gone for good.** |
| Staged, not committed | `git restore --staged app.js` takes it out of the draft. Your file is not touched. |
| Committed | `git revert` adds a new commit that applies the opposite change. |

A **revert** does not erase the mistake. It records the fix on top:

![Revert. A new commit, 7d3f109, sits on top of a9c4e21, the commit that sped up polling, and sets the timer back to 5000. Both the mistake and the fix remain in the history.](img/revert.svg)

This is safe even after a push, because anyone who has your old commits can add the new one. You may also meet `git reset`, which moves a branch backwards and can throw work away. Leave it alone until you understand it, especially `git reset --hard`.

The rule behind all of this: **Git can reliably bring back what you committed.** Edits you never committed have no such safety net.

## Git and GitHub

They are two different things.

**Git** is the program on your computer. It records history and needs no account or internet connection. **GitHub** is a website, run by a company, that stores copies of Git repositories and adds tools for working together. Git came out in 2005 and GitHub in 2008. Other services, such as GitLab, do a similar job.

A **remote** is a saved link from your repository to another copy. By convention, the first one is called `origin`.

![Your Mac has Git, your files and a repository with its history, plus origin/main, its note of where GitHub's main was last seen. GitHub has another copy of the repository plus web pages, issues and pull requests. push sends commits from your Mac to GitHub. fetch or pull gets commits from GitHub.](img/git-github.svg)

- **Push** sends your new commits to the remote.
- **Fetch** downloads new commits without changing your working files.
- **Pull** fetches, then brings those commits into your current branch. It can meet a merge conflict.
- **Clone** makes a new copy of a repository, history included, on a computer that doesn't have it yet.

Nothing syncs by itself. If GitHub has commits you don't have, it rejects your push until you bring them in. If you haven't pushed, your work exists only on your computer, and a dead disk takes it with it.

A **pull request** is a GitHub page that proposes merging one branch into another. People can read the diff and discuss it before it goes into `main`. It is GitHub's feature, not Git's. After you merge one on GitHub, run `git pull` on `main` to get the result onto your computer.

## Working with an agent

When you copy from a chat, you are the gatekeeper: nothing changes until you paste. An agent such as Codex edits your files directly, sometimes several at once, and can run commands. You need a way to see what it did. Git gives you one.

1. **Save a known good version first.** Check that the dashboard works, then commit. `git status` should say the working tree is clean. Now every later change stands out.
2. **Try it on a branch.** `git switch -c feature/fahrenheit` before you ask. If you don't like the result, `main` still has the working version.
3. **Read what changed.** Don't rely on the agent's summary. Run `git status` for new, changed and deleted files, and `git diff` for the lines. Plain `git diff` leaves out new untracked files, so open those too. If the agent has staged or committed, compare against your good commit instead: `git diff 4f2b810`.
4. **Test, then commit.** Small commits mean that undoing one mistake doesn't undo a day of work.
5. **Undo with care.** Discard the edits you don't want, or revert the commit that broke things.

Ask for a change like this, and the diff is how you check the answer:

> Add a Fahrenheit button. Change only `app.js`. Don't commit or push. Then show me the diff.

Know what Git does **not** cover:

- It can't reverse things that happened outside your files: a program installed, a database row deleted, firmware uploaded to a board, a message sent.
- It doesn't protect untracked or ignored files.
- A branch is not a separate folder or a sandbox. An agent on a branch can still touch anything it has permission to touch.
- An agent can run Git commands too. Read any command before you approve it, above all ones containing `reset`, `restore`, `clean` or `--force`.

## The words, in one place

Don't memorize these. Come back when a word stops you.

### Things

| Word | In the monitor project |
| --- | --- |
| Repository | The monitor folder and its saved history. |
| Working folder | The `app.js` you have open. |
| Staging area (index) | The draft of the next commit. |
| Commit | `Rename Go button to Read`: a snapshot, with a message and a parent. |
| Branch | `main`, or `feature/fahrenheit`: a name that points at a commit. |
| HEAD | "You are here": usually the branch you're on. |
| Remote | `origin`, the link to your copy on GitHub. |
| Pull request | A proposal on GitHub to merge the Fahrenheit branch. |

### Actions

| Command | What you're saying |
| --- | --- |
| `git init` | Start tracking this folder. |
| `git clone` | Copy that repository here. |
| `git status` | Where do things stand? |
| `git diff` | Show me the changed lines. |
| `git add` | Put this version in the draft. |
| `git commit` | Record the draft. |
| `git log` | Show me the history. |
| `git switch` | Move to another branch. |
| `git merge` | Bring that branch's work into this one. |
| `git restore` | Put this file back (can discard edits). |
| `git revert` | Make a new commit that undoes an old one. |
| `git push` | Send my commits. |
| `git fetch` | Get new commits, but leave my files alone. |
| `git pull` | Get new commits and bring them into my branch. |

## Check your picture

Answer out loud before you open the key.

1. You change the label, save the file and run `git push`. Does GitHub show the new label?
2. You run `git add app.js`, then edit the file again and commit. Which version is in the commit?
3. An agent's change broke the timer, and you have already committed and pushed it. How do you get the timer back without rewriting history?

<details>
<summary>Answers — open after you try</summary>

1. No. Push sends commits, and you haven't made one.
2. The version you staged. The later edit is still waiting in your working folder.
3. Use `git revert` on the bad commit, check the result, then push the new commit.

</details>

That's the foundation. Now go back to [Lesson 02](../lessons/02.md#save-the-fix-and-send-it-to-github) and try it in the [practice lab](../exercises/02/index.html). Lessons [05](../lessons/05.md) to [08](../lessons/08.md) have you do all of this with your own hands, and [Lesson 18](../lessons/18.md) puts a change on a branch.
