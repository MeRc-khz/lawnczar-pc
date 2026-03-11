import L from 'leaflet';

// Fix for default marker icons in Vite/bundlers
if (typeof window !== 'undefined' && L.Icon.Default) {
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  });
}

class MapService {
  static instance = null;
  #map = null;
  #markers = [];
  #tempMarker = null;
  #isAddMode = false;

  constructor() {
    if (MapService.instance) {
      return MapService.instance;
    }
    MapService.instance = this;
  }

  init(element, center = [0, 0], zoom = 2) {
    if (this.#map) {
      this.#map.remove();
    }
    
    // Handle both ID or direct element
    this.#map = L.map(element).setView(center, zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.#map);
    
    // Setup click listener for Add Mode
    this.#map.on('click', (e) => {
      if (this.#isAddMode) {
        window.dispatchEvent(new CustomEvent('map-click', { 
          detail: e.latlng,
          bubbles: true,
          composed: true
        }));
      }
    });

    // Crucial: Call invalidateSize after a short delay to ensure the container 
    // dimensions are correctly recognized in the Shadow DOM.
    setTimeout(() => {
      this.#map.invalidateSize();
    }, 200);

    return this.#map;
  }

  toggleAddMode(enabled) {
    this.#isAddMode = enabled;
    if (this.#map) {
      this.#map.getContainer().style.cursor = enabled ? 'crosshair' : '';
    }
    if (!enabled) {
      this.removeTemporaryMarker();
    }
  }

  setTemporaryMarker(latlng, options = {}) {
    if (!this.#map) return null;

    if (this.#tempMarker) {
      this.#tempMarker.setLatLng(latlng);
    } else {
      this.#tempMarker = L.marker(latlng, {
        draggable: options.draggable || false
      }).addTo(this.#map);

      this.#tempMarker.on('dragend', (e) => {
        window.dispatchEvent(new CustomEvent('marker-drag-end', { detail: e.target.getLatLng() }));
      });
    }

    return this.#tempMarker;
  }

  removeTemporaryMarker() {
    if (this.#tempMarker) {
      this.#tempMarker.remove();
      this.#tempMarker = null;
    }
  }

  addMarker(location) {
    if (!this.#map) return null;
    const { lat, lng, name } = location;
    const marker = L.marker([lat, lng]).addTo(this.#map);
    if (name) {
      marker.bindPopup(name);
    }
    this.#markers.push(marker);
    return marker;
  }

  clearMarkers() {
    this.#markers.forEach(marker => marker.remove());
    this.#markers = [];
  }

  drawRoute(locations) {
    if (!this.#map || locations.length < 2) return null;
    const latlngs = locations.map(loc => [loc.lat, loc.lng]);
    const polyline = L.polyline(latlngs, { color: 'blue' }).addTo(this.#map);
    this.#map.fitBounds(polyline.getBounds());
    return polyline;
  }

  getMap() {
    return this.#map;
  }
}

export const mapService = new MapService();
