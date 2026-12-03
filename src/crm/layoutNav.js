// Modul Navigasi Sidebar Dark Pine, Role Switcher, & Perhitungan Metrik
const NAV_ITEMS = [
        {
          id: 'dashboard',
          group: 'primary',
          label: 'Dashboard',
          icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1V9.5z"/></svg>',
        },
        {
          id: 'leads',
          group: 'primary',
          label: 'Leads',
          icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        },
        {
          id: 'pipeline',
          group: 'primary',
          label: 'Pipeline',
          icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="11" rx="1"/><rect x="17" y="4" width="4" height="14" rx="1"/></svg>',
        },
        {
          id: 'followups',
          group: 'primary',
          label: 'Follow-up',
          icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M9 15.5l2 2 4-4"/></svg>',
        },
        {
          id: 'orders',
          group: 'primary',
          label: 'Pesanan',
          icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
        },
        {
          id: 'analytics',
          group: 'primary',
          label: 'Analitik',
          icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 4 3 5-6"/></svg>',
        },
        {
          id: 'settings',
          group: 'secondary',
          label: 'Pengaturan',
          icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
        },
      ];

      function destroyCharts() {
        chartInstances.forEach((c) => {
          try { c.destroy(); } catch (e) {}
        });
        chartInstances = [];
      }

      function renderNavigation() {
        const primaryList = document.getElementById('nav-primary-list');
        const secondaryList = document.getElementById('nav-secondary-list');
        const pendingFuCount = getVisibleFollowUps().filter((f) => f.status !== 'Selesai').length;

        const buildItem = (item) => {
          const isActive = currentView === item.id;
          const badge =
            item.id === 'followups' && pendingFuCount > 0
              ? '<span class="sidebar-label ml-auto text-[11px] font-semibold tabular-nums ' +
                (isActive ? 'text-[#6EE7B7]' : 'text-[#9BA9A1]') +
                '">' +
                pendingFuCount +
                '</span>'
              : '';

          return (
            '<li>' +
            '<button type="button" data-nav="' +
            item.id +
            '" aria-current="' +
            (isActive ? 'page' : 'false') +
            '" aria-label="' +
            escapeHtml(item.label) +
            '" title="' +
            escapeHtml(item.label) +
            '" class="w-full min-h-[42px] px-3 rounded-lg flex items-center gap-3 text-[13.5px] transition-colors relative ' +
            (isActive
              ? 'bg-pine-800 text-white font-semibold'
              : 'text-[#B5C1B9] hover:text-white hover:bg-pine-800/50 font-medium') +
            '">' +
            (isActive
              ? '<span class="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r bg-[#34D399]" aria-hidden="true"></span>'
              : '') +
            '<span class="shrink-0 ' +
            (isActive ? 'text-[#6EE7B7]' : 'text-[#9BA9A1]') +
            '">' +
            item.icon +
            '</span>' +
            '<span class="sidebar-label truncate">' +
            escapeHtml(item.label) +
            '</span>' +
            badge +
            '</button>' +
            '</li>'
          );
        };

        primaryList.innerHTML = NAV_ITEMS.filter((i) => i.group === 'primary').map(buildItem).join('');
        secondaryList.innerHTML = NAV_ITEMS.filter((i) => i.group === 'secondary').map(buildItem).join('');

        // Team list
        const teamListEl = document.getElementById('sidebar-team-list');
        const activeTeam = state.team.filter((m) => m.active);
        teamListEl.innerHTML = activeTeam
          .slice(0, 5)
          .map(
            (m) =>
              '<li class="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg">' +
              '<span class="w-7 h-7 rounded-full bg-pine-800 text-[#D1FAE5] text-[11px] font-semibold flex items-center justify-center shrink-0" aria-hidden="true">' +
              escapeHtml(m.initials) +
              '</span>' +
              '<div class="min-w-0">' +
              '<p class="text-xs font-medium text-[#F4F7F5] truncate leading-tight">' +
              escapeHtml(m.name) +
              '</p>' +
              '<p class="text-[11px] text-[#9BA9A1] truncate leading-tight mt-0.5">' +
              escapeHtml(m.role.split(' / ')[0]) +
              '</p>' +
              '</div>' +
              '</li>'
          )
          .join('');

        // Add member button visibility for Owner only
        const addMemberBtn = document.getElementById('btn-sidebar-add-member');
        if (addMemberBtn) {
          addMemberBtn.style.display = state.role === 'owner' ? 'flex' : 'none';
        }

        const rc = getRoleConfig();
        document.getElementById('sidebar-role-avatar').textContent = rc.initials;
        document.getElementById('sidebar-role-select').value = state.role;
        document.getElementById('topbar-role-label').textContent = rc.shortLabel + ': ' + rc.userName.split(' ')[0];
      }

      function computeMetrics() {
        const leads = getVisibleLeads();
        const followUps = getVisibleFollowUps();
        const orders = getVisibleOrders();

        const totalLeads = leads.length;
        const newLeads = leads.filter((l) => l.status === 'New').length;
        const followUpStageLeads = leads.filter((l) => l.status === 'Follow-up').length;
        const pendingFollowUpTasks = followUps.filter((f) => f.status !== 'Selesai').length;
        const overdueFollowUpTasks = followUps.filter((f) => f.status === 'Terlambat').length;
        const convertedLeads = leads.filter((l) => l.status === 'Converted').length;
        const lostLeads = leads.filter((l) => l.status === 'Lost').length;
        const conversionRate = totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0;

        const totalOrders = orders.length;
        const completedOrders = orders.filter((o) => o.status === 'Completed');
        const completedRevenue = completedOrders.reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
        const avgCompletedOrder = completedOrders.length > 0 ? completedRevenue / completedOrders.length : 0;

        return {
          leads,
          followUps,
          orders,
          totalLeads,
          newLeads,
          followUpStageLeads,
          pendingFollowUpTasks,
          overdueFollowUpTasks,
          convertedLeads,
          lostLeads,
          conversionRate,
          totalOrders,
          completedOrdersCount: completedOrders.length,
          completedRevenue,
          avgCompletedOrder,
        };
      }

      // Dynamic horizontal flowing layered SVG funnel (inspired by reference visual, forest/emerald palette)
      function buildFlowFunnelSvg(m) {
        const funnelOrder = ['New', 'Contacted', 'Follow-up', 'Interested', 'Converted'];
        const activeLeads = m.leads.filter((l) => l.status !== 'Lost');
        const counts = funnelOrder.map((st) => activeLeads.filter((l) => l.status === st).length);
        // Status pipeline bersifat eksklusif: lead di tahap lanjutan sudah melewati tahap sebelumnya.
        const totalBase = activeLeads.length;
        const reached = funnelOrder.map((_, idx) => {
          let sum = 0;
          for (let j = idx; j < funnelOrder.length; j++) sum += counts[j];
          return sum;
        });
        const ratios = reached.map((r) => Math.max(0.08, totalBase ? r / totalBase : 0));
        const pcts = reached.map((r) => (totalBase ? Math.round((r / totalBase) * 100) : 0));

        const W = 760;
        const H = 200;
        const cy = 104;
        const xs = [20, 195, 375, 555, 735];

        function buildRibbonPath(scale) {
          const topPts = xs.map((x, i) => [x, cy - ratios[i] * 78 * scale]);
          const botPts = xs.map((x, i) => [x, cy + ratios[i] * 78 * scale]);

          let d = 'M ' + topPts[0][0] + ' ' + topPts[0][1].toFixed(1);
          for (let i = 0; i < topPts.length - 1; i++) {
            const mx = ((topPts[i][0] + topPts[i + 1][0]) / 2).toFixed(1);
            d +=
              ' C ' +
              mx +
              ' ' +
              topPts[i][1].toFixed(1) +
              ', ' +
              mx +
              ' ' +
              topPts[i + 1][1].toFixed(1) +
              ', ' +
              topPts[i + 1][0] +
              ' ' +
              topPts[i + 1][1].toFixed(1);
          }
          d += ' L ' + botPts[botPts.length - 1][0] + ' ' + botPts[botPts.length - 1][1].toFixed(1);
          for (let i = botPts.length - 1; i > 0; i--) {
            const mx = ((botPts[i][0] + botPts[i - 1][0]) / 2).toFixed(1);
            d +=
              ' C ' +
              mx +
              ' ' +
              botPts[i][1].toFixed(1) +
              ', ' +
              mx +
              ' ' +
              botPts[i - 1][1].toFixed(1) +
              ', ' +
              botPts[i - 1][0] +
              ' ' +
              botPts[i - 1][1].toFixed(1);
          }
          d += ' Z';
          return d;
        }

        const colCenters = [98, 285, 465, 645];
        const stageXs = [95, 245, 395, 545, 685];

        const svgLines = stageXs
          .map(
            (x) =>
              '<line x1="' +
              x +
              '" y1="16" x2="' +
              x +
              '" y2="192" stroke="#E4E8E5" stroke-width="1" />'
          )
          .join('');

        return (
          '<div class="w-full">' +
          '<div class="grid grid-cols-5 gap-1 mb-1 text-center">' +
          funnelOrder
            .map(
              (st, idx) =>
                '<button type="button" data-jump-stage="' +
                escapeHtml(st) +
                '" class="py-1 px-1 rounded-md hover:bg-canvas transition-colors text-center">' +
                '<span class="block text-[10px] sm:text-xs font-semibold text-ink-900 whitespace-nowrap">' +
                escapeHtml(st) +
                '</span>' +
                '<span class="block text-[9px] sm:text-[11px] text-ink-600 tabular-nums whitespace-nowrap">' +
                counts[idx] +
                ' lead</span>' +
                '</button>'
            )
            .join('') +
          '</div>' +
          '<div class="relative w-full">' +
          '<svg viewBox="0 0 ' +
          W +
          ' ' +
          H +
          '" class="funnel-chart w-full h-44 sm:h-48 block" role="img" aria-label="Funnel konversi dari ' + totalBase + ' prospek aktif; persentase dihitung dari prospek yang tidak berstatus Lost">' +
          svgLines +
          '<path class="funnel-ribbon funnel-ribbon--outer" d="' + buildRibbonPath(1.0) + '" fill="#D1FAE5" />' +
          '<path class="funnel-ribbon funnel-ribbon--mid" d="' + buildRibbonPath(0.76) + '" fill="#6EE7B7" />' +
          '<path class="funnel-ribbon funnel-ribbon--inner" d="' + buildRibbonPath(0.52) + '" fill="#059669" />' +
          '<path class="funnel-ribbon funnel-ribbon--core" d="' + buildRibbonPath(0.30) + '" fill="#14532D" />' +
          stageXs
            .map((x, idx) => {
              const label = pcts[idx] + '%';
              return (
                '<g class="funnel-stage-label" style="--stage-delay:' + (idx * 65) + 'ms">' +
                '<rect x="' +
                (x - 24) +
                '" y="' +
                (cy - 13) +
                '" width="48" height="26" rx="13" fill="#FFFFFF" stroke="#E4E8E5" stroke-width="1" />' +
                '<text x="' +
                x +
                '" y="' +
                (cy + 4) +
                '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111815" font-family="Plus Jakarta Sans, sans-serif">' +
                label +
                '</text>' +
                '</g>'
              );
            })
            .join('') +
          '</svg>' +
          '</div>' +
          '</div>'
        );
      }
