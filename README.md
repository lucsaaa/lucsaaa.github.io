# The playable portfolio

15+ years of events and campaigns, as a platform game. You run from Budapest to Stavanger and switch on 25 dark stages, one for each picked project.

**[Play it here](https://lucsaaa.github.io)** on a phone or a computer. No time? There is a button for that too, it goes straight to the work.

![Title screen of the game](docs/title.jpg)

## What is inside

- 3 characters to pick from: The Producer runs faster, The Creative Director floats, The Maker jumps higher
- 5 worlds, 25 picked projects, each with its own story, photos and video link where there is one
- 8 golden items about me, hidden in the levels
- Enemies you may know: scope creep, the Friday 16:59 email, the rain forecast, the missing adapter
- A boss called "one small change"
- A gallery of the projects and an About page that works as a CV

![A stage in the game](docs/stage.jpg)

## How it is built

Plain HTML, CSS and JavaScript on a canvas. No framework, no build step, no tracking.

| File | What it does |
| --- | --- |
| `data.js` | All the projects, texts and facts. Edit this one to change the content |
| `game.js` | The game itself: movement, enemies, screens |
| `art.js` | Everything drawn in code: cities, characters, props |
| `audio.js` | The sound, also made in code |
| `img/` | Project photos |

To run it on your own computer, download the folder and open `index.html`.

## Credits

Idea, direction and endless rounds of "no, not like that" by me. Code written with [Claude](https://claude.ai).

Project photos, brand names and logos belong to their owners and are here as references of my work. Please don't reuse them.
