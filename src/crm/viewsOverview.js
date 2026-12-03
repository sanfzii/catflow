// Modul Tampilan Dashboard (Funnel SVG + Follow-up Prioritas) & Sales Analytics
// ======================= VIEW 1: DASHBOARD =======================
      function renderDashboard() {
        const m = computeMetrics();
        const activeLeadCount = m.leads.filter((lead) => lead.status !== 'Lost').length;
        const activeConversionRate = activeLeadCount
          ? (m.convertedLeads / activeLeadCount) * 100
          : 0;
        const priorityFollowUps = m.followUps
          .filter((f) => f.status !== 'Selesai')
          .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))
          .slice(0, 4);

        const highlightStages = ['Contacted', 'Follow-up', 'Interested', 'Converted'];
        return (
          '<section aria-labelledby="dash-heading" class="space-y-6">' +
          // Clean Editorial Header + Quiet Inline Metric Strip (NO 6-box stat wall!)
          '<div class="flex flex-col xl:flex-row xl:items-end justify-between gap-4 pb-1">' +
          '<div>' +
          '<h1 id="dash-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-ink-900">' +
          escapeHtml(state.workspace.businessName) +
          '</h1>' +
          '<p class="text-xs sm:text-sm text-ink-600 mt-0.5">' +
          escapeHtml(getRoleConfig().description) +
          ' Data tersimpan lokal di browser.</p>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs border-t xl:border-t-0 pt-3 xl:pt-0 border-line">' +
          '<button type="button" data-jump-stage="New" class="text-left hover:text-forest-900">' +
          '<span class="text-ink-600 block">Leads Baru</span>' +
          '<span class="text-sm font-bold text-ink-900 tabular-nums">' + m.newLeads + '</span>' +
          '</button>' +
          '<span class="hidden sm:inline-block w-px h-7 bg-line" aria-hidden="true"></span>' +
          '<button type="button" data-nav="orders" class="text-left hover:text-forest-900">' +
          '<span class="text-ink-600 block">Pesanan</span>' +
          '<span class="text-sm font-bold text-ink-900 tabular-nums">' + m.totalOrders + ' <span class="font-normal text-ink-600">(' + m.completedOrdersCount + ' selesai)</span></span>' +
          '</button>' +
          '<span class="hidden sm:inline-block w-px h-7 bg-line" aria-hidden="true"></span>' +
          '<button type="button" data-nav="analytics" class="text-left hover:text-forest-900">' +
          '<span class="text-ink-600 block">Penjualan Demo</span>' +
          '<span class="text-sm font-bold text-forest-900 tabular-nums">' + formatIDR(m.completedRevenue) + '</span>' +
          '</button>' +
          '</div>' +
          '</div>' +

          // Primary Asymmetric Hero Row (8 cols Flowing Funnel + 4 cols Priority Follow-ups)
          '<div class="grid grid-cols-1 xl:grid-cols-12 gap-5">' +
          '<div class="xl:col-span-8 bg-white border border-line rounded-2xl p-5 sm:p-6 flex flex-col justify-between">' +
          '<div class="flex flex-wrap items-baseline justify-between gap-2 mb-4">' +
          '<div>' +
          '<h2 class="text-sm font-semibold text-ink-900">Funnel Prospek Aktif</h2>' +
          '<p class="text-xs text-ink-600 mt-0.5">Persentase prospek yang melaju hingga tiap tahap. Klik tahap untuk menyaring daftar leads.</p>' +
          '</div>' +
          '<div class="flex items-baseline gap-2">' +
          '<span class="text-3xl font-bold text-ink-900 tabular-nums">' + activeLeadCount + ' aktif</span>' +
          '<span class="text-xs font-medium text-forest-900 tabular-nums">' + activeConversionRate.toFixed(1) + '% konversi aktif</span>' +
          '<span class="text-xs text-ink-600 tabular-nums">(' + m.lostLeads + ' lost)</span>' +
          '</div>' +
          '</div>' +
          buildFlowFunnelSvg(m) +
          '</div>' +

          // Right: Priority Follow-ups (Clean unboxed typographic rows, matching reference Priority tasks)
          '<div class="xl:col-span-4 bg-white border border-line rounded-2xl p-5 sm:p-6 flex flex-col">' +
          '<div class="flex items-start justify-between gap-3 mb-4">' +
          '<div>' +
          '<h2 class="text-sm font-semibold text-ink-900">Follow-up Prioritas</h2>' +
          '<div class="mt-1.5 flex items-baseline gap-2">' +
          '<span class="text-3xl font-bold text-ink-900 tabular-nums">' + m.pendingFollowUpTasks + '</span>' +
          '<span class="text-xs text-ink-600">' +
          (m.overdueFollowUpTasks > 0 ? m.overdueFollowUpTasks + ' terlambat' : 'terjadwal aktif') +
          '</span>' +
          '</div>' +
          '</div>' +
          '<button type="button" data-nav="followups" aria-label="Buka semua jadwal follow-up" class="w-10 h-10 rounded-full bg-pine-900 text-white hover:bg-forest-900 flex items-center justify-center shrink-0 transition-colors">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>' +
          '</button>' +
          '</div>' +

          (priorityFollowUps.length === 0
            ? '<div class="flex-1 flex flex-col items-center justify-center text-center py-8">' +
              '<p class="text-sm font-semibold text-ink-900">Tidak ada antrean follow-up</p>' +
              '<p class="text-xs text-ink-600 mt-1">Semua tindak lanjut saat ini sudah selesai.</p>' +
              '<button type="button" data-action="open-followup-modal" class="mt-3 h-10 px-4 rounded-full bg-forest-900 text-white text-xs font-semibold hover:bg-forest-800">Jadwalkan Baru</button>' +
              '</div>'
            : '<ul class="space-y-4 flex-1">' +
              priorityFollowUps
                .map((fu) => {
                  const isOverdue = fu.status === 'Terlambat';
                  const barPct = isOverdue ? 92 : 58;
                  const barColor = isOverdue ? '#991B1B' : '#059669';
                  return (
                    '<li class="group">' +
                    '<div class="flex items-center justify-between gap-2">' +
                    '<button type="button" data-open-drawer="' + escapeHtml(fu.leadId) + '" class="text-left text-[13.5px] font-semibold text-ink-900 hover:text-forest-900 truncate">' +
                    escapeHtml(fu.leadName) +
                    '</button>' +
                    '<div class="flex items-center gap-2 shrink-0">' +
                    '<span class="text-[11px] tabular-nums ' + (isOverdue ? 'text-[#991B1B] font-semibold' : 'text-ink-600') + '">' +
                    escapeHtml(formatDateID(fu.dueDate)) +
                    '</span>' +
                    '<button type="button" data-complete-fu="' + escapeHtml(fu.id) + '" aria-label="Tandai selesai follow-up ' + escapeHtml(fu.leadName) + '" class="min-w-[28px] min-h-[28px] px-2 rounded-full border border-line text-[11px] font-medium text-ink-600 hover:border-forest-600 hover:text-forest-900 hover:bg-forest-50">Selesai</button>' +
                    '</div>' +
                    '</div>' +
                    '<p class="text-xs text-ink-600 truncate mt-0.5 mb-2">' + escapeHtml(fu.note) + '</p>' +
                    '<div class="w-full h-1.5 rounded-full bg-[#ECEFED] overflow-hidden">' +
                    '<div class="h-full rounded-full" style="width:' + barPct + '%; background-color:' + barColor + '"></div>' +
                    '</div>' +
                    '</li>'
                  );
                })
                .join('') +
              '</ul>') +
          '</div>' +
          '</div>' +

          // Bottom Open-Canvas Pipeline Snapshot (no gray boxes around columns, 1 deliberate dark focal card)
          '<div class="pt-1">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">' +
          highlightStages
            .map((stage) => {
              const items = m.leads.filter((l) => l.status === stage);
              return (
                '<div class="space-y-3">' +
                '<div class="flex items-center justify-between px-0.5">' +
                '<h2 class="text-[17px] font-semibold tracking-tight text-ink-900">' +
                escapeHtml(stage) +
                ' <span class="text-ink-600 font-normal tabular-nums">(' +
                items.length +
                ')</span></h2>' +
                '</div>' +
                (items.length === 0
                  ? '<p class="text-xs text-ink-600 py-4 px-1">Belum ada prospek di tahap ini.</p>'
                  : items
                      .slice(0, 2)
                      .map((lead) => {
                        const pct = { New: 15, Contacted: 35, 'Follow-up': 55, Interested: 78, Converted: 100, Lost: 0 }[lead.status];
                        const fuCount = m.followUps.filter((f) => f.leadId === lead.id).length;
                        return (
                          '<button type="button" data-open-drawer="' +
                          escapeHtml(lead.id) +
                          '" class="cf-card w-full text-left rounded-2xl p-5 border border-line">' +
                          '<div class="flex items-center justify-between gap-2">' +
                          '<span class="cf-card-title text-[15px] font-bold truncate">' +
                          escapeHtml(lead.name) +
                          '</span>' +
                          '<span class="cf-card-accent text-[11px] font-medium text-ink-600 shrink-0">' +
                          escapeHtml(lead.source) +
                          '</span>' +
                          '</div>' +
                          '<p class="cf-card-desc mt-2 text-xs text-ink-600 leading-relaxed line-clamp-2">' +
                          escapeHtml(lead.notes) +
                          '</p>' +
                          '<div class="mt-4">' +
                          '<div class="flex items-center justify-between text-[11px] mb-1.5"><span class="cf-card-meta text-ink-600">Progres</span><span class="cf-card-progress-value tabular-nums font-semibold text-ink-900">' +
                          pct +
                          '%</span></div>' +
                          '<div class="cf-card-track w-full h-1.5 rounded-full bg-[#ECEFED] overflow-hidden">' +
                          '<div class="cf-card-progress-bar h-full rounded-full bg-forest-600" style="width:' +
                          pct +
                          '%"></div>' +
                          '</div>' +
                          '</div>' +
                          '<div class="mt-4 flex items-center justify-between text-[11px]">' +
                          '<span class="inline-flex items-center gap-2">' +
                          '<span class="cf-card-avatar w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center bg-canvas text-forest-900" aria-hidden="true">' +
                          escapeHtml(getInitials(lead.sales)) +
                          '</span>' +
                          '<span class="cf-card-meta text-ink-600">' +
                          escapeHtml(lead.sales.split(' ')[0]) +
                          '</span>' +
                          '</span>' +
                          '<span class="cf-card-meta tabular-nums text-ink-600">' +
                          fuCount +
                          ' follow-up</span>' +
                          '</div>' +
                          '</button>'
                        );
                      })
                      .join('')) +
                '</div>'
              );
            })
            .join('') +
          '</div>' +
          '</div>' +
          '</section>'
        );
      }

      

