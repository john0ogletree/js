# js.jao.life

The shared helper scripts for the jao.life sites, served at [js.jao.life](https://js.jao.life).

## In plain words

This repo holds small scripts that many jao.life pages use.
A script is a set of instructions for the browser. These scripts add common buttons and save the theme choice.

## Words used here

- **Style sheet:** a file that tells web pages how to look.
- **Cookie:** a small file a website can ask your browser to store so it can remember you later. **Tracking:** tools that follow what you do across sites.
- **Service worker:** a small helper that saves copies of a page and its files in the browser for offline use. The saved files are called a cache (a saved copy).
- **Content security policy:** a safety rule that limits which other sites a page may load scripts from.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.
- **GitHub Pages:** the service that keeps the site files online.

## What is here

- `site.js` — the shared page helpers: the **Auto / Light / Dark** theme switch, copy buttons, share buttons, and print buttons. The theme choice is stored in this browser only, in local storage under `jao-theme`, and is never sent anywhere.
- `CNAME` — the custom domain name.
- `404.html` — the not-found page for this site. It uses the shared error page styles from `css.jao.life`.
- `CHANGELOG.md` — notable changes, with Eastern Time blocks.

## How to use it

Load the shared helpers on the pages that use them, in the head after the style sheet:

```html
<script src="https://js.jao.life/site.js?v=1"></script>
```

Allow `js.jao.life` in the page's content security policy: `script-src https://js.jao.life`.
The content security policy is a safety rule that says which sites a page may load scripts from.
Pages that load more scripts list each site, such as `https://banner.jao.life` and `https://tip.jao.life`.

Raise the version number in the address when a change must show at once. GitHub Pages keeps a saved copy of files in the browser for 10 minutes without it.

Pages with a service worker keep each script in the list of saved files in `sw.js`. Add the script there too, with the same `?v=` address, so the stored copy matches the page and works with no network. Then change the name of the saved copy (the cache name).

The script adds the **Auto**, **Light**, and **Dark** buttons to the page footer, styled with utility classes and marked with `data-theme-switch` and `data-theme-choice`. It also handles `[data-copy]`, `[data-share]`, and `[data-print]` buttons; the text that changes after a copy or share is marked with `data-action-label`.
With no script, the pages still work and follow the device theme.

## Rules for changing these scripts

- Write simple scripts with no build step and no ready-made code packages.
- Keep scripts small and test them on the pages that load them. A shared script runs with the trust of every page that loads it.
- Do not add cookies or tracking. Store choices in the browser only when a page needs them.
- When you change a script, raise its version number on each page that loads it and update `CHANGELOG.md`.
