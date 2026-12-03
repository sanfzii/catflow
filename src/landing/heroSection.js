window.CatflowLanding = window.CatflowLanding || {};

window.CatflowLanding.renderHero = function () {
  return `
    <section id="top" data-reveal class="pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="max-w-3xl">
          <h1 class="text-3xl sm:text-5xl font-bold tracking-tight text-ink-900 leading-[1.15]">
            Kelola leads, follow-up, dan pesanan media sosial dalam satu ruang kerja.
          </h1>
          <p class="mt-5 text-base sm:text-lg text-ink-600 leading-relaxed max-w-2xl">
            CATFLOW adalah konsep aplikasi CRM Social Commerce untuk UMKM, online shop, reseller, dan tim penjualan yang ingin merapikan catatan calon pelanggan dari WhatsApp, Instagram, dan TikTok tanpa tercecer di banyak file.
          </p>
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#harga"
              class="h-12 px-6 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
            >
              Lihat Paket CATFLOW
            </a>
            <button
              type="button"
              data-route-demo="dashboard"
              class="h-12 px-6 rounded-full bg-white hover:bg-[#ECEFED] border border-line text-ink-900 text-sm font-semibold inline-flex items-center justify-center transition-colors"
            >
              Coba Demo Interaktif
            </button>
          </div>
          <p class="mt-4 text-xs text-ink-600">
            Saat ini tersedia sebagai prototype demonstrasi berbasis browser dengan data contoh lokal.
          </p>
        </div>

        <div class="mt-10 sm:mt-12 bg-pine-900 rounded-2xl border border-pine-800 overflow-hidden shadow-sm">
          <div class="px-4 py-3 border-b border-pine-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2 text-[#C8D3CC]">
              <span class="w-2 h-2 rounded-full bg-[#34D399]" aria-hidden="true"></span>
              <span class="font-semibold text-white">Pratinjau Langsung: Dashboard CATFLOW MVP</span>
            </div>
            <button
              type="button"
              data-route-demo="dashboard"
              class="text-[#6EE7B7] hover:text-white font-semibold py-1 px-2 rounded"
            >
              Buka layar penuh
            </button>
          </div>
          <div class="relative w-full bg-pine-900 aspect-[16/10] min-h-[340px] sm:min-h-[480px] max-h-[680px]">
            <iframe
              id="hero-demo-frame"
              title="Pratinjau langsung Dashboard CATFLOW"
              width="1280"
              height="760"
              class="w-full h-full border-0 block"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `;
};
