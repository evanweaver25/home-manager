# Home manager

An app for looking after one home or several: who is where, tasks, visits, stock, vehicles, art, cellar, jewelry and people.
It is a web page you add to your phone's Home Screen. It works offline and has no accounts, server or paid services.

## Your information
Everything is saved on the device, in the browser. It is not sent anywhere and does not sync between people or devices.
Settings (top right of Today) has Back up, Restore, Clear everything and Put the sample homes back.
The homes, people and dates that come with the app are made up.

## Putting it online
GitHub, Settings, Pages: Deploy from a branch, `main`, `/docs`.

## Updating
    node build.mjs 1.0.1
Commit and push. Installed copies download the new version in the background and show **Update now**. What people saved is kept.

## What is where
- `src/page.html` how every page looks
- `src/main.js` what every page does
- `src/sample.js` the made-up homes everyone starts with
- `src/draw.js` the line drawings
- `src/store.js` saving, photos and backups
- `src/offline.js`, `src/sw.js` offline copy and updates
- `build.mjs` makes `docs/` (Node only, nothing to install)

## Credits
Sample art: public-domain works from The Metropolitan Museum of Art's Open Access collection.
[Preact](https://preactjs.com) (MIT) and the Jost typeface (SIL Open Font License) are included, with their licenses.
