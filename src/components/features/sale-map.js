import { LawnCzarComponent } from '../base-component.js';
import { mapService } from '../../services/map.js';
import { storeService } from '../../services/store.js';

export class SaleMap extends LawnCzarComponent {
  constructor() {
    super();
    this.unsubscribe = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this.initMap();
    this.subscribeToLocations();
  }

  disconnectedCallback() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  initMap() {
    const mapContainer = this.$('#map');
    if (mapContainer) {
      // Initialize map
      const map = mapService.init(mapContainer, [34.0522, -118.2437], 10);
      
      // Use ResizeObserver for more robust dimension detection
      const observer = new ResizeObserver(() => {
        if (map) map.invalidateSize();
      });
      observer.observe(mapContainer);
    }
  }

  subscribeToLocations() {
    this.unsubscribe = storeService.getLocations((locations) => {
      mapService.clearMarkers();
      locations.forEach(loc => {
        if (loc.lat && loc.lng) {
          mapService.addMarker({
            lat: loc.lat,
            lng: loc.lng,
            name: loc.name || loc.address
          });
        }
      });
    });
  }

  html() {
    return `
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>
      <style>
        :host { display: block; height: 100%; width: 100%; }
        #map { background: #f8fafc; height: 100%; width: 100%; }
        .leaflet-container { height: 100%; width: 100%; }
      </style>
      <div id="map" class="z-0"></div>
    `;
  }
}

customElements.define('lc-sale-map', SaleMap);
