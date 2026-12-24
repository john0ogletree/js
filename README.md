# js.jao.life

The shared scripts for the jao.life sites, served at [js.jao.life](https://js.jao.life).

- `site.js` — the shared page helpers: the Auto/Light/Dark theme switch, copy buttons, share buttons and print buttons. The theme choice is stored in the browser only, under `jao-theme` in local storage, and is never sent anywhere.
- `CNAME` — the custom domain.
- `404.html` — the not-found page for this site, using the shared error page styles from `css.jao.life`.
- `CHANGELOG.md` — notable changes, with Eastern Time blocks.
- `.github/workflows/signal-updates.yml` — checks that a site change comes with a new changelog block, then tells the Updates site to sync.

## Use

Load the shared helpers on every page, in the head after the stylesheet:

```html
<script src="https://js.jao.life/site.js?v=1"></script>
```

Allow the host in the content security policy: `script-src https://js.jao.life`. Pages that load more scripts list each host, such as `https://banner.jao.life` and `https://tip.jao.life`. Raise the version number in the address when a change must show at once. GitHub Pages keeps files in the browser for 10 minutes without it.

Pages with a service worker keep each script in the cache list (`sw.js`). Add the script there too, with the same `?v=` address, so the stored copy matches the page and works with no network, and bump the cache name. The script adds the Auto, Light and Dark buttons to the page footer and handles `[data-copy]`, `[data-share]` and `[data-print]` buttons. With no script the pages still work and follow the device theme.

## Rules

- Write simple scripts with no build step and no packages.
- Keep scripts small and test them on the pages that load them. A shared script runs with the trust of every page that loads it.
- Do not add cookies or tracking. Store choices in the browser only when a page needs them.
- When you change a script, bump its version on each page that loads it, update `CHANGELOG.md` and add the note to the root `CHANGELOG.md`.
- Add a `## YYYY-MM-DD` date and a `### HH:MM ET` block with `- ` bullets for each site change. A push that changes site files without a new block fails the workflow. Keep the text of past entries.
- The workflow needs the `UPDATES_DISPATCH_TOKEN` secret in this repo to update the Updates site at once. Without it, the Updates site picks up the change on its 15-minute schedule.
