import { LawnCzarComponent } from '../base-component.js';
import { authService } from '../../services/auth.js';

export class AuthOverlay extends LawnCzarComponent {
  constructor() {
    super();
    this.isVisible = false;
    this.isLoading = false;
    this.error = null;
    this.mode = 'login'; // 'login' or 'signup'
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('show-auth', (e) => {
      this.mode = e.detail?.mode || 'login';
      this.isVisible = true;
      this.render();
    });
  }

  close() {
    this.isVisible = false;
    this.error = null;
    this.render();
  }

  async handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const email = fd.get('email');
    const password = fd.get('password');

    try {
      this.isLoading = true;
      this.error = null;
      this.render();

      if (this.mode === 'login') {
        await authService.login(email, password);
      } else {
        await authService.signup(email, password); 
      }
      
      this.close();
    } catch (err) {
      this.error = err.message;
      this.render();
    } finally {
      this.isLoading = false;
    }
  }

  html() {
    if (!this.isVisible) return `<style>:host { display: none; }</style>`;

    return `
      <div class="fixed inset-0 z-[10000] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-gray-900/80 backdrop-blur-md" id="backdrop"></div>
        <div class="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
          <div class="bg-blue-600 p-8 text-white text-center">
            <h2 class="text-3xl font-black tracking-tighter uppercase italic">Lawn Czar</h2>
            <p class="text-blue-100 text-xs font-bold uppercase tracking-widest mt-2">
              ${this.mode === 'login' ? 'Operator Login' : 'Create Account'}
            </p>
          </div>
          
          <form id="auth-form" class="p-8 space-y-4">
            ${this.error ? `
              <div class="bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-widest p-3 rounded-xl border border-red-100 mb-4">
                ${this.error}
              </div>
            ` : ''}

            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 ml-1">Email</label>
              <input type="email" name="email" required placeholder="operator@lawnczar.com" 
                class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all">
            </div>

            <div>
              <label class="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 ml-1">Password</label>
              <input type="password" name="password" required placeholder="••••••••" 
                class="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all">
            </div>

            <button type="submit" ${this.isLoading ? 'disabled' : ''} class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase tracking-wider py-4 rounded-xl text-xs transition-all shadow-lg shadow-blue-600/20 mt-4 flex items-center justify-center">
              ${this.isLoading ? `
                <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ` : (this.mode === 'login' ? 'Sign In' : 'Sign Up')}
            </button>

            <div class="text-center pt-2">
              <button type="button" id="toggle-mode" class="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-blue-600 transition-colors">
                ${this.mode === 'login' ? 'Need an account? Sign up' : 'Already have an account? Sign in'}
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  afterRender() {
    const form = this.$('#auth-form');
    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    const backdrop = this.$('#backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => this.close());
    }

    const toggleBtn = this.$('#toggle-mode');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        this.mode = this.mode === 'login' ? 'signup' : 'login';
        this.error = null;
        this.render();
      });
    }
  }
}

customElements.define('auth-overlay', AuthOverlay);
