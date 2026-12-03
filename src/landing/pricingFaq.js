window.CatflowLanding = window.CatflowLanding || {};

window.CatflowLanding.renderPricing = function () {
  const plans = window.CATFLOW_PLAN_META || {};
  const keys = ['basic', 'pro', 'business'];

  const activeRows = [
    { feature: 'Lead Management (daftar, cari, filter, CRUD demo)', basic: 'Tersedia', pro: 'Tersedia', business: 'Tersedia' },
    { feature: 'Follow-up Tracking (jadwal dan status lokal)', basic: 'Tersedia', pro: 'Tersedia', business: 'Tersedia' },
    { feature: 'Order Tracking (Pending hingga Completed)', basic: 'Tersedia', pro: 'Tersedia', business: 'Tersedia' },
    { feature: 'Sales Pipeline 6 Tahap (papan visual)', basic: 'Ringkas', pro: 'Tersedia penuh', business: 'Tersedia penuh' },
    { feature: 'Sales Dashboard & Funnel Prospek', basic: 'Ringkasan dasar', pro: 'Tersedia penuh', business: 'Tersedia penuh' },
    { feature: 'Sales Analytics & Performa per Sales', basic: 'Ringkasan dasar', pro: 'Analitik kanal', business: 'Kanal & performa tim' },
    { feature: 'Alur Kerja Role (Owner, Supervisor, Sales)', basic: 'Operasional individu', pro: 'Tim kecil', business: 'Multi-role lengkap' },
  ];

  const roadmapRows = [
    { feature: 'Integrasi WhatsApp API resmi secara bertahap', basic: 'Belum termasuk', pro: 'Rencana pengembangan', business: 'Rencana pengembangan' },
    { feature: 'Sinkronisasi akun multi-user & database cloud', basic: 'Rencana pengembangan', pro: 'Rencana pengembangan', business: 'Rencana pengembangan' },
    { feature: 'Batas jumlah pengguna & kapasitas data produksi', basic: 'Belum ditetapkan', pro: 'Belum ditetapkan', business: 'Belum ditetapkan' },
  ];

  return `
    <section id="harga" data-reveal class="py-16 sm:py-24">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="max-w-2xl">
            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
              Pilihan paket CATFLOW
            </h2>
            <p class="mt-2.5 text-sm sm:text-base text-ink-600 leading-relaxed">
              Setiap paket disusun mengikuti skala operasional penjualan online. Pilih paket yang paling sesuai dengan kebutuhan harianmu, lalu lanjutkan ke halaman checkout Mayar.
            </p>
          </div>
          <a
            href="#perbandingan-paket"
            class="h-11 px-5 rounded-full bg-white border border-line hover:border-forest-600 text-xs sm:text-sm font-semibold text-ink-900 inline-flex items-center justify-center self-start md:self-auto transition-colors shrink-0"
          >
            Lihat Perbandingan Paket
          </a>
        </div>

        <!-- Tiga Paket Harga (Mempertahankan desain kartu horizontal yang bersih) -->
        <div class="bg-white border border-line rounded-2xl divide-y divide-line overflow-hidden">
          ${keys
            .map((key) => {
              const p = plans[key];
              if (!p) return '';
              const rowBg = p.primary ? 'bg-forest-50/45' : '';
              const btnClass = p.primary
                ? 'bg-forest-900 hover:bg-forest-800 text-white'
                : 'border border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-white';
              return `
                <div class="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start lg:items-center ${rowBg}">
                  <div class="lg:col-span-5 space-y-2">
                    <div class="flex flex-wrap items-baseline gap-2">
                      <h3 class="text-lg font-bold text-ink-900">${p.name}</h3>
                      <span class="text-xs font-medium text-forest-900">Untuk: ${p.audience}</span>
                    </div>
                    <p class="text-sm text-ink-600 leading-relaxed">${p.description}</p>
                    <ul class="pt-1 space-y-1 text-xs text-ink-600">
                      ${(p.highlights || [])
                        .map(
                          (item) => `
                          <li class="flex items-start gap-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-forest-600 mt-1.5 shrink-0" aria-hidden="true"></span>
                            <span>${item}</span>
                          </li>
                        `
                        )
                        .join('')}
                    </ul>
                  </div>
                  <div class="lg:col-span-3">
                    <p class="text-2xl sm:text-3xl font-bold text-ink-900 tabular-nums">
                      ${p.price}<span class="text-sm font-normal text-ink-600">${p.period}</span>
                    </p>
                    <p class="mt-1 text-xs text-ink-600">${p.note}</p>
                  </div>
                  <div class="lg:col-span-4 lg:text-right">
                    <button
                      type="button"
                      data-mayar-plan="${key}"
                      class="w-full lg:w-auto h-11 px-6 rounded-full text-sm font-semibold transition-colors ${btnClass}"
                    >
                      Lanjut ke Checkout Mayar
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <!-- Tabel Perbandingan Paket -->
        <div id="perbandingan-paket" class="scroll-mt-24 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 class="text-xl font-bold tracking-tight text-ink-900">Perbandingan paket Basic, Pro, dan Business</h3>
              <p class="text-xs sm:text-sm text-ink-600 mt-0.5">
                Perbedaan cakupan alur kerja pada prototype demo saat ini serta fitur yang masih berada pada tahap rencana pengembangan.
              </p>
            </div>
          </div>

          <div class="bg-white border border-line rounded-2xl overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse min-w-[640px]">
                <thead class="bg-canvas border-b border-line text-xs font-semibold text-ink-900">
                  <tr>
                    <th class="py-3.5 px-5 w-[40%]">Cakupan Fitur &amp; Alur Kerja</th>
                    <th class="py-3.5 px-4 w-[20%]">Basic<span class="block font-normal text-ink-600 tabular-nums">Rp29.000/bln</span></th>
                    <th class="py-3.5 px-4 w-[20%] bg-forest-50/60">Pro<span class="block font-normal text-forest-900 tabular-nums">Rp59.000/bln</span></th>
                    <th class="py-3.5 px-4 w-[20%]">Business<span class="block font-normal text-ink-600 tabular-nums">Rp99.000/bln</span></th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-line text-xs sm:text-sm">
                  <tr class="bg-canvas/50">
                    <td colspan="4" class="py-2.5 px-5 text-[11px] font-bold uppercase tracking-wider text-forest-900">
                      Tersedia untuk dicoba di demo CATFLOW saat ini
                    </td>
                  </tr>
                  ${activeRows
                    .map(
                      (r) => `
                      <tr>
                        <td class="py-3.5 px-5 font-medium text-ink-900">${r.feature}</td>
                        <td class="py-3.5 px-4 text-ink-600">${r.basic}</td>
                        <td class="py-3.5 px-4 font-medium text-ink-900 bg-forest-50/35">${r.pro}</td>
                        <td class="py-3.5 px-4 font-medium text-ink-900">${r.business}</td>
                      </tr>
                    `
                    )
                    .join('')}
                  <tr class="bg-canvas/50">
                    <td colspan="4" class="py-2.5 px-5 text-[11px] font-bold uppercase tracking-wider text-ink-600">
                      Konsep &amp; rencana pengembangan (belum aktif di prototype)
                    </td>
                  </tr>
                  ${roadmapRows
                    .map(
                      (r) => `
                      <tr>
                        <td class="py-3.5 px-5 text-ink-600">${r.feature}</td>
                        <td class="py-3.5 px-4 text-ink-600">${r.basic}</td>
                        <td class="py-3.5 px-4 text-ink-600 bg-forest-50/20">${r.pro}</td>
                        <td class="py-3.5 px-4 text-ink-600">${r.business}</td>
                      </tr>
                    `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Pratinjau Pembeda Pro & Business menggunakan SATU demo CATFLOW yang sama -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <button
              type="button"
              data-route-demo="pipeline"
              class="cf-card rounded-2xl border p-5 text-left flex items-start justify-between gap-4"
            >
              <div class="space-y-1">
                <span class="cf-card-accent block text-xs font-semibold text-forest-900">Pratinjau pembeda paket Pro</span>
                <h4 class="cf-card-title text-sm font-bold text-ink-900">Lihat papan Sales Pipeline 6 tahap di demo</h4>
                <p class="cf-card-desc text-xs text-ink-600 leading-relaxed">
                  Buka langsung modul Pipeline pada demo CATFLOW untuk mencoba pemindahan status prospek dari New hingga Converted.
                </p>
              </div>
              <span class="cf-card-btn shrink-0 h-9 px-3.5 rounded-full border border-line bg-canvas text-xs font-semibold text-ink-900 inline-flex items-center">Buka</span>
            </button>

            <button
              type="button"
              data-route-demo="analytics"
              class="cf-card rounded-2xl border p-5 text-left flex items-start justify-between gap-4"
            >
              <div class="space-y-1">
                <span class="cf-card-accent block text-xs font-semibold text-forest-900">Pratinjau pembeda paket Business</span>
                <h4 class="cf-card-title text-sm font-bold text-ink-900">Lihat Sales Analytics &amp; performa tim di demo</h4>
                <p class="cf-card-desc text-xs text-ink-600 leading-relaxed">
                  Buka langsung modul Analitik dan pemilih role (Owner, Supervisor, Sales) pada demo CATFLOW yang sama.
                </p>
              </div>
              <span class="cf-card-btn shrink-0 h-9 px-3.5 rounded-full border border-line bg-canvas text-xs font-semibold text-ink-900 inline-flex items-center">Buka</span>
            </button>
          </div>

          <p class="text-xs text-ink-600">
            Catatan: Seluruh pratinjau di atas membuka satu demo CATFLOW yang sama. Fitur berlabel "Rencana pengembangan" belum aktif pada versi prototype ini, dan batas kuota pengguna atau leads akan ditentukan pada tahap rilis produksi.
          </p>
        </div>
      </div>
    </section>
  `;
};

window.CatflowLanding.renderFaqAndCta = function () {
  const faqs = [
    {
      q: 'Apa itu CATFLOW?',
      a: 'CATFLOW adalah konsep aplikasi CRM Social Commerce untuk membantu penjual online mengelola daftar prospek, tahapan pipeline, jadwal follow-up, status pesanan, dan ringkasan performa penjualan dalam satu tempat.',
      open: true,
    },
    {
      q: 'Siapa yang cocok menggunakan CATFLOW?',
      a: 'Pemilik UMKM, pengelola online shop, reseller, dropshipper, serta tim CS atau sales yang menerima pertanyaan dan pesanan pelanggan setiap hari melalui WhatsApp, Instagram, maupun TikTok.',
      open: false,
    },
    {
      q: 'Apa perbedaan utama paket Basic, Pro, dan Business?',
      a: 'Basic (Rp29.000/bulan) berfokus pada pencatatan prospek, follow-up, dan pesanan bagi penjual individu. Pro (Rp59.000/bulan) ditujukan untuk toko online berkembang yang membutuhkan pemantauan pipeline visual dan analitik kanal. Business (Rp99.000/bulan) ditujukan bagi tim penjualan aktif dengan pembagian peran (Owner, Supervisor, Sales) dan evaluasi performa tim.',
      open: false,
    },
    {
      q: 'Apakah sudah ada batas jumlah pengguna atau jumlah leads pada tiap paket?',
      a: 'Belum. Pada tahap prototype saat ini, belum ada pembatasan angka pengguna atau jumlah leads yang dikunci. Detail kuota kapasitas akan ditetapkan dan diinformasikan secara terbuka saat versi produksi dirilis.',
      open: false,
    },
    {
      q: 'Bagaimana proses pembayaran dan akses produk melalui Mayar?',
      a: 'Setelah memilih paket dan menekan tombol Lanjut ke Checkout Mayar, pengguna akan diarahkan ke halaman checkout resmi Mayar.id yang telah dikonfigurasi. Untuk mencoba alur kerja produk sebelum checkout, demo interaktif CATFLOW dapat diakses langsung di halaman ini.',
      open: false,
    },
    {
      q: 'Apakah CATFLOW sudah tersedia untuk penggunaan produksi?',
      a: 'Belum. Versi saat ini adalah prototype MVP untuk mendemonstrasikan alur kerja CRM CATFLOW menggunakan penyimpanan lokal browser (localStorage). Integrasi WhatsApp API resmi, sinkronisasi marketplace, database cloud, dan sistem multi-user produksi masih berupa rencana pengembangan.',
      open: false,
    },
  ];

  return `
    <section id="faq" data-reveal class="py-16 sm:py-24 bg-white border-t border-line">
      <div class="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
          Pertanyaan yang sering diajukan
        </h2>
        <div class="mt-8 divide-y divide-line border-y border-line">
          ${faqs
            .map(
              (item) => `
              <details class="py-5 group" ${item.open ? 'open' : ''}>
                <summary class="flex items-center justify-between gap-4 text-base font-semibold text-ink-900">
                  <span>${item.q}</span>
                  <svg class="faq-chevron w-5 h-5 text-ink-600 shrink-0 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                </summary>
                <p class="mt-3 text-sm text-ink-600 leading-relaxed">${item.a}</p>
              </details>
            `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section data-reveal class="py-16 sm:py-20 bg-canvas">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="dark-surface bg-pine-900 text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="max-w-xl">
            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Siap merapikan alur penjualan media sosialmu?
            </h2>
            <p class="mt-2.5 text-sm sm:text-base text-[#C8D3CC] leading-relaxed">
              Coba langsung prototype interaktif CATFLOW atau lanjutkan ke pemilihan paket untuk checkout melalui Mayar.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#harga"
              class="h-12 px-6 rounded-full bg-[#10B981] hover:bg-[#059669] text-pine-950 font-bold text-sm inline-flex items-center justify-center transition-colors"
            >
              Lanjut ke Paket Mayar
            </a>
            <button
              type="button"
              data-route-demo="dashboard"
              class="h-12 px-6 rounded-full bg-pine-800 hover:bg-pine-700 text-white font-semibold text-sm inline-flex items-center justify-center transition-colors"
            >
              Buka Demo Interaktif
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
};
