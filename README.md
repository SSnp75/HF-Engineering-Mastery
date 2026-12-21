# HF Engineering: Complete Mastery Roadmap

A static website for a six-level High Frequency (HF) engineering curriculum covering 3-30 MHz radio. It spans electronics foundations, transmission lines and antennas, filters, receiver and transmitter design, ionospheric propagation, digital HF modems, networks, professional hardware and software, and research methods. Chapters 55-80 extend the core with sounding, standards, direction finding, electrically small antennas, magnetic components, high-power engineering, EMC, security, production, and research methods.

## Coverage

- Six levels with 54 core sections (1-54), each listing every subtopic.
- 26 extended chapters (55-80) with mastery level and priority.
- 20 supporting topics.
- 19 practical projects, 10 engineering disciplines, and reference links.

## Structure

- `index.html`: single-page app shell.
- `js/roadmap-data.js`: all curriculum content as data.
- `js/app.js`: renders the data. Routes use the URL hash: `#/`, `#/level/1` to `#/level/6`, `#/extended`, `#/supporting`, `#/resources`.
- `css/style.css`: layout and styling.

No build step or dependencies are needed.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing content

Edit `js/roadmap-data.js`. Core sections have `no`, `title`, `items`, and an optional `note`. Extended chapters have `no`, `title`, `levels`, `priority`, and `items`.

## Notes

This is a study guide. Verify design values against datasheets, simulation, and measurement. Check the current revision of each standard and regulation before relying on it, and transmit only with authorized equipment and frequencies.
