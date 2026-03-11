import { LawnCzarComponent } from '../base-component.js';
import { mapService } from '../../services/map.js';
import { db, auth } from '../../services/firebase.js';
import { collection, addDoc, serverTimestamp, GeoPoint } from 'firebase/firestore';

export class SaleForm extends LawnCzarComponent {
  constructor() {
    super();
    this.isVisible = false;
    this.isLoading = false;
    this.latlng = null;

    this._handleMapClick = (e) => this.open(e.detail);
    this._handleDragEnd = (e) => this.updateCoordinates(e.detail);
    this._handleEsc = (e) => {
      if (e.key === 'Escape' && this.isVisible) {
        this.close();
      }
    };
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('map-click', this._handleMapClick);
    window.addEventListener('marker-drag-end', this._handleDragEnd);
    window.addEventListener('keydown', this._handleEsc);
  }

  disconnectedCallback() {
    window.removeEventListener('map-click', this._handleMapClick);
    window.removeEventListener('marker-drag-end', this._handleDragEnd);
    window.removeEventListener('keydown', this._handleEsc);
  }

  open(latlng) {
    this.latlng = latlng;
    this.isVisible = true;
    mapService.setTemporaryMarker(latlng, { draggable: true });
    this.render();
  }

  close() {
    this.isVisible = false;
    this.latlng = null;
    mapService.removeTemporaryMarker();
    window.dispatchEvent(new CustomEvent('add-mode-canceled'));
    this.render();
  }

  updateCoordinates(latlng) {
    this.latlng = latlng;
  }

  async handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = {
      title: fd.get('title'),
      description: fd.get('description'),
      icon: fd.get('icon'),
      color: fd.get('color'),
      coordinates: new GeoPoint(this.latlng.lat, this.latlng.lng),
      createdAt: serverTimestamp(),
      createdBy: auth.currentUser?.uid || 'anonymous',
      status: 'active'
    };

    if (!data.title) {
      alert('Title is required');
      return;
    }

    try {
      this.isLoading = true;
      this.render();
      
      let attempt = 0;
      let saved = false;
      while (attempt < 2 && !saved) {
        try {
          await addDoc(collection(db, 'sales'), data);
          saved = true;
        } catch (err) {
          attempt++;
          if (attempt >= 2) throw err;
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }

      window.dispatchEvent(new CustomEvent('sale-saved'));
      this.close();
    } catch (error) {
      console.error('Error saving sale:', error);
      alert('Failed to save sale after retry. Please check your connection and try again.');
    } finally {
      this.isLoading = false;
      this.render();
    }
  }

  html() {
    const hiddenClass = !this.isVisible ? 'hidden' : '';
    const isSaveDisabled = (this.isLoading || !this.latlng) ? 'disabled opacity-50 cursor-not-allowed' : '';
    const saveText = this.isLoading ? `
      <svg class="animate-spin -ml-1 mr-3 h-4 w-4 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Saving...
    ` : 'Save Pin';

    return `
      <div class="${hiddenClass}">
        <div class="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" id="backdrop"></div>
          <div class="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-white/20 animate-in fade-in zoom-in duration-200">
            <div class="bg-blue-600 p-6 text-white">
              <h2 class="text-2xl font-black tracking-tighter uppercase italic">New Estate Sale</h2>
              <p class="text-blue-100 text-xs font-bold uppercase tracking-widest mt-1">Fill in the details below</p>
            </div>
            
            <form id="sale-form" class="p-6 space-y-4">
              <div>
                <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 ml-1">Title (Required)</label>
                <input type="text" name="title" required placeholder="e.g. Multi-Family Yard Sale" 
                  class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all">
              </div>

              <div>
                <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 ml-1">Description</label>
                <textarea name="description" placeholder="e.g. Furniture, tools, and vintage items..." rows="3"
                  class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"></textarea>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 ml-1">Icon</label>
                  <select name="icon" class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm outline-none">
                    <option value="tag">🏷️ Tag</option>
                    <option value="home">🏠 Home</option>
                    <option value="star">⭐ Star</option>
                    <option value="alert">⚠️ Alert</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 ml-1">Color</label>
                  <select name="color" class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm outline-none">
                    <option value="#3b82f6">🔵 Blue</option>
                    <option value="#ef4444">🔴 Red</option>
                    <option value="#10b981">🟢 Green</option>
                    <option value="#f59e0b">🟡 Yellow</option>
                    <option value="#8b5cf6">🟣 Purple</option>
                  </select>
                </div>
              </div>

              <div class="pt-4 flex gap-3">
                <button type="button" id="cancel-btn" ${this.isLoading ? 'disabled' : ''} class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold uppercase tracking-wider py-3 rounded-xl text-xs transition-all ${this.isLoading ? 'opacity-50 cursor-not-allowed' : ''}">
                  Cancel
                </button>
                <button type="submit" ${isSaveDisabled} class="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider py-3 rounded-xl text-xs transition-all shadow-lg shadow-blue-600/20">
                  ${saveText}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  afterRender() {
    const form = this.$('#sale-form');
    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    const cancelBtn = this.$('#cancel-btn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => this.close());
    }

    const backdrop = this.$('#backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => this.close());
    }
  }
}

customElements.define('sale-form', SaleForm);
