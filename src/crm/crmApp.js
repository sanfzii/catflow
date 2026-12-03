// Modul Drawer Detail Lead, Modal CRUD, Event Delegation, & Inisialisasi Aplikasi CRM
// ======================= LEAD DETAIL & FOLLOW-UP DRAWER =======================
      function openLeadDrawer(leadId) {
        const lead = state.leads.find((l) => l.id === leadId);
        if (!lead) return;
        activeDrawerLeadId = leadId;
        lastFocusedElement = document.activeElement;

        const linkedFollowUps = state.followUps
          .filter((f) => f.leadId === lead.id)
          .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)));

        const linkedOrders = state.orders.filter(
          (o) => o.customerName.toLowerCase() === lead.name.toLowerCase()
        );

        document.getElementById('drawer-title').textContent = lead.name;
        document.getElementById('drawer-body').innerHTML =
          '<div class="space-y-4">' +
          '<div class="flex items-center justify-between gap-2">' +
          '<div class="inline-flex items-center gap-2">' +
          '<span class="w-2.5 h-2.5 rounded-full" style="background-color:' + getStageDotColor(lead.status) + '" aria-hidden="true"></span>' +
          '<label for="drawer-stage-select" class="sr-only">Ubah tahap pipeline</label>' +
          '<select id="drawer-stage-select" data-inline-lead-status="' + escapeHtml(lead.id) + '" class="h-9 px-3 rounded-lg border border-line bg-canvas text-xs font-semibold text-ink-900">' +
          STAGES.map((st) => '<option value="' + escapeHtml(st) + '"' + (lead.status === st ? ' selected' : '') + '>' + escapeHtml(st) + '</option>').join('') +
          '</select>' +
          '</div>' +
          '<div class="flex items-center gap-2">' +
          '<button type="button" data-edit-lead="' + escapeHtml(lead.id) + '" class="h-9 px-3 rounded-full border border-line text-xs font-semibold text-ink-900 hover:bg-canvas">Edit</button>' +
          '<button type="button" data-delete-lead="' + escapeHtml(lead.id) + '" class="h-9 px-3 rounded-full text-xs font-semibold text-[#991B1B] hover:bg-[#FEE2E2]">Hapus</button>' +
          '</div>' +
          '</div>' +

          '<dl class="divide-y divide-line border-y border-line text-xs">' +
          '<div class="py-2.5 flex justify-between gap-3"><dt class="text-ink-600">Kontak</dt><dd class="font-semibold text-ink-900 tabular-nums">' + escapeHtml(lead.contact) + '</dd></div>' +
          '<div class="py-2.5 flex justify-between gap-3"><dt class="text-ink-600">Sumber</dt><dd class="font-semibold text-ink-900">' + escapeHtml(lead.source) + '</dd></div>' +
          '<div class="py-2.5 flex justify-between gap-3"><dt class="text-ink-600">Sales PIC</dt><dd class="font-semibold text-ink-900">' + escapeHtml(lead.sales) + '</dd></div>' +
          '<div class="py-2.5 flex justify-between gap-3"><dt class="text-ink-600">Tanggal Masuk</dt><dd class="font-semibold text-ink-900 tabular-nums">' + escapeHtml(formatDateID(lead.createdAt)) + '</dd></div>' +
          '</dl>' +

          '<div>' +
          '<h3 class="text-xs font-semibold text-ink-600 mb-1.5">Catatan Prospek</h3>' +
          '<p class="text-sm text-ink-900 leading-relaxed">' + escapeHtml(lead.notes) + '</p>' +
          '</div>' +
          '</div>' +

          // Linked Follow-ups
          '<div class="pt-4 border-t border-line space-y-3">' +
          '<div class="flex items-center justify-between">' +
          '<h3 class="text-sm font-bold text-ink-900">Riwayat Follow-up (' + linkedFollowUps.length + ')</h3>' +
          '<button type="button" data-action="open-followup-modal-for" data-lead-id="' + escapeHtml(lead.id) + '" class="text-xs font-semibold text-forest-900 hover:underline py-1">+ Tambah Jadwal</button>' +
          '</div>' +
          (linkedFollowUps.length === 0
            ? '<p class="text-xs text-ink-600">Belum ada jadwal follow-up untuk prospek ini.</p>'
            : '<ul class="divide-y divide-line">' +
              linkedFollowUps
                .map(
                  (fu) =>
                    '<li class="py-3 flex items-start justify-between gap-3">' +
                    '<div class="min-w-0">' +
                    '<p class="text-xs font-semibold ' + getFollowUpTextClass(fu.status) + '">' + escapeHtml(fu.status) + ' · ' + escapeHtml(formatDateID(fu.dueDate)) + '</p>' +
                    '<p class="text-xs text-ink-900 mt-0.5 leading-relaxed">' + escapeHtml(fu.note) + '</p>' +
                    '</div>' +
                    '<button type="button" data-toggle-fu="' + escapeHtml(fu.id) + '" class="shrink-0 h-8 px-3 rounded-full border border-line text-[11px] font-semibold text-ink-900 hover:border-forest-600">' +
                    (fu.status === 'Selesai' ? 'Buka' : 'Selesai') +
                    '</button>' +
                    '</li>'
                )
                .join('') +
              '</ul>') +
          '</div>' +

          // Linked Orders
          '<div class="pt-4 border-t border-line space-y-2.5">' +
          '<h3 class="text-sm font-bold text-ink-900">Pesanan Terkait (' + linkedOrders.length + ')</h3>' +
          (linkedOrders.length === 0
            ? '<p class="text-xs text-ink-600">Belum ada pesanan tercatat atas nama ini.</p>'
            : '<ul class="divide-y divide-line">' +
              linkedOrders
                .map(
                  (o) =>
                    '<li class="py-2.5 flex items-center justify-between gap-2 text-xs">' +
                    '<div class="min-w-0">' +
                    '<p class="font-semibold text-ink-900 truncate">' + escapeHtml(o.product) + '</p>' +
                    '<p class="text-ink-600">' + escapeHtml(o.id) + ' · ' + escapeHtml(o.status) + '</p>' +
                    '</div>' +
                    '<span class="font-bold text-ink-900 tabular-nums shrink-0">' + formatIDR(o.amount) + '</span>' +
                    '</li>'
                )
                .join('') +
              '</ul>') +
          '</div>';

        const overlay = document.getElementById('drawer-overlay');
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
        document.getElementById('btn-drawer-close').focus();
      }

      function closeLeadDrawer() {
        activeDrawerLeadId = null;
        const overlay = document.getElementById('drawer-overlay');
        overlay.classList.add('hidden');
        overlay.classList.remove('flex');
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
          lastFocusedElement.focus();
        }
      }

      // ======================= MODALS =======================
      function openModal(title, bodyHtml) {
        lastFocusedElement = document.activeElement;
        const overlay = document.getElementById('modal-overlay');
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = bodyHtml;
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
        const firstInput = overlay.querySelector('input, select, textarea, button');
        if (firstInput) firstInput.focus();
      }

      function closeModal() {
        const overlay = document.getElementById('modal-overlay');
        overlay.classList.add('hidden');
        overlay.classList.remove('flex');
        document.getElementById('modal-body').innerHTML = '';
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
          lastFocusedElement.focus();
        }
      }

      function openLeadModal(leadId) {
        const existing = leadId ? state.leads.find((l) => l.id === leadId) : null;
        const rc = getRoleConfig();
        const salesList = getSalesMembers();
        const defaultSales = existing ? existing.sales : rc.salesFilter || salesList[0] || 'Dina Maharani';
        const salesLocked = Boolean(rc.salesFilter);

        const html =
          '<form id="form-lead" class="space-y-4" novalidate>' +
          '<input type="hidden" name="id" value="' + escapeHtml(existing ? existing.id : '') + '" />' +
          '<div id="lead-form-error" class="hidden p-3 rounded-lg bg-[#FEE2E2] border border-[#FECACA] text-xs font-semibold text-[#991B1B]" role="alert"></div>' +
          '<div>' +
          '<label for="lf-name" class="block text-xs font-semibold text-ink-900 mb-1.5">Nama Calon Pelanggan</label>' +
          '<input id="lf-name" name="name" type="text" required placeholder="Nama lengkap pelanggan" value="' + escapeHtml(existing ? existing.name : '') + '" class="w-full h-11 px-3.5 rounded-lg border border-line text-sm text-ink-900" />' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
          '<div>' +
          '<label for="lf-contact" class="block text-xs font-semibold text-ink-900 mb-1.5">Kontak (WA / Medsos)</label>' +
          '<input id="lf-contact" name="contact" type="text" required placeholder="08xx atau @username" value="' + escapeHtml(existing ? existing.contact : '') + '" class="w-full h-11 px-3.5 rounded-lg border border-line text-sm text-ink-900" />' +
          '</div>' +
          '<div>' +
          '<label for="lf-source" class="block text-xs font-semibold text-ink-900 mb-1.5">Sumber Leads</label>' +
          '<select id="lf-source" name="source" class="w-full h-11 px-3 rounded-lg border border-line bg-white text-sm text-ink-900">' +
          SOURCES.map((s) => '<option value="' + escapeHtml(s) + '"' + ((existing ? existing.source : 'WhatsApp') === s ? ' selected' : '') + '>' + escapeHtml(s) + '</option>').join('') +
          '</select>' +
          '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
          '<div>' +
          '<label for="lf-status" class="block text-xs font-semibold text-ink-900 mb-1.5">Status Pipeline</label>' +
          '<select id="lf-status" name="status" class="w-full h-11 px-3 rounded-lg border border-line bg-white text-sm text-ink-900">' +
          STAGES.map((st) => '<option value="' + escapeHtml(st) + '"' + ((existing ? existing.status : 'New') === st ? ' selected' : '') + '>' + escapeHtml(st) + '</option>').join('') +
          '</select>' +
          '</div>' +
          '<div>' +
          '<label for="lf-sales" class="block text-xs font-semibold text-ink-900 mb-1.5">Sales PIC</label>' +
          '<select id="lf-sales" name="sales" ' + (salesLocked ? 'disabled' : '') + ' class="w-full h-11 px-3 rounded-lg border border-line bg-white text-sm text-ink-900">' +
          salesList.map((s) => '<option value="' + escapeHtml(s) + '"' + (defaultSales === s ? ' selected' : '') + '>' + escapeHtml(s) + '</option>').join('') +
          '</select>' +
          '</div>' +
          '</div>' +
          '<div>' +
          '<label for="lf-notes" class="block text-xs font-semibold text-ink-900 mb-1.5">Catatan Singkat</label>' +
          '<textarea id="lf-notes" name="notes" rows="3" placeholder="Kebutuhan produk, jumlah pesanan, atau detail penting" class="w-full p-3 rounded-lg border border-line text-sm text-ink-900">' + escapeHtml(existing ? existing.notes : '') + '</textarea>' +
          '</div>' +
          '<div class="pt-2 flex items-center justify-end gap-2">' +
          '<button type="button" data-action="close-modal" class="h-10 px-4 rounded-full border border-line bg-white text-xs font-semibold text-ink-900 hover:bg-canvas">Batal</button>' +
          '<button type="submit" class="h-10 px-5 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold">' + (existing ? 'Simpan Perubahan' : 'Simpan Lead') + '</button>' +
          '</div>' +
          '</form>';

        openModal(existing ? 'Edit Lead: ' + existing.name : 'Tambah Lead Baru', html);
      }

      function openFollowUpModal(preselectedLeadId) {
        const visibleLeads = getVisibleLeads();
        const html =
          '<form id="form-followup" class="space-y-4" novalidate>' +
          '<div id="fu-form-error" class="hidden p-3 rounded-lg bg-[#FEE2E2] border border-[#FECACA] text-xs font-semibold text-[#991B1B]" role="alert"></div>' +
          '<div>' +
          '<label for="fuf-lead" class="block text-xs font-semibold text-ink-900 mb-1.5">Pilih Lead</label>' +
          '<select id="fuf-lead" name="leadId" class="w-full h-11 px-3 rounded-lg border border-line bg-white text-sm text-ink-900">' +
          visibleLeads.map((l) => '<option value="' + escapeHtml(l.id) + '"' + (preselectedLeadId === l.id ? ' selected' : '') + '>' + escapeHtml(l.name) + ' (' + escapeHtml(l.status) + ')</option>').join('') +
          '</select>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
          '<div>' +
          '<label for="fuf-date" class="block text-xs font-semibold text-ink-900 mb-1.5">Tanggal Follow-up</label>' +
          '<input id="fuf-date" name="dueDate" type="date" required value="2026-12-03" class="w-full h-11 px-3 rounded-lg border border-line text-sm text-ink-900" />' +
          '</div>' +
          '<div>' +
          '<label for="fuf-status" class="block text-xs font-semibold text-ink-900 mb-1.5">Status Awal</label>' +
          '<select id="fuf-status" name="status" class="w-full h-11 px-3 rounded-lg border border-line bg-white text-sm text-ink-900">' +
          '<option value="Menunggu">Menunggu</option>' +
          '<option value="Terlambat">Terlambat</option>' +
          '<option value="Selesai">Selesai</option>' +
          '</select>' +
          '</div>' +
          '</div>' +
          '<div>' +
          '<label for="fuf-note" class="block text-xs font-semibold text-ink-900 mb-1.5">Catatan Aktivitas</label>' +
          '<textarea id="fuf-note" name="note" rows="3" required placeholder="Contoh: Kirim katalog terbaru dan konfirmasi jadwal pengiriman" class="w-full p-3 rounded-lg border border-line text-sm text-ink-900"></textarea>' +
          '</div>' +
          '<div class="pt-2 flex items-center justify-end gap-2">' +
          '<button type="button" data-action="close-modal" class="h-10 px-4 rounded-full border border-line bg-white text-xs font-semibold text-ink-900 hover:bg-canvas">Batal</button>' +
          '<button type="submit" class="h-10 px-5 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold">Simpan Jadwal</button>' +
          '</div>' +
          '</form>';

        openModal('Jadwalkan Follow-up Baru', html);
      }

      function openOrderModal() {
        const visibleLeads = getVisibleLeads();
        const rc = getRoleConfig();
        const salesList = getSalesMembers();
        const defaultSales = rc.salesFilter || salesList[0] || 'Dina Maharani';

        const html =
          '<form id="form-order" class="space-y-4" novalidate>' +
          '<div id="order-form-error" class="hidden p-3 rounded-lg bg-[#FEE2E2] border border-[#FECACA] text-xs font-semibold text-[#991B1B]" role="alert"></div>' +
          '<div>' +
          '<label for="of-customer" class="block text-xs font-semibold text-ink-900 mb-1.5">Nama Pelanggan</label>' +
          '<input id="of-customer" name="customerName" type="text" list="lead-name-suggestions" required placeholder="Ketik atau pilih dari leads" class="w-full h-11 px-3.5 rounded-lg border border-line text-sm text-ink-900" />' +
          '<datalist id="lead-name-suggestions">' +
          visibleLeads.map((l) => '<option value="' + escapeHtml(l.name) + '"></option>').join('') +
          '</datalist>' +
          '</div>' +
          '<div>' +
          '<label for="of-product" class="block text-xs font-semibold text-ink-900 mb-1.5">Produk &amp; Jumlah</label>' +
          '<input id="of-product" name="product" type="text" required placeholder="Contoh: Paket Hampers Kopi (10 box)" class="w-full h-11 px-3.5 rounded-lg border border-line text-sm text-ink-900" />' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
          '<div>' +
          '<label for="of-amount" class="block text-xs font-semibold text-ink-900 mb-1.5">Nilai Pesanan (Rp)</label>' +
          '<input id="of-amount" name="amount" type="number" min="1000" step="1000" required placeholder="450000" class="w-full h-11 px-3.5 rounded-lg border border-line text-sm text-ink-900 tabular-nums" />' +
          '</div>' +
          '<div>' +
          '<label for="of-date" class="block text-xs font-semibold text-ink-900 mb-1.5">Tanggal Pesanan</label>' +
          '<input id="of-date" name="date" type="date" required value="2026-12-02" class="w-full h-11 px-3 rounded-lg border border-line text-sm text-ink-900" />' +
          '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
          '<div>' +
          '<label for="of-status" class="block text-xs font-semibold text-ink-900 mb-1.5">Status Pesanan</label>' +
          '<select id="of-status" name="status" class="w-full h-11 px-3 rounded-lg border border-line bg-white text-sm text-ink-900">' +
          ORDER_STATUSES.map((st) => '<option value="' + escapeHtml(st) + '">' + escapeHtml(st) + '</option>').join('') +
          '</select>' +
          '</div>' +
          '<div>' +
          '<label for="of-sales" class="block text-xs font-semibold text-ink-900 mb-1.5">Sales PIC</label>' +
          '<select id="of-sales" name="sales" ' + (rc.salesFilter ? 'disabled' : '') + ' class="w-full h-11 px-3 rounded-lg border border-line bg-white text-sm text-ink-900">' +
          salesList.map((s) => '<option value="' + escapeHtml(s) + '"' + (defaultSales === s ? ' selected' : '') + '>' + escapeHtml(s) + '</option>').join('') +
          '</select>' +
          '</div>' +
          '</div>' +
          '<div class="pt-2 flex items-center justify-end gap-2">' +
          '<button type="button" data-action="close-modal" class="h-10 px-4 rounded-full border border-line bg-white text-xs font-semibold text-ink-900 hover:bg-canvas">Batal</button>' +
          '<button type="submit" class="h-10 px-5 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold">Simpan Pesanan</button>' +
          '</div>' +
          '</form>';

        openModal('Catat Pesanan Demo Baru', html);
      }

      function openMemberModal() {
        if (state.role !== 'owner') {
          showToast('Hanya role Owner / Admin yang dapat menambah anggota tim.', 'error');
          return;
        }
        const html =
          '<form id="form-member" class="space-y-4" novalidate>' +
          '<div id="member-form-error" class="hidden p-3 rounded-lg bg-[#FEE2E2] border border-[#FECACA] text-xs font-semibold text-[#991B1B]" role="alert"></div>' +
          '<div>' +
          '<label for="mf-name" class="block text-xs font-semibold text-ink-900 mb-1.5">Nama Anggota Sales</label>' +
          '<input id="mf-name" name="name" type="text" required placeholder="Nama lengkap sales" class="w-full h-11 px-3.5 rounded-lg border border-line text-sm text-ink-900" />' +
          '</div>' +
          '<div class="pt-2 flex items-center justify-end gap-2">' +
          '<button type="button" data-action="close-modal" class="h-10 px-4 rounded-full border border-line bg-white text-xs font-semibold text-ink-900 hover:bg-canvas">Batal</button>' +
          '<button type="submit" class="h-10 px-5 rounded-full bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold">Tambah Sales</button>' +
          '</div>' +
          '</form>';
        openModal('Tambah Anggota Sales Demo', html);
      }

      function openConfirmModal(title, message, confirmLabel, onConfirmAction, payload) {
        const html =
          '<div class="space-y-5">' +
          '<p class="text-sm text-ink-600 leading-relaxed">' + escapeHtml(message) + '</p>' +
          '<div class="flex items-center justify-end gap-2">' +
          '<button type="button" data-action="close-modal" class="h-10 px-4 rounded-full border border-line bg-white text-xs font-semibold text-ink-900 hover:bg-canvas">Batal</button>' +
          '<button type="button" data-confirm-action="' + escapeHtml(onConfirmAction) + '" data-confirm-payload="' + escapeHtml(payload || '') + '" class="h-10 px-5 rounded-full bg-[#991B1B] hover:bg-[#7F1D1D] text-white text-xs font-semibold">' + escapeHtml(confirmLabel) + '</button>' +
          '</div>' +
          '</div>';
        openModal(title, html);
      }

      

      let lastAnimatedView = null;
      let viewAnimationToken = 0;
      let pipelineEntryLeadId = null;

      // ======================= RENDER ORCHESTRATOR =======================
      function renderApp() {
        destroyCharts();
        renderNavigation();

        const root = document.getElementById('view-root');
        const shouldAnimateView = lastAnimatedView !== null && lastAnimatedView !== currentView;
        if (currentView === 'dashboard') root.innerHTML = renderDashboard();
        else if (currentView === 'leads') root.innerHTML = renderLeadsView();
        else if (currentView === 'pipeline') root.innerHTML = renderPipelineView();
        else if (currentView === 'followups') root.innerHTML = renderFollowUpsView();
        else if (currentView === 'orders') root.innerHTML = renderOrdersView();
        else if (currentView === 'analytics') {
          root.innerHTML = renderAnalyticsView();
          mountAnalyticsCharts();
        } else if (currentView === 'settings') root.innerHTML = renderSettingsView();
        pipelineEntryLeadId = null;

        if (shouldAnimateView) {
          viewAnimationToken += 1;
          if (typeof root.animate === 'function') {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            root.animate(
              [
                reduceMotion ? { opacity: 0 } : { opacity: 0, transform: 'translateY(10px)' },
                reduceMotion ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0)' },
              ],
              { duration: reduceMotion ? 180 : 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
          } else {
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              root.classList.add('view-entering');
              window.requestAnimationFrame(() => window.requestAnimationFrame(() => root.classList.remove('view-entering')));
            }
          }
        }
        lastAnimatedView = currentView;

        // Keep open drawer synchronized after inline edits
        if (activeDrawerLeadId) {
          const stillExists = state.leads.some((l) => l.id === activeDrawerLeadId);
          if (stillExists) openLeadDrawer(activeDrawerLeadId);
          else closeLeadDrawer();
        }
      }

      function openMobileDrawer() {
        document.getElementById('app-sidebar').classList.remove('-translate-x-full');
        document.getElementById('mobile-backdrop').classList.remove('hidden');
      }

      function closeMobileDrawer() {
        document.getElementById('app-sidebar').classList.add('-translate-x-full');
        document.getElementById('mobile-backdrop').classList.add('hidden');
      }

      function toggleSidebarCollapse() {
        sidebarCollapsed = !sidebarCollapsed;
        const sb = document.getElementById('app-sidebar');
        const workspace = document.getElementById('workspace-shell');
        const btn = document.getElementById('btn-collapse-sidebar');
        const icon = document.getElementById('collapse-icon');
        if (sidebarCollapsed) {
          sb.classList.remove('w-60');
          sb.classList.add('lg:w-[72px]');
          workspace.classList.remove('lg:ml-60');
          workspace.classList.add('lg:ml-[72px]');
          sb.querySelectorAll('.sidebar-label').forEach((el) => el.classList.add('lg:hidden'));
          btn.setAttribute('aria-expanded', 'false');
        } else {
          sb.classList.remove('lg:w-[72px]');
          sb.classList.add('w-60');
          workspace.classList.remove('lg:ml-[72px]');
          workspace.classList.add('lg:ml-60');
          sb.querySelectorAll('.sidebar-label').forEach((el) => el.classList.remove('lg:hidden'));
          btn.setAttribute('aria-expanded', 'true');
        }
      }

      function switchRole(newRole) {
        if (!ROLES[newRole]) return;
        state.role = newRole;
        activeDrawerLeadId = null;
        document.getElementById('drawer-overlay').classList.add('hidden');
        document.getElementById('drawer-overlay').classList.remove('flex');
        saveState();
        renderApp();
        showToast('Role demo diubah ke ' + ROLES[newRole].label + ' (' + ROLES[newRole].userName + ').');
      }

      // ======================= EVENT DELEGATION =======================
      document.addEventListener('click', function (e) {
        const navBtn = e.target.closest('[data-nav]');
        if (navBtn) {
          currentView = navBtn.getAttribute('data-nav');
          closeMobileDrawer();
          renderApp();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        const drawerBtn = e.target.closest('[data-open-drawer]');
        if (drawerBtn) {
          openLeadDrawer(drawerBtn.getAttribute('data-open-drawer'));
          return;
        }

        const jumpStageBtn = e.target.closest('[data-jump-stage]');
        if (jumpStageBtn) {
          leadStatusFilter = jumpStageBtn.getAttribute('data-jump-stage');
          currentView = 'leads';
          renderApp();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        const leadFilterBtn = e.target.closest('[data-lead-status-filter]');
        if (leadFilterBtn) {
          leadStatusFilter = leadFilterBtn.getAttribute('data-lead-status-filter');
          renderApp();
          return;
        }

        const fuFilterBtn = e.target.closest('[data-fu-filter]');
        if (fuFilterBtn) {
          followUpFilter = fuFilterBtn.getAttribute('data-fu-filter');
          renderApp();
          return;
        }

        const orderFilterBtn = e.target.closest('[data-order-filter]');
        if (orderFilterBtn) {
          orderStatusFilter = orderFilterBtn.getAttribute('data-order-filter');
          renderApp();
          return;
        }

        const editLeadBtn = e.target.closest('[data-edit-lead]');
        if (editLeadBtn) {
          openLeadModal(editLeadBtn.getAttribute('data-edit-lead'));
          return;
        }

        const deleteLeadBtn = e.target.closest('[data-delete-lead]');
        if (deleteLeadBtn) {
          const id = deleteLeadBtn.getAttribute('data-delete-lead');
          const found = state.leads.find((l) => l.id === id);
          if (found) {
            openConfirmModal(
              'Hapus Lead',
              'Hapus data calon pelanggan "' + found.name + '" beserta jadwal follow-up terkait dari data demo?',
              'Hapus Lead',
              'delete-lead',
              id
            );
          }
          return;
        }

        const completeFuBtn = e.target.closest('[data-complete-fu]');
        if (completeFuBtn) {
          const id = completeFuBtn.getAttribute('data-complete-fu');
          const item = state.followUps.find((f) => f.id === id);
          if (item) {
            item.status = 'Selesai';
            saveState();
            renderApp();
            showToast('Follow-up untuk ' + item.leadName + ' ditandai selesai.');
          }
          return;
        }

        const toggleFuBtn = e.target.closest('[data-toggle-fu]');
        if (toggleFuBtn) {
          const id = toggleFuBtn.getAttribute('data-toggle-fu');
          const item = state.followUps.find((f) => f.id === id);
          if (item) {
            item.status = item.status === 'Selesai' ? 'Menunggu' : 'Selesai';
            saveState();
            renderApp();
            showToast('Status follow-up ' + item.leadName + ' diubah ke ' + item.status + '.');
          }
          return;
        }

        const deleteFuBtn = e.target.closest('[data-delete-fu]');
        if (deleteFuBtn) {
          const id = deleteFuBtn.getAttribute('data-delete-fu');
          const item = state.followUps.find((f) => f.id === id);
          if (item) {
            openConfirmModal(
              'Hapus Jadwal Follow-up',
              'Hapus jadwal follow-up untuk "' + item.leadName + '"?',
              'Hapus Jadwal',
              'delete-fu',
              id
            );
          }
          return;
        }

        const confirmBtn = e.target.closest('[data-confirm-action]');
        if (confirmBtn) {
          const act = confirmBtn.getAttribute('data-confirm-action');
          const payload = confirmBtn.getAttribute('data-confirm-payload');
          if (act === 'delete-lead') {
            state.leads = state.leads.filter((l) => l.id !== payload);
            state.followUps = state.followUps.filter((f) => f.leadId !== payload);
            if (activeDrawerLeadId === payload) closeLeadDrawer();
            saveState();
            closeModal();
            renderApp();
            showToast('Lead berhasil dihapus dari data demo.');
          } else if (act === 'delete-fu') {
            state.followUps = state.followUps.filter((f) => f.id !== payload);
            saveState();
            closeModal();
            renderApp();
            showToast('Jadwal follow-up dihapus.');
          } else if (act === 'reset-demo') {
            state = createDefaultData();
            leadStatusFilter = 'Semua';
            leadSourceFilter = 'Semua';
            followUpFilter = 'Semua';
            orderStatusFilter = 'Semua';
            globalSearch = '';
            document.getElementById('global-search-input').value = '';
            closeLeadDrawer();
            saveState();
            closeModal();
            renderApp();
            showToast('Seluruh data demo telah dikembalikan ke kondisi awal.');
          }
          return;
        }

        const actionBtn = e.target.closest('[data-action]');
        if (actionBtn) {
          const action = actionBtn.getAttribute('data-action');
          if (action === 'open-lead-modal') openLeadModal(null);
          else if (action === 'open-followup-modal') openFollowUpModal(null);
          else if (action === 'open-followup-modal-for') openFollowUpModal(actionBtn.getAttribute('data-lead-id'));
          else if (action === 'open-order-modal') openOrderModal();
          else if (action === 'open-member-modal') openMemberModal();
          else if (action === 'close-modal') closeModal();
          else if (action === 'reset-lead-filters') {
            leadStatusFilter = 'Semua';
            leadSourceFilter = 'Semua';
            globalSearch = '';
            document.getElementById('global-search-input').value = '';
            renderApp();
          } else if (action === 'confirm-reset-demo') {
            openConfirmModal(
              'Reset Data Demo',
              'Kembalikan semua leads, follow-up, pesanan, dan profil workspace ke data demo awal?',
              'Reset Sekarang',
              'reset-demo',
              ''
            );
          } else if (action === 'simulate-reload') {
            const loader = document.getElementById('app-loading-view');
            const root = document.getElementById('view-root');
            root.classList.add('hidden');
            loader.classList.remove('hidden');
            window.setTimeout(() => {
              loader.classList.add('hidden');
              root.classList.remove('hidden');
              renderApp();
              showToast('Sinkronisasi data lokal selesai.');
            }, 500);
          }
        }
      });

      document.addEventListener('change', function (e) {
        const target = e.target;
        if (target.id === 'sidebar-role-select') {
          switchRole(target.value);
          return;
        }
        if (target.id === 'lead-source-select') {
          leadSourceFilter = target.value;
          renderApp();
          return;
        }
        if (target.hasAttribute('data-inline-lead-status')) {
          const id = target.getAttribute('data-inline-lead-status');
          const lead = state.leads.find((l) => l.id === id);
          if (lead) {
            if (currentView === 'pipeline' && lead.status !== target.value) pipelineEntryLeadId = id;
            lead.status = target.value;
            saveState();
            renderApp();
            showToast('Status ' + lead.name + ' diperbarui ke ' + lead.status + '.');
          }
          return;
        }
        if (target.hasAttribute('data-inline-order-status')) {
          const id = target.getAttribute('data-inline-order-status');
          const ord = state.orders.find((o) => o.id === id);
          if (ord) {
            ord.status = target.value;
            saveState();
            renderApp();
            showToast('Status pesanan ' + ord.id + ' diubah ke ' + ord.status + '.');
          }
        }
      });

      document.addEventListener('submit', function (e) {
        const form = e.target;
        if (form.id === 'form-lead') {
          e.preventDefault();
          const fd = new FormData(form);
          const id = String(fd.get('id') || '').trim();
          const name = String(fd.get('name') || '').trim();
          const contact = String(fd.get('contact') || '').trim();
          const source = String(fd.get('source') || 'WhatsApp');
          const status = String(fd.get('status') || 'New');
          const rc = getRoleConfig();
          const sales = rc.salesFilter || String(fd.get('sales') || getSalesMembers()[0] || 'Dina Maharani');
          const notes = String(fd.get('notes') || '').trim();
          const errBox = document.getElementById('lead-form-error');

          if (!name || !contact) {
            errBox.textContent = 'Nama calon pelanggan dan kontak wajib diisi.';
            errBox.classList.remove('hidden');
            return;
          }

          if (id) {
            const idx = state.leads.findIndex((l) => l.id === id);
            if (idx !== -1) {
              state.leads[idx] = Object.assign({}, state.leads[idx], { name, contact, source, status, sales, notes });
              state.followUps.forEach((f) => {
                if (f.leadId === id) {
                  f.leadName = name;
                  f.sales = sales;
                }
              });
            }
            showToast('Data lead ' + name + ' berhasil diperbarui.');
          } else {
            const nextNum = 101 + state.leads.length + Math.floor(Math.random() * 50);
            state.leads.unshift({
              id: 'LD-' + nextNum,
              name,
              contact,
              source,
              status,
              sales,
              createdAt: '2026-12-02',
              notes: notes || 'Lead baru ditambahkan melalui formulir demo.',
            });
            showToast('Lead baru ' + name + ' ditambahkan.');
          }

          saveState();
          closeModal();
          renderApp();
          return;
        }

        if (form.id === 'form-followup') {
          e.preventDefault();
          const fd = new FormData(form);
          const leadId = String(fd.get('leadId') || '');
          const dueDate = String(fd.get('dueDate') || '');
          const status = String(fd.get('status') || 'Menunggu');
          const note = String(fd.get('note') || '').trim();
          const errBox = document.getElementById('fu-form-error');
          const lead = state.leads.find((l) => l.id === leadId);

          if (!lead || !dueDate || !note) {
            errBox.textContent = 'Pilih lead, tentukan tanggal, dan isi catatan aktivitas follow-up.';
            errBox.classList.remove('hidden');
            return;
          }

          state.followUps.unshift({
            id: 'FU-' + (201 + state.followUps.length + Math.floor(Math.random() * 50)),
            leadId: lead.id,
            leadName: lead.name,
            sales: lead.sales,
            dueDate,
            note,
            status,
          });
          saveState();
          closeModal();
          renderApp();
          showToast('Jadwal follow-up untuk ' + lead.name + ' disimpan.');
          return;
        }

        if (form.id === 'form-order') {
          e.preventDefault();
          const fd = new FormData(form);
          const customerName = String(fd.get('customerName') || '').trim();
          const product = String(fd.get('product') || '').trim();
          const amount = Number(fd.get('amount'));
          const date = String(fd.get('date') || '2026-12-02');
          const status = String(fd.get('status') || 'Pending');
          const rc = getRoleConfig();
          const sales = rc.salesFilter || String(fd.get('sales') || getSalesMembers()[0] || 'Dina Maharani');
          const errBox = document.getElementById('order-form-error');

          if (!customerName || !product || !Number.isFinite(amount) || amount <= 0) {
            errBox.textContent = 'Lengkapi nama pelanggan, produk, dan nilai pesanan yang valid.';
            errBox.classList.remove('hidden');
            return;
          }

          state.orders.unshift({
            id: 'ORD-' + (301 + state.orders.length + Math.floor(Math.random() * 50)),
            customerName,
            product,
            amount,
            date,
            status,
            sales,
          });
          saveState();
          closeModal();
          renderApp();
          showToast('Pesanan baru untuk ' + customerName + ' berhasil dicatat.');
          return;
        }

        if (form.id === 'form-member') {
          e.preventDefault();
          const fd = new FormData(form);
          const name = String(fd.get('name') || '').trim();
          const errBox = document.getElementById('member-form-error');
          if (!name) {
            errBox.textContent = 'Nama anggota tim wajib diisi.';
            errBox.classList.remove('hidden');
            return;
          }
          state.team.push({
            id: 't' + (state.team.length + 1),
            name,
            role: 'Sales / Agent',
            initials: getInitials(name),
            active: true,
          });
          saveState();
          closeModal();
          renderApp();
          showToast('Anggota sales ' + name + ' ditambahkan ke tim demo.');
          return;
        }

        if (form.id === 'form-workspace-profile') {
          e.preventDefault();
          const fd = new FormData(form);
          state.workspace.businessName = String(fd.get('businessName') || '').trim() || state.workspace.businessName;
          state.workspace.category = String(fd.get('category') || '').trim() || state.workspace.category;
          saveState();
          renderApp();
          showToast('Profil workspace demo diperbarui.');
        }
      });

      document.addEventListener('dragstart', function (e) {
        const card = e.target.closest('[data-drag-lead]');
        if (!card) return;
        draggedLeadId = card.getAttribute('data-drag-lead');
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/plain', draggedLeadId); } catch (err) {}
      });

      document.addEventListener('dragover', function (e) {
        const col = e.target.closest('[data-drop-stage]');
        if (!col) return;
        e.preventDefault();
        col.classList.add('pipeline-drop-active');
      });

      document.addEventListener('dragleave', function (e) {
        const col = e.target.closest('[data-drop-stage]');
        if (!col) return;
        col.classList.remove('pipeline-drop-active');
      });

      document.addEventListener('drop', function (e) {
        const col = e.target.closest('[data-drop-stage]');
        if (!col) return;
        e.preventDefault();
        col.classList.remove('pipeline-drop-active');
        const newStage = col.getAttribute('data-drop-stage');
        const id = draggedLeadId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
        draggedLeadId = null;
        if (!id || !newStage) return;
        const lead = state.leads.find((l) => l.id === id);
        if (lead && lead.status !== newStage) {
          if (currentView === 'pipeline') pipelineEntryLeadId = id;
          lead.status = newStage;
          saveState();
          renderApp();
          showToast(lead.name + ' dipindahkan ke tahap ' + newStage + '.');
        }
      });

      document.getElementById('global-search-input').addEventListener('input', function (e) {
        globalSearch = e.target.value;
        if (currentView === 'dashboard' && globalSearch.trim().length > 0) {
          currentView = 'leads';
        }
        renderApp();
      });

      document.getElementById('btn-header-add-lead').addEventListener('click', function () {
        openLeadModal(null);
      });

      document.getElementById('btn-quick-role-cycle').addEventListener('click', function () {
        const order = ['owner', 'supervisor', 'sales'];
        const next = order[(order.indexOf(state.role) + 1) % order.length];
        switchRole(next);
      });

      document.getElementById('btn-open-mobile-menu').addEventListener('click', openMobileDrawer);
      document.getElementById('btn-close-mobile-menu').addEventListener('click', closeMobileDrawer);
      document.getElementById('mobile-backdrop').addEventListener('click', closeMobileDrawer);
      document.getElementById('btn-collapse-sidebar').addEventListener('click', toggleSidebarCollapse);
      document.getElementById('btn-modal-close').addEventListener('click', closeModal);
      document.getElementById('btn-drawer-close').addEventListener('click', closeLeadDrawer);

      document.getElementById('modal-overlay').addEventListener('click', function (e) {
        if (e.target === e.currentTarget) closeModal();
      });

      document.getElementById('drawer-overlay').addEventListener('click', function (e) {
        if (e.target === e.currentTarget) closeLeadDrawer();
      });

      document.getElementById('btn-error-recover').addEventListener('click', function () {
        state = createDefaultData();
        saveState();
        document.getElementById('app-error-view').classList.add('hidden');
        document.getElementById('view-root').classList.remove('hidden');
        renderApp();
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          const modal = document.getElementById('modal-overlay');
          if (!modal.classList.contains('hidden')) {
            closeModal();
            return;
          }
          const drawer = document.getElementById('drawer-overlay');
          if (!drawer.classList.contains('hidden')) {
            closeLeadDrawer();
            return;
          }
          const bd = document.getElementById('mobile-backdrop');
          if (!bd.classList.contains('hidden')) {
            closeMobileDrawer();
            document.getElementById('btn-open-mobile-menu').focus();
          }
        }
      });

      
      window.addEventListener('message', function (event) {
        const msg = event && event.data;
        if (!msg || msg.type !== 'catflow:navigate') return;
        const allowed = ['dashboard', 'leads', 'pipeline', 'followups', 'orders', 'analytics', 'settings'];
        if (allowed.indexOf(msg.view) !== -1) {
          currentView = msg.view;
          renderApp();
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });

      renderApp();
