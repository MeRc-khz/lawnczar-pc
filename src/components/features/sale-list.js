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
      <div class="p-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 h-full overflow-hidden flex flex-col">
        <div class="flex items-center justify-between mb-4 px-1">
          <div>
            <h2 class="text-sm font-black text-slate-800 uppercase tracking-wider">Active Operations</h2>
            <div class="flex items-center gap-1 mt-0.5">
              <span class="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span class="text-[9px] text-slate-400 font-bold uppercase tracking-tight">System Online</span>
            </div>
          </div>
          <span class="px-3 py-1 bg-slate-100 text-slate-700 text-[10px] font-black uppercase rounded-lg border border-slate-200 shadow-sm">
            ${this.locations.length} Sales
          </span>
        </div>
        <div class="overflow-y-auto flex-1 pr-1 space-y-3 custom-scrollbar">
          ${this.locations.length === 0 ? `
            <div class="flex flex-col items-center justify-center h-full py-10 opacity-40">
              <svg class="w-12 h-12 mb-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
              <div class="text-center text-xs font-bold uppercase tracking-widest text-slate-400 italic">No Active Sectors</div>
            </div>
          ` : this.locations.map(loc => `
            <div class="group p-4 bg-white/50 hover:bg-white hover:shadow-xl hover:-translate-y-0.5 border border-slate-100 hover:border-blue-200 rounded-2xl transition-all duration-300 cursor-pointer">
              <div class="flex justify-between items-start mb-1.5">
                <h3 class="font-black text-slate-800 group-hover:text-blue-600 transition-colors leading-tight">
                  ${loc.name || 'New Listing'}
                </h3>
                <span class="text-[9px] text-slate-300 font-mono tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">${loc.id.substring(0, 6)}</span>
              </div>
              <div class="flex items-start gap-1.5">
                <svg class="w-3.5 h-3.5 mt-0.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <p class="text-[11px] text-slate-500 font-medium leading-relaxed">${loc.address || 'Address unknown'}</p>
              </div>
              ${loc.infoz ? `
                <div class="mt-3 pt-3 border-t border-slate-50">
                  <p class="text-[10px] text-slate-400 line-clamp-2 italic font-serif leading-relaxed">"${loc.infoz}"</p>
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
      <style>
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3b82f6; }
      </style>
    `;
  }
}

customElements.define('lc-sale-list', SaleList);
