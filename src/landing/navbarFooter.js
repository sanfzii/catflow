window.CatflowLanding = window.CatflowLanding || {};

window.CatflowLanding.renderNavbar = function () {
  return `
    <header class="sticky top-0 z-40 bg-canvas/95 border-b border-line">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" aria-label="CATFLOW, kembali ke beranda" class="inline-flex items-center gap-2.5 shrink-0">
          <img src="assets/catflow-mark.png" alt="" aria-hidden="true" class="w-9 h-9 object-contain shrink-0" />
          <span class="text-[18px] font-extrabold tracking-tight text-[#0D130F]">CATFLOW</span>
        </a>

        <nav class="hidden md:flex items-center gap-7 text-sm font-medium text-ink-600" aria-label="Navigasi halaman">
          <a href="#masalah" class="hover:text-ink-900 transition-colors py-2">Masalah</a>
          <a href="#fitur" class="hover:text-ink-900 transition-colors py-2">Fitur</a>
          <a href="#pratinjau" class="hover:text-ink-900 transition-colors py-2">Pratinjau</a>
          <a href="#harga" class="hover:text-ink-900 transition-colors py-2">Harga</a>
          <a href="#faq" class="hover:text-ink-900 transition-colors py-2">FAQ</a>
        </nav>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            data-route-demo="dashboard"
            class="hidden sm:inline-flex items-center justify-center h-11 px-4 rounded-full text-sm font-semibold text-ink-900 hover:bg-white border border-transparent hover:border-line transition-colors"
          >
            Buka Demo
          </button>
          <a
            href="#harga"
            class="inline-flex items-center justify-center h-11 px-5 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold transition-colors"
          >
            Pilih Paket
          </a>
          <button
            id="btn-mobile-nav-open"
            type="button"
            aria-label="Buka menu navigasi"
            aria-expanded="false"
            class="md:hidden h-11 px-3 inline-flex items-center gap-1.5 rounded-full bg-white border border-line text-sm font-medium text-ink-900"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
            <span>Menu</span>
          </button>
        </div>
      </div>

      <div id="mobile-nav-panel" class="hidden md:hidden bg-white border-t border-line px-4 py-4">
        <nav class="flex flex-col gap-1 text-sm font-medium text-ink-900" aria-label="Menu seluler">
          <a href="#masalah" data-close-mobile-nav class="min-h-[44px] px-3 flex items-center rounded-lg hover:bg-canvas">Masalah &amp; Solusi</a>
          <a href="#fitur" data-close-mobile-nav class="min-h-[44px] px-3 flex items-center rounded-lg hover:bg-canvas">Fitur Utama</a>
          <a href="#pratinjau" data-close-mobile-nav class="min-h-[44px] px-3 flex items-center rounded-lg hover:bg-canvas">Pratinjau Produk</a>
          <a href="#harga" data-close-mobile-nav class="min-h-[44px] px-3 flex items-center rounded-lg hover:bg-canvas">Paket Harga</a>
          <a href="#faq" data-close-mobile-nav class="min-h-[44px] px-3 flex items-center rounded-lg hover:bg-canvas">FAQ</a>
          <button
            type="button"
            data-route-demo="dashboard"
            class="mt-2 min-h-[44px] px-4 rounded-full border border-line bg-canvas text-ink-900 font-semibold text-left"
          >
            Buka Demo Interaktif
          </button>
        </nav>
      </div>
    </header>
  `;
};

window.CatflowLanding.renderFooter = function () {
  return `
    <footer data-reveal class="border-t border-line bg-white py-10">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-600">
        <div class="space-y-1">
          <div class="inline-flex items-center gap-2.5">
            <img src="assets/catflow-mark.png" alt="" aria-hidden="true" class="w-8 h-8 object-contain" />
            <p class="text-sm font-extrabold tracking-tight text-[#0D130F]">CATFLOW</p>
          </div>
          <p>Social Commerce Sales Manager. Prototype proyek akademik Kewirausahaan Digital.</p>
        </div>
        <div class="flex flex-wrap items-center gap-5 font-medium">
          <a href="#masalah" class="hover:text-ink-900 py-1">Masalah</a>
          <a href="#fitur" class="hover:text-ink-900 py-1">Fitur</a>
          <a href="#harga" class="hover:text-ink-900 py-1">Harga</a>
          <a href="#faq" class="hover:text-ink-900 py-1">FAQ</a>
          <button type="button" data-route-demo="dashboard" class="text-forest-900 font-semibold hover:underline py-1">
            Demo Aplikasi
          </button>
        </div>
      </div>
    </footer>
  `;
};
