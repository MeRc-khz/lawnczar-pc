import { LawnCzarComponent } from '../base-component.js';
import { storeService } from '../../services/store.js';

export class SaleList extends LawnCzarComponent {
  constructor() {
    super();
    this.locations = [];
    this.unsubscribe = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribe = storeService.getLocations((locations) => {
      this.locations = locations;
      this.render();
    });
  }

  disconnectedCallback() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  html() {
    return `
      <div class="p-4 bg-white rounded-xl shadow-sm border border-gray-100 h-full overflow-hidden flex flex-col">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-gray-800">Active Sales</h2>
          <span class="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-100">
            ${this.locations.length} total
          </span>
        </div>
        <div class="overflow-y-auto flex-1 pr-2 space-y-3 custom-scrollbar">
          ${this.locations.length === 0 ? `
            <div class="text-center py-10 text-gray-400 italic">No sales found...</div>
          ` : this.locations.map(loc => `
            <div class="group p-3 bg-gray-50 hover:bg-white hover:shadow-md hover:border-blue-200 border border-transparent rounded-xl transition-all duration-200 cursor-pointer">
              <div class="flex justify-between items-start mb-1">
                <h3 class="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  ${loc.name || 'New Listing'}
                </h3>
                <span class="text-[10px] text-gray-400 font-mono">${loc.id.substring(0, 8)}</span>
              </div>
              <p class="text-xs text-gray-600 leading-relaxed">${loc.address || 'Address unknown'}</p>
              ${loc.infoz ? `<p class="text-[11px] mt-2 text-gray-500 line-clamp-1 italic">"${loc.infoz}"</p>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
      <style>
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      </style>
    `;
  }
}

customElements.define('lc-sale-list', SaleList);
