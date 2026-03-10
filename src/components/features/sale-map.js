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
      // Default to LA area or similar
      mapService.init(mapContainer, [34.0522, -118.2437], 10);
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
      <style>
        @import url("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css");
        :host { display: block; }
        .leaflet-container { height: 100%; width: 100%; border-radius: 0.5rem; }
      </style>
      <div class="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
        <h2 class="text-lg font-semibold mb-3 text-gray-800">Yard Sale Map</h2>
        <div id="map" class="h-[500px] w-full rounded-lg bg-gray-50 border border-gray-200 z-0"></div>
      </div>
    `;
  }
}

customElements.define('lc-sale-map', SaleMap);
