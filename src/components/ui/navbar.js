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
      <nav class="bg-gray-800 text-white p-4 flex justify-between items-center shadow-lg">
        <div class="flex items-center gap-2">
          <span class="font-bold text-xl tracking-tight">Lawn Czar</span>
        </div>
        <div class="flex items-center gap-4">
          ${this.user ? `
            <span class="hidden md:inline text-sm text-gray-300">${this.user.email}</span>
            <button id="logout-btn" class="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm font-medium transition-colors">
              Logout
            </button>
          ` : `
            <button id="login-btn" class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-sm font-medium transition-colors">
              Login
            </button>
          `}
        </div>
      </nav>
    `;
  }

  afterRender() {
    const logoutBtn = this.$('#logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => authService.logout());
    }
  }
}

customElements.define('lc-navbar', Navbar);
