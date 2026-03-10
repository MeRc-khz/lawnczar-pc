import './components/ui/navbar.js';
import './components/features/sale-map.js';
import './components/features/sale-list.js';
import './components/features/main-navigation.js';

function initApp() {
  const appTemplate = `
    <div id="app-root" class="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900">
      <lc-navbar></lc-navbar>
      
      <main class="flex-1 container mx-auto p-4 md:p-6 lg:p-8 flex flex-col md:flex-row gap-6 lg:gap-8">
        <!-- Sidebar/Navigation -->
        <aside class="w-full md:w-24 lg:w-28 shrink-0">
          <lc-main-nav></lc-main-nav>
        </aside>
        
        <!-- Main Content Area -->
        <div class="flex-1 flex flex-col lg:flex-row gap-6 lg:gap-8 min-h-0">
          <!-- Map Section (Grows) -->
          <section class="flex-1 min-w-0">
            <lc-sale-map></lc-sale-map>
          </section>
          
          <!-- List Section (Fixed width on large screens) -->
          <section class="w-full lg:w-96 shrink-0 h-[500px] lg:h-auto">
            <lc-sale-list></lc-sale-list>
          </section>
        </div>
      </main>
      
      <footer class="py-6 px-4 text-center">
        <p class="text-sm text-slate-400 font-medium">
          &copy; 2026 Lawn Czar &bull; Modernized Estate Management
        </p>
      </footer>
    </div>
  `;

  document.body.innerHTML = appTemplate;
}

// Ensure the DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
