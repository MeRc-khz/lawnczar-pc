import './components/ui/navbar.js';
import './components/features/sale-map.js';
import './components/features/sale-list.js';
import './components/features/main-navigation.js';

function initApp() {
  const appTemplate = `
    <div id="app-root" class="relative w-screen h-screen overflow-hidden bg-slate-50 font-sans antialiased text-slate-900">
      <!-- Full Screen Map Layer -->
      <div class="absolute inset-0 z-0">
        <lc-sale-map class="w-full h-full"></lc-sale-map>
      </div>
      
      <!-- Overlay UI Layer -->
      <div class="relative z-10 pointer-events-none w-full h-full flex flex-col">
        <!-- Top Navbar Overlay -->
        <header class="pointer-events-auto">
          <lc-navbar></lc-navbar>
        </header>
        
        <!-- Main Content Overlays -->
        <div class="flex-1 relative">
          <!-- Left Sidebar Overlay -->
          <aside class="absolute left-4 top-4 bottom-4 w-20 md:w-24 lg:w-28 pointer-events-auto">
            <lc-main-nav></lc-main-nav>
          </aside>
          
          <!-- Right List Overlay -->
          <section class="absolute right-4 top-4 bottom-4 w-80 lg:w-96 pointer-events-auto hidden md:block">
            <lc-sale-list></lc-sale-list>
          </section>
        </div>
      </div>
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
