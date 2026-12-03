// Modul Operasional: Lead Management, Lead Pipeline, Follow-up, Order Tracking, & Pengaturan
// ======================= VIEW 2: LEAD MANAGEMENT =======================
      function renderLeadsView() {
        const baseLeads = getVisibleLeads();
        const q = globalSearch.trim().toLowerCase();

        const filtered = baseLeads.filter((l) => {
          const matchStatus = leadStatusFilter === 'Semua' || l.status === leadStatusFilter;
          const matchSource = leadSourceFilter === 'Semua' || l.source === leadSourceFilter;
          const matchQuery =
            !q ||
            l.name.toLowerCase().includes(q) ||
            l.contact.toLowerCase().includes(q) ||
            l.source.toLowerCase().includes(q) ||
            l.sales.toLowerCase().includes(q) ||
            l.notes.toLowerCase().includes(q);
          return matchStatus && matchSource && matchQuery;
        });

        const filterButtons = ['Semua'].concat(STAGES);

        return (
          '<section aria-labelledby="leads-heading" class="space-y-5">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">' +
          '<div>' +
          '<h1 id="leads-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-ink-900">Lead Management</h1>' +
          '<p class="text-xs sm:text-sm text-ink-600 mt-0.5">Klik nama prospek untuk membuka panel detail dan riwayat follow-up.</p>' +
          '</div>' +
          '<div class="flex items-center gap-2">' +
          '<label for="lead-source-select" class="sr-only">Filter sumber leads</label>' +
          '<select id="lead-source-select" class="h-10 px-3.5 rounded-full border border-line bg-white text-xs font-medium text-ink-900">' +
          '<option value="Semua"' + (leadSourceFilter === 'Semua' ? ' selected' : '') + '>Semua Kanal</option>' +
          SOURCES.map(
            (s) => '<option value="' + escapeHtml(s) + '"' + (leadSourceFilter === s ? ' selected' : '') + '>' + escapeHtml(s) + '</option>'
          ).join('') +
          '</select>' +
          '</div>' +
          '</div>' +

          // Quiet Underline/Pill Filter Strip (no heavy box wrapper)
          '<div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter status leads">' +
          filterButtons
            .map((st) => {
              const active = leadStatusFilter === st;
              const count = st === 'Semua' ? baseLeads.length : baseLeads.filter((l) => l.status === st).length;
              return (
                '<button type="button" data-lead-status-filter="' +
                escapeHtml(st) +
                '" aria-pressed="' +
                (active ? 'true' : 'false') +
                '" class="min-h-[38px] px-3.5 rounded-full text-xs font-semibold transition-colors ' +
                (active
                  ? 'bg-pine-900 text-white'
                  : 'bg-white text-ink-600 border border-line hover:text-ink-900 hover:border-forest-600') +
                '">' +
                escapeHtml(st) +
                ' <span class="ml-1 tabular-nums opacity-75">' +
                count +
                '</span></button>'
              );
            })
            .join('') +
          '</div>' +

          (filtered.length === 0
            ? '<div class="bg-white border border-line rounded-2xl p-10 text-center">' +
              '<h2 class="text-base font-bold text-ink-900">' +
              (baseLeads.length === 0 ? 'Belum ada data lead' : 'Tidak ada lead yang cocok dengan filter') +
              '</h2>' +
              '<p class="text-sm text-ink-600 mt-1">' +
              (baseLeads.length === 0
                ? 'Catat calon pelanggan pertama agar proses follow-up lebih teratur.'
                : 'Ubah kata kunci pencarian atau reset filter untuk melihat daftar lengkap.') +
              '</p>' +
              '<div class="mt-4 flex flex-wrap justify-center gap-2">' +
              (baseLeads.length > 0
                ? '<button type="button" data-action="reset-lead-filters" class="h-10 px-4 rounded-full border border-line bg-canvas text-xs font-semibold text-ink-900">Reset Filter</button>'
                : '') +
              '<button type="button" data-action="open-lead-modal" class="h-10 px-4 rounded-full bg-forest-900 text-white text-xs font-semibold">Tambah Lead</button>' +
              '</div>' +
              '</div>'
            : '<div class="hidden md:block bg-white border border-line rounded-2xl overflow-hidden">' +
              '<div class="overflow-x-auto">' +
              '<table class="w-full text-left border-collapse">' +
              '<thead class="border-b border-line text-[11px] font-semibold uppercase tracking-wider text-ink-600">' +
              '<tr>' +
              '<th class="py-3.5 px-5">Calon Pelanggan</th>' +
              '<th class="py-3.5 px-4">Sumber</th>' +
              '<th class="py-3.5 px-4">Status</th>' +
              '<th class="py-3.5 px-4">Sales PIC</th>' +
              '<th class="py-3.5 px-4">Tanggal</th>' +
              '<th class="py-3.5 px-4">Catatan</th>' +
              '<th class="py-3.5 px-5 text-right">Aksi</th>' +
              '</tr>' +
              '</thead>' +
              '<tbody class="divide-y divide-line text-sm">' +
              filtered
                .map(
                  (lead) =>
                    '<tr class="hover:bg-canvas/70 transition-colors">' +
                    '<td class="py-4 px-5 align-top">' +
                    '<button type="button" data-open-drawer="' + escapeHtml(lead.id) + '" class="text-left font-semibold text-ink-900 hover:text-forest-900 block">' +
                    escapeHtml(lead.name) +
                    '</button>' +
                    '<span class="text-xs text-ink-600 tabular-nums">' +
                    escapeHtml(lead.contact) +
                    '</span>' +
                    '</td>' +
                    '<td class="py-4 px-4 align-top text-xs font-medium text-ink-900">' +
                    escapeHtml(lead.source) +
                    '</td>' +
                    '<td class="py-4 px-4 align-top">' +
                    '<div class="inline-flex items-center gap-2">' +
                    '<span class="w-2 h-2 rounded-full shrink-0" style="background-color:' + getStageDotColor(lead.status) + '" aria-hidden="true"></span>' +
                    '<label for="lead-st-' + escapeHtml(lead.id) + '" class="sr-only">Ubah status ' + escapeHtml(lead.name) + '</label>' +
                    '<select id="lead-st-' + escapeHtml(lead.id) + '" data-inline-lead-status="' + escapeHtml(lead.id) + '" class="h-8 pr-2 bg-transparent text-xs font-semibold text-ink-900 rounded focus:bg-canvas">' +
                    STAGES.map(
                      (st) => '<option value="' + escapeHtml(st) + '"' + (lead.status === st ? ' selected' : '') + '>' + escapeHtml(st) + '</option>'
                    ).join('') +
                    '</select>' +
                    '</div>' +
                    '</td>' +
                    '<td class="py-4 px-4 align-top text-xs text-ink-900">' +
                    escapeHtml(lead.sales) +
                    '</td>' +
                    '<td class="py-4 px-4 align-top text-xs text-ink-600 tabular-nums whitespace-nowrap">' +
                    escapeHtml(formatDateID(lead.createdAt)) +
                    '</td>' +
                    '<td class="py-4 px-4 align-top text-xs text-ink-600 max-w-xs leading-relaxed">' +
                    escapeHtml(lead.notes) +
                    '</td>' +
                    '<td class="py-4 px-5 align-top text-right whitespace-nowrap">' +
                    '<div class="inline-flex items-center gap-3 text-xs font-semibold">' +
                    '<button type="button" data-edit-lead="' + escapeHtml(lead.id) + '" class="text-ink-900 hover:text-forest-900 py-1">Edit</button>' +
                    '<button type="button" data-delete-lead="' + escapeHtml(lead.id) + '" class="text-[#991B1B] hover:underline py-1">Hapus</button>' +
                    '</div>' +
                    '</td>' +
                    '</tr>'
                )
                .join('') +
              '</tbody>' +
              '</table>' +
              '</div>' +
              '</div>' +

              // Mobile Clean List (<md)
              '<div class="md:hidden bg-white border border-line rounded-2xl divide-y divide-line">' +
              filtered
                .map(
                  (lead) =>
                    '<article class="p-4 space-y-2.5">' +
                    '<div class="flex items-start justify-between gap-2">' +
                    '<div>' +
                    '<button type="button" data-open-drawer="' + escapeHtml(lead.id) + '" class="text-left text-sm font-bold text-ink-900">' +
                    escapeHtml(lead.name) +
                    '</button>' +
                    '<p class="text-xs text-ink-600 tabular-nums">' +
                    escapeHtml(lead.contact) +
                    ' · ' +
                    escapeHtml(lead.source) +
                    '</p>' +
                    '</div>' +
                    '<span class="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-900">' +
                    '<span class="w-2 h-2 rounded-full" style="background-color:' + getStageDotColor(lead.status) + '" aria-hidden="true"></span>' +
                    escapeHtml(lead.status) +
                    '</span>' +
                    '</div>' +
                    '<p class="text-xs text-ink-600">' + escapeHtml(lead.notes) + '</p>' +
                    '<div class="flex items-center gap-2 pt-1">' +
                    '<select aria-label="Ubah status ' + escapeHtml(lead.name) + '" data-inline-lead-status="' + escapeHtml(lead.id) + '" class="flex-1 h-10 px-3 rounded-lg border border-line bg-canvas text-xs font-semibold text-ink-900">' +
                    STAGES.map(
                      (st) => '<option value="' + escapeHtml(st) + '"' + (lead.status === st ? ' selected' : '') + '>Tahap: ' + escapeHtml(st) + '</option>'
                    ).join('') +
                    '</select>' +
                    '<button type="button" data-edit-lead="' + escapeHtml(lead.id) + '" class="h-10 px-3 rounded-lg border border-line text-xs font-semibold text-ink-900">Edit</button>' +
                    '<button type="button" data-delete-lead="' + escapeHtml(lead.id) + '" class="h-10 px-3 rounded-lg border border-[#FECACA] text-xs font-semibold text-[#991B1B]">Hapus</button>' +
                    '</div>' +
                    '</article>'
                )
                .join('') +
              '</div>') +
          '</section>'
        );
      }

      // ======================= VIEW 3: LEAD PIPELINE =======================
      function renderPipelineView() {
        const leads = getVisibleLeads();
        const q = globalSearch.trim().toLowerCase();
        const filtered = q
          ? leads.filter(
              (l) =>
                l.name.toLowerCase().includes(q) ||
                l.contact.toLowerCase().includes(q) ||
                l.notes.toLowerCase().includes(q)
            )
          : leads;

        return (
          '<section aria-labelledby="pipeline-heading" class="space-y-5">' +
          '<div>' +
          '<h1 id="pipeline-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-ink-900">Lead Pipeline</h1>' +
          '<p class="text-xs sm:text-sm text-ink-600 mt-0.5">Geser kartu antar tahap atau pilih tahap langsung pada kartu untuk memperbarui status prospek.</p>' +
          '</div>' +

          '<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-4">' +
          STAGES.map((stage) => {
            const items = filtered.filter((l) => l.status === stage);
            return (
              '<div data-drop-stage="' + escapeHtml(stage) + '" class="rounded-2xl p-1 flex flex-col min-h-[260px] transition-colors">' +
              '<div class="flex items-center justify-between px-1 pb-3 mb-1">' +
              '<div class="flex items-center gap-2">' +
              '<span class="w-2 h-2 rounded-full" style="background-color:' + getStageDotColor(stage) + '" aria-hidden="true"></span>' +
              '<h2 class="text-sm font-bold text-ink-900">' + escapeHtml(stage) + '</h2>' +
              '</div>' +
              '<span class="text-xs font-semibold text-ink-600 tabular-nums">' + items.length + '</span>' +
              '</div>' +

              '<div class="space-y-3 flex-1">' +
              (items.length === 0
                ? '<div class="py-8 px-3 text-center text-xs text-ink-600 border border-dashed border-[#D3DAD5] rounded-2xl">Kosong</div>'
                : items
                    .map(
                      (lead) =>
                        '<article draggable="true" data-drag-lead="' + escapeHtml(lead.id) + '" class="cf-card border border-line rounded-2xl p-4 space-y-2.5 ' + (lead.id === pipelineEntryLeadId ? 'pipeline-card-enter' : '') + '">' +
                        '<div class="flex items-start justify-between gap-2">' +
                        '<button type="button" data-open-drawer="' + escapeHtml(lead.id) + '" class="cf-card-title text-left text-sm font-bold text-ink-900 leading-snug">' +
                        escapeHtml(lead.name) +
                        '</button>' +
                        '<span class="cf-card-accent text-[11px] font-medium text-ink-600 shrink-0">' +
                        escapeHtml(lead.source) +
                        '</span>' +
                        '</div>' +
                        '<p class="cf-card-desc text-xs text-ink-600 line-clamp-2 leading-relaxed">' +
                        escapeHtml(lead.notes) +
                        '</p>' +
                        '<div class="cf-card-meta text-[11px] text-ink-600 flex items-center justify-between pt-1">' +
                        '<span>' + escapeHtml(lead.sales.split(' ')[0]) + '</span>' +
                        '<span class="tabular-nums">' + escapeHtml(lead.contact) + '</span>' +
                        '</div>' +
                        '<div class="pt-2 border-t border-line">' +
                        '<label for="pipe-move-' + escapeHtml(lead.id) + '" class="sr-only">Pindahkan tahap ' + escapeHtml(lead.name) + '</label>' +
                        '<select id="pipe-move-' + escapeHtml(lead.id) + '" data-inline-lead-status="' + escapeHtml(lead.id) + '" class="w-full h-9 px-2.5 rounded-lg bg-canvas text-xs font-medium text-ink-900">' +
                        STAGES.map(
                          (st) => '<option value="' + escapeHtml(st) + '"' + (lead.status === st ? ' selected' : '') + '>Tahap: ' + escapeHtml(st) + '</option>'
                        ).join('') +
                        '</select>' +
                        '</div>' +
                        '</article>'
                    )
                    .join('')) +
              '</div>' +
              '</div>'
            );
          }).join('') +
          '</div>' +
          '</section>'
        );
      }

      // ======================= VIEW 4: FOLLOW-UP MANAGEMENT =======================
      function renderFollowUpsView() {
        const base = getVisibleFollowUps();
        const q = globalSearch.trim().toLowerCase();
        const filtered = base
          .filter((f) => {
            const matchFilter = followUpFilter === 'Semua' || f.status === followUpFilter;
            const matchQuery =
              !q ||
              f.leadName.toLowerCase().includes(q) ||
              f.note.toLowerCase().includes(q) ||
              f.sales.toLowerCase().includes(q);
            return matchFilter && matchQuery;
          })
          .sort((a, b) => {
            if (a.status === 'Selesai' && b.status !== 'Selesai') return 1;
            if (a.status !== 'Selesai' && b.status === 'Selesai') return -1;
            return String(a.dueDate).localeCompare(String(b.dueDate));
          });

        const overdueCount = base.filter((f) => f.status === 'Terlambat').length;
        const waitingCount = base.filter((f) => f.status === 'Menunggu').length;
        const doneCount = base.filter((f) => f.status === 'Selesai').length;
        const tabs = ['Semua', 'Terlambat', 'Menunggu', 'Selesai'];

        return (
          '<section aria-labelledby="fu-heading" class="space-y-5">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">' +
          '<div>' +
          '<h1 id="fu-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-ink-900">Follow-up</h1>' +
          '<p class="text-xs sm:text-sm text-ink-600 mt-0.5">Kelola antrean tindak lanjut prospek agar tidak ada pesan calon pelanggan yang terlewat.</p>' +
          '</div>' +
          '<button type="button" data-action="open-followup-modal" class="h-10 px-4 rounded-full bg-pine-900 hover:bg-forest-900 text-white text-xs font-semibold self-start sm:self-auto">Jadwalkan Follow-up</button>' +
          '</div>' +

          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
          // Left 8 cols: Single Clean Checklist Sheet (no card-per-row clutter)
          '<div class="lg:col-span-8 space-y-4">' +
          '<div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter status follow-up">' +
          tabs
            .map((t) => {
              const active = followUpFilter === t;
              const count = t === 'Semua' ? base.length : base.filter((f) => f.status === t).length;
              return (
                '<button type="button" data-fu-filter="' + escapeHtml(t) + '" aria-pressed="' + (active ? 'true' : 'false') + '" class="min-h-[38px] px-3.5 rounded-full text-xs font-semibold transition-colors ' +
                (active ? 'bg-pine-900 text-white' : 'bg-white text-ink-600 border border-line hover:text-ink-900') +
                '">' + escapeHtml(t) + ' <span class="ml-1 tabular-nums opacity-75">' + count + '</span></button>'
              );
            })
            .join('') +
          '</div>' +

          (filtered.length === 0
            ? '<div class="bg-white border border-line rounded-2xl p-10 text-center">' +
              '<h2 class="text-base font-bold text-ink-900">Tidak ada jadwal pada kategori ini</h2>' +
              '<p class="text-sm text-ink-600 mt-1">Tambahkan jadwal baru atau pilih status lain.</p>' +
              '<button type="button" data-action="open-followup-modal" class="mt-4 h-10 px-4 rounded-full bg-forest-900 text-white text-xs font-semibold">Jadwalkan Follow-up</button>' +
              '</div>'
            : '<div class="bg-white border border-line rounded-2xl divide-y divide-line">' +
              filtered
                .map((fu) => {
                  const isDone = fu.status === 'Selesai';
                  return (
                    '<article class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ' + (isDone ? 'opacity-70' : '') + '">' +
                    '<div class="space-y-1 min-w-0">' +
                    '<div class="flex flex-wrap items-center gap-2.5">' +
                    '<button type="button" data-open-drawer="' + escapeHtml(fu.leadId) + '" class="text-left text-[15px] font-bold text-ink-900 hover:text-forest-900 ' + (isDone ? 'line-through text-ink-600' : '') + '">' +
                    escapeHtml(fu.leadName) +
                    '</button>' +
                    '<span class="text-xs font-semibold ' + getFollowUpTextClass(fu.status) + '">' +
                    escapeHtml(fu.status) +
                    '</span>' +
                    '</div>' +
                    '<p class="text-xs sm:text-sm text-ink-600 leading-relaxed">' + escapeHtml(fu.note) + '</p>' +
                    '<p class="text-xs text-ink-600 tabular-nums">Jadwal: <strong class="text-ink-900">' +
                    escapeHtml(formatDateID(fu.dueDate)) +
                    '</strong> · PIC: ' +
                    escapeHtml(fu.sales) +
                    '</p>' +
                    '</div>' +
                    '<div class="flex items-center gap-2 shrink-0">' +
                    '<button type="button" data-toggle-fu="' + escapeHtml(fu.id) + '" class="h-10 px-4 rounded-full text-xs font-semibold border transition-colors ' +
                    (isDone
                      ? 'bg-canvas border-line text-ink-900 hover:bg-white'
                      : 'bg-forest-900 border-forest-900 text-white hover:bg-forest-800') +
                    '">' + (isDone ? 'Buka Kembali' : 'Selesai') + '</button>' +
                    '<button type="button" data-delete-fu="' + escapeHtml(fu.id) + '" class="h-10 px-3 rounded-full text-xs font-semibold text-[#991B1B] hover:bg-[#FEE2E2]">Hapus</button>' +
                    '</div>' +
                    '</article>'
                  );
                })
                .join('') +
              '</div>') +
          '</div>' +

          // Right 4 cols: Quiet Summary Rail
          '<aside class="lg:col-span-4 bg-white border border-line rounded-2xl p-5 sm:p-6 space-y-5">' +
          '<h2 class="text-sm font-bold text-ink-900">Ringkasan Antrean</h2>' +
          '<dl class="divide-y divide-line text-sm">' +
          '<div class="py-3 flex items-center justify-between"><dt class="text-ink-600">Terlambat</dt><dd class="font-bold text-[#991B1B] tabular-nums">' + overdueCount + '</dd></div>' +
          '<div class="py-3 flex items-center justify-between"><dt class="text-ink-600">Menunggu</dt><dd class="font-bold text-ink-900 tabular-nums">' + waitingCount + '</dd></div>' +
          '<div class="py-3 flex items-center justify-between"><dt class="text-ink-600">Selesai</dt><dd class="font-bold text-forest-900 tabular-nums">' + doneCount + '</dd></div>' +
          '</dl>' +
          '<p class="text-xs text-ink-600 leading-relaxed pt-1 border-t border-line">Pengingat ini berjalan secara lokal untuk keperluan demo dan tidak mengirim notifikasi WhatsApp atau email eksternal.</p>' +
          '</aside>' +
          '</div>' +
          '</section>'
        );
      }

      // ======================= VIEW 5: ORDER TRACKING =======================
      function renderOrdersView() {
        const base = getVisibleOrders();
        const q = globalSearch.trim().toLowerCase();
        const filtered = base.filter((o) => {
          const matchStatus = orderStatusFilter === 'Semua' || o.status === orderStatusFilter;
          const matchQuery =
            !q ||
            o.customerName.toLowerCase().includes(q) ||
            o.product.toLowerCase().includes(q) ||
            o.id.toLowerCase().includes(q) ||
            o.sales.toLowerCase().includes(q);
          return matchStatus && matchQuery;
        });

        const completedTotal = base.filter((o) => o.status === 'Completed').reduce((s, o) => s + (Number(o.amount) || 0), 0);
        const pendingProcCount = base.filter((o) => o.status === 'Pending' || o.status === 'Processing').length;
        const tabs = ['Semua'].concat(ORDER_STATUSES);

        return (
          '<section aria-labelledby="orders-heading" class="space-y-5">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">' +
          '<div>' +
          '<h1 id="orders-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-ink-900">Order Tracking</h1>' +
          '<p class="text-xs sm:text-sm text-ink-600 mt-0.5">Pantau status pesanan pelanggan dari pencatatan hingga selesai.</p>' +
          '</div>' +
          '<button type="button" data-action="open-order-modal" class="h-10 px-4 rounded-full bg-pine-900 hover:bg-forest-900 text-white text-xs font-semibold self-start sm:self-auto">Catat Pesanan Baru</button>' +
          '</div>' +

          // Single Unified Hairline Metric Bar (no 3 separate identical boxes)
          '<div class="bg-white border border-line rounded-2xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">' +
          '<div class="p-4 sm:px-6"><span class="text-xs text-ink-600">Total Pesanan</span><p class="mt-1 text-xl font-bold text-ink-900 tabular-nums">' + base.length + '</p></div>' +
          '<div class="p-4 sm:px-6"><span class="text-xs text-ink-600">Pending &amp; Processing</span><p class="mt-1 text-xl font-bold text-ink-900 tabular-nums">' + pendingProcCount + '</p></div>' +
          '<div class="p-4 sm:px-6"><span class="text-xs text-ink-600">Nilai Pesanan Selesai (Demo)</span><p class="mt-1 text-xl font-bold text-forest-900 tabular-nums">' + formatIDR(completedTotal) + '</p></div>' +
          '</div>' +

          '<div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter status pesanan">' +
          tabs
            .map((st) => {
              const active = orderStatusFilter === st;
              const count = st === 'Semua' ? base.length : base.filter((o) => o.status === st).length;
              return (
                '<button type="button" data-order-filter="' + escapeHtml(st) + '" aria-pressed="' + (active ? 'true' : 'false') + '" class="min-h-[38px] px-3.5 rounded-full text-xs font-semibold transition-colors ' +
                (active ? 'bg-pine-900 text-white' : 'bg-white text-ink-600 border border-line hover:text-ink-900') +
                '">' + escapeHtml(st) + ' <span class="ml-1 tabular-nums opacity-75">' + count + '</span></button>'
              );
            })
            .join('') +
          '</div>' +

          (filtered.length === 0
            ? '<div class="bg-white border border-line rounded-2xl p-10 text-center">' +
              '<h2 class="text-base font-bold text-ink-900">Tidak ada pesanan yang cocok</h2>' +
              '<p class="text-sm text-ink-600 mt-1">Pilih status lain atau catat pesanan demo baru.</p>' +
              '<button type="button" data-action="open-order-modal" class="mt-4 h-10 px-4 rounded-full bg-forest-900 text-white text-xs font-semibold">Catat Pesanan</button>' +
              '</div>'
            : '<div class="hidden md:block bg-white border border-line rounded-2xl overflow-hidden">' +
              '<div class="overflow-x-auto">' +
              '<table class="w-full text-left border-collapse">' +
              '<thead class="border-b border-line text-[11px] font-semibold uppercase tracking-wider text-ink-600">' +
              '<tr>' +
              '<th class="py-3.5 px-5">Pelanggan &amp; ID</th>' +
              '<th class="py-3.5 px-4">Produk</th>' +
              '<th class="py-3.5 px-4">Nilai Pesanan</th>' +
              '<th class="py-3.5 px-4">Tanggal</th>' +
              '<th class="py-3.5 px-4">Sales PIC</th>' +
              '<th class="py-3.5 px-5">Status</th>' +
              '</tr>' +
              '</thead>' +
              '<tbody class="divide-y divide-line text-sm">' +
              filtered
                .map(
                  (ord) =>
                    '<tr class="hover:bg-canvas/70">' +
                    '<td class="py-4 px-5">' +
                    '<div class="font-semibold text-ink-900">' + escapeHtml(ord.customerName) + '</div>' +
                    '<div class="text-xs text-ink-600 tabular-nums">' + escapeHtml(ord.id) + '</div>' +
                    '</td>' +
                    '<td class="py-4 px-4 text-ink-900 text-xs sm:text-sm">' + escapeHtml(ord.product) + '</td>' +
                    '<td class="py-4 px-4 font-semibold text-ink-900 tabular-nums whitespace-nowrap">' + formatIDR(ord.amount) + '</td>' +
                    '<td class="py-4 px-4 text-xs text-ink-600 tabular-nums whitespace-nowrap">' + escapeHtml(formatDateID(ord.date)) + '</td>' +
                    '<td class="py-4 px-4 text-xs text-ink-900">' + escapeHtml(ord.sales) + '</td>' +
                    '<td class="py-4 px-5">' +
                    '<div class="inline-flex items-center gap-2">' +
                    '<span class="w-2 h-2 rounded-full shrink-0" style="background-color:' + getOrderDotColor(ord.status) + '" aria-hidden="true"></span>' +
                    '<label for="ord-st-' + escapeHtml(ord.id) + '" class="sr-only">Ubah status pesanan ' + escapeHtml(ord.id) + '</label>' +
                    '<select id="ord-st-' + escapeHtml(ord.id) + '" data-inline-order-status="' + escapeHtml(ord.id) + '" class="h-8 pr-2 bg-transparent text-xs font-semibold text-ink-900 rounded focus:bg-canvas">' +
                    ORDER_STATUSES.map(
                      (st) => '<option value="' + escapeHtml(st) + '"' + (ord.status === st ? ' selected' : '') + '>' + escapeHtml(st) + '</option>'
                    ).join('') +
                    '</select>' +
                    '</div>' +
                    '</td>' +
                    '</tr>'
                )
                .join('') +
              '</tbody>' +
              '</table>' +
              '</div>' +
              '</div>' +

              '<div class="md:hidden bg-white border border-line rounded-2xl divide-y divide-line">' +
              filtered
                .map(
                  (ord) =>
                    '<article class="p-4 space-y-2">' +
                    '<div class="flex items-start justify-between gap-2">' +
                    '<div>' +
                    '<h2 class="text-sm font-bold text-ink-900">' + escapeHtml(ord.customerName) + '</h2>' +
                    '<p class="text-xs text-ink-600 tabular-nums">' + escapeHtml(ord.id) + ' · ' + escapeHtml(formatDateID(ord.date)) + '</p>' +
                    '</div>' +
                    '<span class="text-sm font-bold text-ink-900 tabular-nums">' + formatIDR(ord.amount) + '</span>' +
                    '</div>' +
                    '<p class="text-xs text-ink-900">' + escapeHtml(ord.product) + '</p>' +
                    '<div class="pt-1 flex items-center justify-between gap-2">' +
                    '<span class="text-xs text-ink-600">PIC: ' + escapeHtml(ord.sales) + '</span>' +
                    '<select aria-label="Status pesanan ' + escapeHtml(ord.id) + '" data-inline-order-status="' + escapeHtml(ord.id) + '" class="h-9 px-2.5 rounded-lg border border-line bg-canvas text-xs font-semibold text-ink-900">' +
                    ORDER_STATUSES.map(
                      (st) => '<option value="' + escapeHtml(st) + '"' + (ord.status === st ? ' selected' : '') + '>' + escapeHtml(st) + '</option>'
                    ).join('') +
                    '</select>' +
                    '</div>' +
                    '</article>'
                )
                .join('') +
              '</div>') +
          '</section>'
        );
      }

      

