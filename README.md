
# TerraIntel - v2 Demo Website

TerraIntel is a tactical demo platform that uses NASA Earth Observation tiles and simple analytics to show how satellites can inform urban planning decisions.

## Files
- index.html - main site
- style.css - styles (dark tactical theme)
- script.js - map + charts logic (Leaflet + Chart.js)
- assets/earth-hero.jpg - hero image
- fetch_nasa_data.py - demo downloader for NASA GIBS tiles
- data/ - folder to store downloaded tiles (empty)

## Run locally
1. Unzip the package.
2. Open index.html in your browser (internet required to load GIBS tiles).
3. Optionally run `python fetch_nasa_data.py` to cache a couple of tiles in `data/`.

## Deploy / Notes
- To deploy on GitHub Pages, push files to a public repo and enable Pages (branch: main, folder: root).
- For production-grade ingestion and KPIs, connect to Google Earth Engine or a server-side pipeline.