// ======================= VIEW 6: SALES ANALYTICS =======================
      function renderAnalyticsView() {
        const m = computeMetrics();
        const salesNames = Array.from(new Set(m.leads.map((l) => l.sales).concat(m.orders.map((o) => o.sales))));
        const teamPerf = salesNames.map((name) => {
          const sLeads = m.leads.filter((l) => l.sales === name);
          const sConv = sLeads.filter((l) => l.status === 'Converted').length;
          const sRate = sLeads.length > 0 ? (sConv / sLeads.length) * 100 : 0;
          const sCompOrders = m.orders.filter((o) => o.sales === name && o.status === 'Completed');
          const sRev = sCompOrders.reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
          return { name, totalLeads: sLeads.length, converted: sConv, rate: sRate, orders: sCompOrders.length, revenue: sRev };
        });

        return (
          '<section aria-labelledby="analytics-heading" class="space-y-6">' +
          '<div>' +
          '<h1 id="analytics-heading" class="text-xl sm:text-2xl font-bold tracking-tight text-ink-900">Sales Analytics</h1>' +
          '<p class="text-xs sm:text-sm text-ink-600 mt-0.5">Seluruh metrik dihitung langsung dari data Leads dan Pesanan pada sesi demo aktif.</p>' +
          '</div>' +

          // Unified 4-column Hairline Summary Bar (replaces 4 separate stat cards)
          '<div class="bg-white border border-line rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-line">' +
          '<div class="p-5"><span class="text-xs text-ink-600">Jumlah Leads</span><p class="mt-1 text-2xl font-bold text-ink-900 tabular-nums">' + m.totalLeads + '</p><span class="text-[11px] text-ink-600">' + m.convertedLeads + ' terkonversi</span></div>' +
          '<div class="p-5"><span class="text-xs text-ink-600">Conversion Rate</span><p class="mt-1 text-2xl font-bold text-forest-900 tabular-nums">' + m.conversionRate.toFixed(1) + '%</p><span class="text-[11px] text-ink-600">Converted / Total Leads</span></div>' +
          '<div class="p-5"><span class="text-xs text-ink-600">Total Pesanan Selesai</span><p class="mt-1 text-2xl font-bold text-ink-900 tabular-nums">' + formatIDR(m.completedRevenue) + '</p><span class="text-[11px] text-ink-600">' + m.completedOrdersCount + ' pesanan Completed</span></div>' +
          '<div class="p-5"><span class="text-xs text-ink-600">Rata-rata Pesanan</span><p class="mt-1 text-2xl font-bold text-ink-900 tabular-nums">' + formatIDR(Math.round(m.avgCompletedOrder)) + '</p><span class="text-[11px] text-ink-600">Nilai rata-rata Completed</span></div>' +
          '</div>' +

          // Two Purposeful Charts with Cohesive Forest/Emerald/Neutral Palette
          '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
          '<div class="bg-white border border-line rounded-2xl p-5 sm:p-6">' +
          '<h2 class="text-sm font-bold text-ink-900">Kanal mana yang paling banyak menghasilkan leads dan konversi?</h2>' +
          '<p class="text-xs text-ink-600 mt-0.5 mb-4">Jumlah leads masuk dibandingkan dengan leads berstatus Converted per kanal.</p>' +
          '<div class="relative h-64"><canvas id="chart-channel-perf" aria-label="Grafik performa kanal leads"></canvas></div>' +
          '</div>' +
          '<div class="bg-white border border-line rounded-2xl p-5 sm:p-6">' +
          '<h2 class="text-sm font-bold text-ink-900">Bagaimana komposisi nilai pesanan berdasarkan status?</h2>' +
          '<p class="text-xs text-ink-600 mt-0.5 mb-4">Akumulasi nilai pesanan demo (Rupiah) pada tiap status.</p>' +
          '<div class="relative h-64"><canvas id="chart-order-value" aria-label="Grafik nilai pesanan per status"></canvas></div>' +
          '</div>' +
          '</div>' +

          // Sales Team Performance Sheet
          '<div class="bg-white border border-line rounded-2xl overflow-hidden">' +
          '<div class="px-5 py-4 border-b border-line">' +
          '<h2 class="text-sm font-bold text-ink-900">Ringkasan Performa Tim Sales</h2>' +
          '</div>' +
          '<div class="overflow-x-auto">' +
          '<table class="w-full text-left border-collapse">' +
          '<thead class="border-b border-line text-[11px] font-semibold uppercase tracking-wider text-ink-600">' +
          '<tr>' +
          '<th class="py-3 px-5">Nama Sales</th>' +
          '<th class="py-3 px-4">Total Leads</th>' +
          '<th class="py-3 px-4">Terkonversi</th>' +
          '<th class="py-3 px-4">Conversion Rate</th>' +
          '<th class="py-3 px-4">Pesanan Selesai</th>' +
          '<th class="py-3 px-5 text-right">Nilai Penjualan Demo</th>' +
          '</tr>' +
          '</thead>' +
          '<tbody class="divide-y divide-line text-sm">' +
          teamPerf
            .map(
              (row) =>
                '<tr>' +
                '<td class="py-3.5 px-5 font-semibold text-ink-900">' + escapeHtml(row.name) + '</td>' +
                '<td class="py-3.5 px-4 tabular-nums">' + row.totalLeads + '</td>' +
                '<td class="py-3.5 px-4 tabular-nums">' + row.converted + '</td>' +
                '<td class="py-3.5 px-4 tabular-nums font-semibold text-forest-900">' + row.rate.toFixed(1) + '%</td>' +
                '<td class="py-3.5 px-4 tabular-nums">' + row.orders + '</td>' +
                '<td class="py-3.5 px-5 text-right font-semibold text-ink-900 tabular-nums">' + formatIDR(row.revenue) + '</td>' +
                '</tr>'
            )
            .join('') +
          '</tbody>' +
          '</table>' +
          '</div>' +
          '</div>' +
          '</section>'
        );
      }

      function mountAnalyticsCharts() {
        if (typeof window.Chart === 'undefined') return;
        const m = computeMetrics();

        const chCanvas = document.getElementById('chart-channel-perf');
        if (chCanvas) {
          const totalBySource = SOURCES.map((s) => m.leads.filter((l) => l.source === s).length);
          const convBySource = SOURCES.map((s) => m.leads.filter((l) => l.source === s && l.status === 'Converted').length);

          chartInstances.push(
            new window.Chart(chCanvas, {
              type: 'bar',
              data: {
                labels: SOURCES,
                datasets: [
                  {
                    label: 'Total Leads',
                    data: totalBySource,
                    backgroundColor: '#A7F3D0',
                    borderRadius: 6,
                    barPercentage: 0.72,
                  },
                  {
                    label: 'Converted',
                    data: convBySource,
                    backgroundColor: '#14532D',
                    borderRadius: 6,
                    barPercentage: 0.72,
                  },
                ],
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'bottom', labels: { color: '#111815', boxWidth: 12, font: { family: 'Plus Jakarta Sans', size: 12 } } },
                },
                scales: {
                  y: { beginAtZero: true, ticks: { stepSize: 1, color: '#525D57' }, grid: { color: '#EFF2F0' }, border: { display: false } },
                  x: { ticks: { color: '#111815' }, grid: { display: false }, border: { display: false } },
                },
              },
            })
          );
        }

        const ordCanvas = document.getElementById('chart-order-value');
        if (ordCanvas) {
          const valuesByStatus = ORDER_STATUSES.map((st) =>
            m.orders.filter((o) => o.status === st).reduce((sum, o) => sum + (Number(o.amount) || 0), 0)
          );

          // Disciplined cohesive palette: muted amber, emerald, deep forest, muted neutral slate
          chartInstances.push(
            new window.Chart(ordCanvas, {
              type: 'bar',
              data: {
                labels: ORDER_STATUSES,
                datasets: [
                  {
                    label: 'Nilai Pesanan (Rp)',
                    data: valuesByStatus,
                    backgroundColor: ['#B45309', '#059669', '#14532D', '#9CA3AF'],
                    borderRadius: 6,
                    barThickness: 24,
                  },
                ],
              },
              options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    callbacks: {
                      label: function (ctx) { return formatIDR(ctx.raw); },
                    },
                  },
                },
                scales: {
                  x: {
                    beginAtZero: true,
                    ticks: {
                      color: '#525D57',
                      callback: function (v) { return 'Rp' + (Number(v) / 1000000).toFixed(1) + 'jt'; },
                    },
                    grid: { color: '#EFF2F0' },
                    border: { display: false },
                  },
                  y: { ticks: { color: '#111815' }, grid: { display: false }, border: { display: false } },
                },
              },
            })
          );
        }
      }
