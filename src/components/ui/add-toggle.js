import { LawnCzarComponent } from '../base-component.js';
import { mapService } from '../../services/map.js';

export class AddToggle extends LawnCzarComponent {
  constructor() {
    super();
    this.isActive = false;
    this._handleCanceled = () => {
      if (this.isActive) {
        this.isActive = false;
        mapService.toggleAddMode(false);
        this.render();
      }
    };
    this._handleSaved = () => {
      if (this.isActive) {
        this.isActive = false;
        mapService.toggleAddMode(false);
        this.render();
      }
    };
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('add-mode-canceled', this._handleCanceled);
    window.addEventListener('sale-saved', this._handleSaved);
  }

  disconnectedCallback() {
    window.removeEventListener('add-mode-canceled', this._handleCanceled);
    window.removeEventListener('sale-saved', this._handleSaved);
  }

  html() {
    const activeClass = this.isActive 
      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105' 
      : 'bg-white text-gray-500 hover:text-blue-600 hover:bg-blue-50 border border-gray-100 shadow-sm';
    
    return `
      <button id="toggle-btn" class="w-full flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 group ${activeClass}">
        <div class="relative mb-1">
          <svg class="w-6 h-6 transition-transform duration-300 ${this.isActive ? 'rotate-45 scale-110' : 'group-hover:scale-110'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
          </svg>
        </div>
        <span class="text-[10px] font-black uppercase tracking-widest">${this.isActive ? 'Cancel' : 'Add Sale'}</span>
      </button>
    `;
  }

  afterRender() {
    const btn = this.$('#toggle-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        this.isActive = !this.isActive;
        mapService.toggleAddMode(this.isActive);
        this.render();
      });
    }
  }
}

customElements.define('add-toggle', AddToggle);
