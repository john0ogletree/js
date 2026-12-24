# js.jao.life

The shared scripts for the jao.life sites, served at [js.jao.life](https://js.jao.life).

- `CNAME` — the custom domain.
- `404.html` — the not-found page for this site, using the shared error page styles from `css.jao.life`.
- `CHANGELOG.md` — notable changes, with Eastern Time blocks.
- `.github/workflows/signal-updates.yml` — checks that a site change comes with a new changelog block, then tells the Updates site to sync.

The shared page helpers still load from `https://css.jao.life/site.js`. Add new shared scripts to this repo.

## Use

Load a script on a page:

```html
<script src="https://js.jao.life/NAME.js"></script>
```

Add the version in the address, such as `NAME.js?v=1`, and raise it when a new script must show at once. GitHub Pages keeps files in the browser for 10 minutes without it.

Allow the host in the content security policy: `script-src https://js.jao.life`. Pages that load more scripts list each host, such as `https://banner.jao.life` and `https://tip.jao.life`.

Pages with a service worker keep each script in the cache list (`sw.js`). Add the script there too, so it still works with no network, and bump the cache name.

## Rules

- Write simple scripts with no build step and no packages.
- Keep scripts small and test them on the pages that load them. A shared script runs with the trust of every page that loads it.
- Do not add cookies or tracking. Store choices in the browser only when a page needs them.
- When you change a script, bump its version on each page that loads it, update `CHANGELOG.md` and add the note to the root `CHANGELOG.md`.
- Add a `## YYYY-MM-DD` date and a `### HH:MM ET` block with `- ` bullets for each site change. A push that changes site files without a new block fails the workflow. Keep the text of past entries.
- The workflow needs the `UPDATES_DISPATCH_TOKEN` secret in this repo to update the Updates site at once. Without it, the Updates site picks up the change on its 15-minute schedule.
