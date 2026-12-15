# 🌍 World Radio Player

A clean and lightweight HTML5 internet radio player featuring a hand-picked collection of high-quality radio stations from around the world.

![World Radio Player](screenshot.png)

## ✨ Features

- 🌍 Curated radio stations
- 🎵 High-quality music streams
- 🔍 Instant search
- ⏯️ Play / Pause controls
- ⏮️ Previous / Next station
- 🔊 Volume control
- 📱 Responsive design
- ⚡ Pure HTML, CSS & JavaScript
- 🚀 No frameworks or dependencies

## 🎼 About

The goal of this project is to build a beautiful collection of carefully selected radio stations focused on quality music rather than commercial playlists.

New stations will continue to be added over time.

### Current Favorites

- 🇬🇷 **Kosmos 93.6** – World Music, Ethnic, Jazz & Alternative
- 🇬🇷 **Best Radio 92.6** – Alternative, Indie & Modern Rock
- 🇬🇷 **Nostos 100.6** – Eclectic, Indie, Electronic & Soul
- 🇺🇸 **SomaFM Heavyweight Reggae** – Roots Reggae, Dub & Ska

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/yourusername/world-radio-player.git
cd world-radio-player
```

Open:

```text
world-radio-player.html
```

No installation required.

Keep `world-radio-player.html`, `style.css`, `stations.js`, and `player.js` in the same directory.

## Project Files

- `world-radio-player.html` — page structure
- `style.css` — all page styles
- `stations.js` — station names, locations, flags, and stream URLs
- `player.js` — rendering, search, and playback controls

## ➕ Adding a Station

Simply add a new object to the `stations` array in `stations.js` (separate objects with commas):

```javascript
{
    "name": "Kosmos 93.6",
    "country": "Athens, Greece",
    "flag": "🇬🇷",
    "stream": "https://radiostreaming.ert.gr/ert-kosmos"
}
```

## 📄 License

Licensed under the [GNU General Public License v3.0](LICENSE) (GPL-3.0-only).

---

Made with ❤️ for people who love discovering great radio stations.
