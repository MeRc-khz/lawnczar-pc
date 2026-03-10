import { LawnCzarComponent } from '../base-component.js';

export class MainNavigation extends LawnCzarComponent {
  html() {
    return `
      <div class="bg-white p-2 rounded-2xl shadow-lg border border-gray-100 flex flex-row md:flex-col gap-2 overflow-x-auto h-full">
        <button class="flex-1 flex flex-col items-center justify-center p-3 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-all group min-w-[80px]">
          <svg class="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span class="text-[10px] font-bold uppercase tracking-wider">Map</span>
        </button>
        
        <button class="flex-1 flex flex-col items-center justify-center p-3 rounded-xl hover:bg-gray-50 text-gray-500 hover:text-gray-900 transition-all group min-w-[80px]">
          <svg class="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
          <span class="text-[10px] font-bold uppercase tracking-wider">Routes</span>
        </button>

        <button class="flex-1 flex flex-col items-center justify-center p-3 rounded-xl hover:bg-gray-50 text-gray-500 hover:text-gray-900 transition-all group min-w-[80px]">
          <svg class="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
          <span class="text-[10px] font-bold uppercase tracking-wider">Add</span>
        </button>

        <div class="hidden md:block border-t border-gray-100 my-1"></div>

        <button class="flex-1 flex flex-col items-center justify-center p-3 rounded-xl hover:bg-gray-50 text-gray-500 hover:text-gray-900 transition-all group min-w-[80px]">
          <svg class="w-6 h-6 mb-1 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          <span class="text-[10px] font-bold uppercase tracking-wider">Setup</span>
        </button>
      </div>
    `;
  }
}

customElements.define('lc-main-nav', MainNavigation);
