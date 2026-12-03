window.CatflowLanding = window.CatflowLanding || {};

window.CatflowLanding.renderProblemSolution = function () {
  return `
    <section id="masalah" data-reveal class="py-16 sm:py-24 bg-white border-y border-line">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="max-w-2xl mb-12">
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Kenapa pencatatan penjualan di media sosial sering berantakan?
          </h2>
          <p class="mt-3 text-sm sm:text-base text-ink-600 leading-relaxed">
            Ketika pesan calon pembeli masuk dari beberapa kanal setiap hari, catatan manual di chat dan spreadsheet cepat tertumpuk.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 divide-y divide-line border-t border-line">
            <div class="py-5 flex gap-4">
              <span class="text-xs font-bold text-ink-600 tabular-nums pt-0.5">01</span>
              <div>
                <h3 class="text-base font-bold text-ink-900">Lead tersebar di berbagai tempat</h3>
                <p class="mt-1 text-sm text-ink-600 leading-relaxed">
                  Kontak calon pembeli terpisah antara chat WhatsApp, DM Instagram, komentar TikTok, dan catatan pribadi admin.
                </p>
              </div>
            </div>
            <div class="py-5 flex gap-4">
              <span class="text-xs font-bold text-ink-600 tabular-nums pt-0.5">02</span>
              <div>
                <h3 class="text-base font-bold text-ink-900">Follow-up sering terlupakan</h3>
                <p class="mt-1 text-sm text-ink-600 leading-relaxed">
                  Calon pelanggan yang sudah meminta katalog atau menanyakan harga tidak dihubungi kembali tepat waktu.
                </p>
              </div>
            </div>
            <div class="py-5 flex gap-4">
              <span class="text-xs font-bold text-ink-600 tabular-nums pt-0.5">03</span>
              <div>
                <h3 class="text-base font-bold text-ink-900">Status pesanan sulit dipantau</h3>
                <p class="mt-1 text-sm text-ink-600 leading-relaxed">
                  Pesanan yang masih menunggu pembayaran, sedang diproses, atau sudah selesai sulit dicek cepat tanpa membuka banyak riwayat chat.
                </p>
              </div>
            </div>
            <div class="py-5 flex gap-4">
              <span class="text-xs font-bold text-ink-600 tabular-nums pt-0.5">04</span>
              <div>
                <h3 class="text-base font-bold text-ink-900">Aktivitas penjualan sulit dievaluasi</h3>
                <p class="mt-1 text-sm text-ink-600 leading-relaxed">
                  Pemilik usaha kesulitan mengetahui jumlah prospek yang masuk, tingkat konversi, serta performa masing-masing sales.
                </p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 dark-surface bg-pine-900 text-[#F4F7F5] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <p class="text-xs font-semibold text-[#6EE7B7]">Pendekatan CATFLOW</p>
              <h3 class="mt-2 text-xl sm:text-2xl font-bold text-white leading-snug">
                Satu alur kerja dari prospek masuk hingga pesanan selesai.
              </h3>
            </div>

            <ul class="space-y-4 text-sm text-[#D1DBD4]">
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-forest-600 text-white flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
                </span>
                <span>Catat nama, kontak, kanal asal, dan catatan kebutuhan prospek di satu daftar terpusat.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-forest-600 text-white flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
                </span>
                <span>Jadwalkan follow-up per prospek sehingga antrean prioritas langsung terlihat setiap hari.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-forest-600 text-white flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
                </span>
                <span>Perbarui tahap pipeline dan status pesanan secara langsung dari Pending hingga Completed.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-forest-600 text-white flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
                </span>
                <span>Pantau ringkasan konversi, nilai pesanan, dan kontribusi tim sales melalui dashboard analitik.</span>
              </li>
            </ul>

            <div class="pt-2">
              <button
                type="button"
                data-route-demo="dashboard"
                class="h-11 px-5 rounded-full bg-[#10B981] hover:bg-[#059669] text-pine-950 font-bold text-sm transition-colors"
              >
                Lihat Alur Kerja di Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};

window.CatflowLanding.renderFeatures = function () {
  const features = [
    {
      title: 'Lead Management',
      desc: 'Simpan data calon pelanggan lengkap dengan kontak, sumber kanal (WhatsApp, Instagram, TikTok, Website), penanggung jawab sales, dan catatan singkat. Dilengkapi pencarian cepat serta filter status.',
      route: 'leads',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    },
    {
      title: 'Sales Pipeline',
      desc: 'Visualisasikan perjalanan prospek dalam enam tahap jelas: New, Contacted, Follow-up, Interested, Converted, dan Lost. Pindahkan tahap prospek secara langsung saat percakapan berkembang.',
      route: 'pipeline',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="11" rx="1"/><rect x="17" y="4" width="4" height="14" rx="1"/></svg>',
    },
    {
      title: 'Follow-up Tracking',
      desc: 'Catat tanggal tindak lanjut dan rencana aktivitas untuk tiap prospek, pantau antrean yang terlambat atau menunggu, lalu tandai selesai dalam satu klik setelah selesai dihubungi.',
      route: 'followups',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M9 15.5l2 2 4-4"/></svg>',
    },
    {
      title: 'Order Tracking',
      desc: 'Catat produk, nilai pesanan, tanggal, dan status transaksi dari Pending, Processing, Completed, hingga Cancelled sehingga riwayat pesanan tetap tersusun rapi.',
      route: 'orders',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    },
    {
      title: 'Sales Dashboard & Analytics',
      desc: 'Tampilkan funnel konversi prospek, antrean follow-up prioritas, perbandingan kanal asal leads, serta ringkasan nilai penjualan yang terhitung otomatis dari data di dalam aplikasi.',
      route: 'analytics',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 4 3 5-6"/></svg>',
    },
  ];

  return `
    <section id="fitur" data-reveal class="py-16 sm:py-24">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div class="lg:col-span-4 lg:sticky lg:top-24 self-start">
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Fitur utama yang dapat langsung dicoba di demo
          </h2>
          <p class="mt-3 text-sm text-ink-600 leading-relaxed">
            Setiap modul di bawah ini sudah tersedia pada prototype CATFLOW agar calon pengguna dapat merasakan alur kerja sebelum produk penuh dirilis.
          </p>
        </div>

        <div class="lg:col-span-8 space-y-3">
          ${features
            .map(
              (f) => `
              <article class="cf-card rounded-2xl border p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div class="flex items-start gap-4 min-w-0">
                  <span class="cf-card-icon text-forest-900 mt-0.5 shrink-0">${f.icon}</span>
                  <div class="space-y-1.5 min-w-0">
                    <h3 class="cf-card-title text-base font-bold text-ink-900">${f.title}</h3>
                    <p class="cf-card-desc text-sm text-ink-600 leading-relaxed">${f.desc}</p>
                  </div>
                </div>
                <button
                  type="button"
                  data-route-demo="${f.route}"
                  class="cf-card-btn shrink-0 h-10 px-4 rounded-full border border-line bg-canvas text-xs font-semibold text-ink-900 self-start"
                >
                  Coba modul
                </button>
              </article>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
};
