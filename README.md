# 🎄 Code a Card

Welcome to the WCS Code a Card workshop!

This is holiday card that's already built. Your job is to **make it yours** and learn Git along the way: **fork → clone → change → commit → push**.

## The files

| File | What's in it | Edit it? |
|---|---|---|
| `index.html` | The words on your card, marked with ✏️ | ✅ Yes |
| `my-style.css` | Colors, fonts, and sizes | ✅ Yes |
| `card.css` | The card's layout | No |
| `card.js` | Makes it flip open and snow | No (peek if you're curious!) |

---

## 1. Fork it

Click **Fork** (top right of this page) → **Create fork**. You now have your own copy at `github.com/YOUR-USERNAME/code-a-card`.

## 2. Clone your fork

```bash
cd ~
git clone git@github.com:YOUR-USERNAME/code-a-card.git
cd code-a-card
```

Open `index.html` in your browser (double-click it). Click the card to open it!

## 3. Make it yours

- **`index.html`**: change who it's to, the cover, your message, and your name. Look for ✏️.
- **`my-style.css`**: change the colors, fonts, and sizes. There are bonus ideas at the bottom.

Save, then refresh your browser to see the changes.

## 4. Commit and push

```bash
git status                       # see what you changed
git add .                        # stage everything
git commit -m "Make my card"     # save a snapshot
git push origin main             # upload it to your fork
```

Refresh your fork on GitHub. Your changes are there! 🎉

## 5. Sync updates from the workshop repo

We'll add a new feature to this repo during the workshop. Connect to it once:

```bash
git remote add release https://github.com/hansuja-yalavarthi/code-a-card.git
```

Then pull in the update:

```bash
git pull                                       # anything you changed on GitHub.com
git fetch release                              # download the update
git merge release/main -m "Merging release"    # combine it with your card
git push origin main                           # upload it to your fork
```

Check `CHANGELOG.md` to see what's new.

## 6. Send your card 💌

In **your fork**: **Settings → Pages → Branch: `main`, folder `/ (root)` → Save**. After about a minute your card is live at:

`https://YOUR-USERNAME.github.io/code-a-card/`

Send that link to friends and family!

---

## Cheat sheet

| Command | What it does |
|---|---|
| `git clone <url>` | Copy a repo to your laptop |
| `git status` | See what changed |
| `git add .` | Stage your changes |
| `git commit -m "msg"` | Save a snapshot |
| `git push origin main` | Upload to GitHub |
| `git pull` | Download changes from your fork |
| `git fetch release` | Download updates from the workshop repo |
| `git merge release/main` | Combine those updates with your card |

## Stuck?

- **`Permission denied (publickey)`**: your SSH key isn't set up. Run `ssh -T git@github.com` and check the SSH slides.
- **`remote release already exists`**: you already added it. Skip that step.
- **A text editor pops up during merge**: you forgot `-m "Merging release"`. Save and close it (in Vim: type `:wq`, then Enter).
- **Card looks broken**: check that every `<p>` in `index.html` still has its closing `</p>`.
- **Colors didn't change**: make sure each line in `my-style.css` ends with a `;`.