// ======================= VIEW 7: SETTINGS =======================
      function renderSettingsView() {
        const isOwner = state.role === 'owner';
        return (
          '<section aria-labelledby="settings-heading" class="space-y-6 max-w-5xl">' +
          '<div>' +
          '<h1 id="settings-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-ink-900">Pengaturan</h1>' +
          '<p class="text-xs sm:text-sm text-ink-600 mt-0.5">Konfigurasi workspace demo, anggota tim, dan kontrol penyimpanan lokal.</p>' +
          '</div>' +

          // Single Structured White Sheet with Horizontal Section Dividers (replaces 4 stacked boxes)
          '<div class="bg-white border border-line rounded-2xl divide-y divide-line">' +
          // Section 1: Workspace Profile
          '<form id="form-workspace-profile" class="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">' +
          '<div class="md:col-span-4">' +
          '<h2 class="text-sm font-bold text-ink-900">Profil Bisnis Demo</h2>' +
          '<p class="text-xs text-ink-600 mt-1">Ditampilkan pada header dashboard demo.' + (!isOwner ? ' Hanya Owner yang dapat mengubah.' : '') + '</p>' +
          '</div>' +
          '<div class="md:col-span-8 space-y-4">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
          '<div>' +
          '<label for="ws-name" class="block text-xs font-semibold text-ink-900 mb-1.5">Nama Usaha</label>' +
          '<input id="ws-name" name="businessName" type="text" required value="' + escapeHtml(state.workspace.businessName) + '" ' + (!isOwner ? 'disabled' : '') + ' class="w-full h-11 px-3.5 rounded-lg border border-line text-sm text-ink-900" />' +
          '</div>' +
          '<div>' +
          '<label for="ws-category" class="block text-xs font-semibold text-ink-900 mb-1.5">Kategori Bisnis</label>' +
          '<input id="ws-category" name="category" type="text" required value="' + escapeHtml(state.workspace.category) + '" ' + (!isOwner ? 'disabled' : '') + ' class="w-full h-11 px-3.5 rounded-lg border border-line text-sm text-ink-900" />' +
          '</div>' +
          '</div>' +
          '<div>' +
          '<button type="submit" ' + (!isOwner ? 'disabled' : '') + ' class="h-10 px-5 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold">Simpan Perubahan</button>' +
          '</div>' +
          '</div>' +
          '</form>' +

          // Section 2: Team
          '<div class="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">' +
          '<div class="md:col-span-4">' +
          '<h2 class="text-sm font-bold text-ink-900">Anggota Tim</h2>' +
          '<p class="text-xs text-ink-600 mt-1">Anggota aktif yang tersedia untuk penugasan leads dan laporan performa.</p>' +
          (isOwner
            ? '<button type="button" data-action="open-member-modal" class="mt-3 h-10 px-4 rounded-full border border-line bg-canvas text-xs font-semibold text-ink-900 hover:border-forest-600">Tambah Anggota Sales</button>'
            : '') +
          '</div>' +
          '<div class="md:col-span-8">' +
          '<ul class="divide-y divide-line">' +
          state.team
            .map(
              (m) =>
                '<li class="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">' +
                '<div class="flex items-center gap-3 min-w-0">' +
                '<span class="w-8 h-8 rounded-full bg-canvas text-forest-900 text-xs font-bold flex items-center justify-center shrink-0" aria-hidden="true">' + escapeHtml(m.initials) + '</span>' +
                '<div class="min-w-0">' +
                '<p class="text-sm font-semibold text-ink-900 truncate">' + escapeHtml(m.name) + '</p>' +
                '<p class="text-xs text-ink-600">' + escapeHtml(m.role) + '</p>' +
                '</div>' +
                '</div>' +
                '<span class="text-xs font-medium text-forest-900">Aktif</span>' +
                '</li>'
            )
            .join('') +
          '</ul>' +
          '</div>' +
          '</div>' +

          // Section 3: Pricing Context (Read-only Lean Canvas reference)
          '<div class="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">' +
          '<div class="md:col-span-4">' +
          '<h2 class="text-sm font-bold text-ink-900">Konteks Paket SaaS</h2>' +
          '<p class="text-xs text-ink-600 mt-1">Referensi harga dari Lean Canvas CATFLOW. Sistem langganan dan pembayaran tidak aktif di tahap MVP demo ini.</p>' +
          '</div>' +
          '<div class="md:col-span-8 divide-y divide-line">' +
          PRICING_CONTEXT.map(
            (p) =>
              '<div class="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
              '<div>' +
              '<p class="text-sm font-semibold text-ink-900">' + escapeHtml(p.name) + ' <span class="font-normal text-ink-600">(' + escapeHtml(p.target) + ')</span></p>' +
              '<p class="text-xs text-ink-600 mt-0.5">' + escapeHtml(p.summary) + '</p>' +
              '</div>' +
              '<span class="text-sm font-bold text-forest-900 tabular-nums shrink-0">' + escapeHtml(p.price) + '</span>' +
              '</div>'
          ).join('') +
          '</div>' +
          '</div>' +

          // Section 4: Demo Data Controls
          '<div class="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">' +
          '<div class="md:col-span-4">' +
          '<h2 class="text-sm font-bold text-ink-900">Kontrol Data Demo</h2>' +
          '<p class="text-xs text-ink-600 mt-1">Muat ulang tampilan atau kembalikan seluruh data demo lokal ke kondisi awal.</p>' +
          '</div>' +
          '<div class="md:col-span-8 flex flex-wrap items-center gap-2.5">' +
          '<button type="button" data-action="simulate-reload" class="h-10 px-4 rounded-full border border-line bg-canvas text-xs font-semibold text-ink-900 hover:border-forest-600">Simulasi Muat Ulang</button>' +
          '<button type="button" data-action="confirm-reset-demo" class="h-10 px-4 rounded-full border border-[#FECACA] bg-white text-xs font-semibold text-[#991B1B] hover:bg-[#FEE2E2]">Reset Data Demo</button>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</section>'
        );
      }
