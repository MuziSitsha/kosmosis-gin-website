# Kosmosis Gin Website

Premium single-page website concept for Kosmosis Gin.

## Project Structure

- `index.html` - main site file with HTML, CSS, and JavaScript
- `.gitignore` - ignores editor, log, and local environment files
- `LICENSE` - repository license

## Current Site Scope

This version includes:

- Age gate
- Hero section
- About section
- Brand craft section
- Shop section for Ethereal and Ambrosial
- Footer with Instagram, responsible drinking disclaimer, and Johannesburg Distilling Company

This version does not yet include:

- Payment integration
- Cart or checkout
- Newsletter signup
- Extra product pages

## Run Locally

Because this is a static site, you can test it by opening `index.html` directly in your browser.

## GitHub Setup

If you want GitHub to be the main source of truth, use this folder as your local working copy and connect it to a GitHub repository.

```powershell
git init
git add .
git commit -m "Initial Kosmosis site build"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/kosmosis-gin-website.git
git push -u origin main
```

## Normal Workflow

After the repository is connected:

```powershell
git pull
git add .
git commit -m "Describe the change"
git push
```

## Notes

- The age gate stores confirmation in local storage using the key `kosmosis-age-confirmed`.
- The page is currently built as a single-file static site for speed and easy review.