import { LawnCzarComponent } from '../base-component.js';
import { authService } from '../../services/auth.js';

export class Navbar extends LawnCzarComponent {
  constructor() {
    super();
    this.user = authService.getCurrentUser();
    authService.onAuthStateChanged(user => {
      this.user = user;
      this.render();
    });
  }

  html() {
    return `
      <nav class="mx-4 mt-4 bg-gray-900/90 backdrop-blur-md text-white px-6 py-3 flex justify-between items-center shadow-2xl rounded-2xl border border-white/10">
        <div class="flex items-center gap-2">
          <span class="font-black text-xl tracking-tighter uppercase italic">Lawn Czar</span>
          <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-2"></div>
        </div>
        <div class="flex items-center gap-4">
          ${this.user ? `
            <div class="flex flex-col items-end mr-2">
              <span class="hidden md:inline text-[10px] text-gray-400 font-bold uppercase tracking-widest">Operator</span>
              <span class="hidden md:inline text-xs text-blue-400 font-medium">${this.user.email}</span>
            </div>
            <button id="logout-btn" class="bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border border-red-500/50 hover:border-red-500">
              Logout
            </button>
          ` : `
            <button id="login-btn" class="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-blue-600/20">
              Login
            </button>
          `}
        </div>
      </nav>
    `;
  }

  afterRender() {
    const loginBtn = this.$('#login-btn');
    if (loginBtn) {
      loginBtn.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('show-auth', { detail: { mode: 'login' } }));
      });
    }

    const logoutBtn = this.$('#logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => authService.logout());
    }
  }
}

customElements.define('lc-navbar', Navbar);
