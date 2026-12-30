# Changelog

Notable changes to the shared scripts at js.jao.life. Dates and times are Eastern Time (Augusta, Georgia), newest first.

## 2026-12-30

### 15:00 ET

- Update the remaining jao.life code comments to use the GitHub Pages addresses.

### 14:38 ET

- Update the remaining jao.life labels and description text to use the GitHub Pages addresses.

### 13:51 ET

- Move the shared scripts to `https://john0ogletree.github.io/js/`, remove the custom domain and CNAME file, and update README links.

### 09:03 ET

- Restore the theme switch and action button class names used with the regular style sheet.

## 2026-12-29

### 23:11 ET

- Fix the theme switch spacing and button padding so footers keep the old layout.

### 18:00 ET

- Use utility classes and data attributes instead of class names: the theme switch group is marked `data-theme-switch`, the copy/share label is found by `[data-action-label]`, and the switch buttons get the shared button utilities. Update the README and the shared 404 page.

## 2026-12-24

### 18:20 ET

- Move `site.js` here from the `css` repo. The shared page helpers now load from `https://js.jao.life/site.js?v=1` on every page. Update the README.

### 18:10 ET

- Publish js.jao.life: add the `CNAME` for the custom domain, the shared `404.html` not-found page, the README and this changelog.
- Add the `signal-updates` workflow, which requires a new changelog block for each site change and tells the Updates site to sync.
