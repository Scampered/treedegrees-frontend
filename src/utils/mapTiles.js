// OpenStreetMap's standard tiles need no API key. They are light, so the
// .map-tiles-dark class in index.css darkens them to match the app.
// Usage rules: https://operations.osmfoundation.org/policies/tiles/
const OSM_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'

export const DARK_TILES = {
  url: OSM_URL,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  className: 'map-tiles-dark',
  maxZoom: 19,
}

export const tileUrl = (z, x, y) =>
  OSM_URL.replace('{z}', z).replace('{x}', x).replace('{y}', y)
