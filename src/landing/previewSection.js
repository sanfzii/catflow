window.CatflowLanding = window.CatflowLanding || {};

window.CatflowLanding.renderPreview = function () {
  const roles = [
    {
      label: 'Tampilan Owner / Admin',
      title: 'Ringkasan Bisnis & Tim',
      desc: 'Memantau seluruh leads, funnel konversi, nilai pesanan selesai, dan daftar anggota tim dalam satu tampilan.',
      route: 'dashboard',
    },
    {
      label: 'Tampilan Supervisor / Manager',
      title: 'Pengawasan Pipeline & Follow-up',
      desc: 'Melihat pergerakan prospek per tahap dan memastikan tidak ada jadwal follow-up tim yang tertunda.',
      route: 'pipeline',
    },
    {
      label: 'Tampilan Sales / Agent',
      title: 'Fokus Prospek yang Ditugaskan',
      desc: 'Menambah calon pelanggan baru, memperbarui status prospek, mencatat follow-up, dan memantau pesanan pelanggan sendiri.',
      route: 'leads',
    },
  ];

  return `
    <section id="pratinjau" data-reveal class="py-16 sm:py-24 bg-white border-y border-line">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="max-w-2xl">
            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
              Lihat tampilan aplikasi CATFLOW secara langsung
            </h2>
            <p class="mt-2 text-sm sm:text-base text-ink-600">
              Pilih skenario penggunaan di bawah untuk melihat bagaimana Owner, Supervisor, dan Sales bekerja di dalam prototype CATFLOW.
            </p>
          </div>
          <button
            type="button"
            data-route-demo="dashboard"
            class="h-11 px-5 rounded-full bg-pine-900 hover:bg-forest-900 text-white text-sm font-semibold self-start md:self-auto transition-colors"
          >
            Masuk ke Mode Demo Penuh
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${roles
            .map(
              (r) => `
              <button
                type="button"
                data-route-demo="${r.route}"
                class="cf-card cf-card--canvas text-left p-6 rounded-2xl border"
              >
                <span class="cf-card-accent block text-xs font-semibold text-forest-900">${r.label}</span>
                <h3 class="cf-card-title mt-2 text-base font-bold text-ink-900">${r.title}</h3>
                <p class="cf-card-desc mt-1.5 text-xs text-ink-600 leading-relaxed">${r.desc}</p>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
};
