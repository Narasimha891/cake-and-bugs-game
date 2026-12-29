# Picnic defense

**[Play it here](https://narasimha891.github.io/cake-and-bugs-game/)**

A tower-defense game on a picnic blanket. Bugs march along the crumb trail to your cake; stop them with toothpicks, honey, pepper, corks, chili and a magnifying glass.

![Night feast, wave 10](docs/screenshot.png)

## Play

Open `index.html` in a browser. There is nothing to install or build.

- **Three maps:** Backyard, Beach day and Night feast, which has two trails at once.
- **Three difficulties,** with up to three stars for each map.
- **Six towers,** each with four levels of damage and four of fire rate.
- **Seven bugs,** including caterpillars that burst into ants, ladybugs that heal, and stag beetle bosses.
- **Two powers:** a fly swatter and ice.
- **15 waves,** then endless mode.

Keys: 1 to 6 pick a tower, Q swats, W freezes, N starts the wave, Space pauses, Esc cancels.

Progress and stars are saved in your own browser.

## Change it

The whole game is in `index.html`. Towers, bugs, waves, maps and difficulties are plain tables at the top of the script.

After changing numbers, check the difficulty with simulated players (needs Node and Playwright with Chromium):

    node test/balance.js      # all maps
    node test/balance.js 2    # Night feast only

## Host it

It is a static page, so GitHub Pages can serve it as is: in the repository's settings, open Pages and deploy from the `main` branch, root folder.
