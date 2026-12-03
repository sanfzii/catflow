// Modul Data Demo, Konstanta Role/Stage, Helper Format & localStorage
const STORAGE_KEY = 'catflow_mvp_state_v1';
      const STAGES = ['New', 'Contacted', 'Follow-up', 'Interested', 'Converted', 'Lost'];
      const ORDER_STATUSES = ['Pending', 'Processing', 'Completed', 'Cancelled'];
      const SOURCES = ['WhatsApp', 'Instagram', 'TikTok', 'Website'];

      const ROLES = {
        owner: {
          id: 'owner',
          shortLabel: 'Owner',
          label: 'Owner / Admin',
          userName: 'Raka Pratama',
          initials: 'RP',
          salesFilter: null,
          description: 'Akses penuh seluruh data bisnis dan tim.',
        },
        supervisor: {
          id: 'supervisor',
          shortLabel: 'Supervisor',
          label: 'Supervisor / Manager',
          userName: 'Nadia Kusuma',
          initials: 'NK',
          salesFilter: null,
          description: 'Mengawasi seluruh prospek, follow-up, dan performa tim sales.',
        },
        sales: {
          id: 'sales',
          shortLabel: 'Sales',
          label: 'Sales / Agent',
          userName: 'Dina Maharani',
          initials: 'DM',
          salesFilter: 'Dina Maharani',
          description: 'Fokus pada leads, follow-up, dan pesanan milik Dina Maharani.',
        },
      };

      const PRICING_CONTEXT = [
        {
          name: 'Basic',
          price: 'Rp29.000/bulan',
          target: 'Online shop solo dan reseller pemula',
          summary: '1 sampai 2 pengguna, manajemen leads inti, jadwal follow-up, dan pencatatan pesanan.',
        },
        {
          name: 'Pro',
          price: 'Rp59.000/bulan',
          target: 'UMKM dengan admin CS dan tim sales kecil',
          summary: 'Hingga 5 pengguna, pipeline multi-tahap, pengawasan supervisor, dan analitik kanal.',
        },
        {
          name: 'Business',
          price: 'Rp99.000/bulan',
          target: 'Brand lokal dan tim penjualan multi-kanal',
          summary: 'Pengguna tim lebih luas, laporan performa per sales, dan kesiapan integrasi bertahap.',
        },
      ];

      function createDefaultData() {
        return {
          workspace: {
            businessName: 'Nusantara Craft & Hampers',
            category: 'UMKM Gift Box & Merchandise Lokal',
            city: 'Bogor, Jawa Barat',
          },
          role: 'owner',
          team: [
            { id: 't1', name: 'Raka Pratama', role: 'Owner / Admin', initials: 'RP', active: true },
            { id: 't2', name: 'Nadia Kusuma', role: 'Supervisor / Manager', initials: 'NK', active: true },
            { id: 't3', name: 'Dina Maharani', role: 'Sales / Agent', initials: 'DM', active: true },
            { id: 't4', name: 'Bagas Saputra', role: 'Sales / Agent', initials: 'BS', active: true },
            { id: 't5', name: 'Siti Rahmawati', role: 'Sales / Agent', initials: 'SR', active: true },
          ],
          leads: [
            {
              id: 'LD-101',
              name: 'Ayu Lestari',
              contact: '0812-8490-2211',
              source: 'WhatsApp',
              status: 'Converted',
              sales: 'Dina Maharani',
              createdAt: '2026-11-24',
              notes: 'Memesan 25 paket hampers akhir tahun untuk klien kantor di Jakarta Selatan.',
            },
            {
              id: 'LD-102',
              name: 'Budi Santoso',
              contact: '@budisantoso.id',
              source: 'Instagram',
              status: 'Interested',
              sales: 'Dina Maharani',
              createdAt: '2026-11-27',
              notes: 'Sudah terima katalog PDF, menanyakan diskon grosir untuk 40 tumbler custom.',
            },
            {
              id: 'LD-103',
              name: 'Citra Wijaya',
              contact: '0813-2241-8890',
              source: 'TikTok',
              status: 'Follow-up',
              sales: 'Dina Maharani',
              createdAt: '2026-11-29',
              notes: 'Tertarik paket reseller pemula dari live TikTok, minta dikirim daftar harga modal.',
            },
            {
              id: 'LD-104',
              name: 'Dimas Pratama',
              contact: '0857-9910-4432',
              source: 'WhatsApp',
              status: 'Contacted',
              sales: 'Dina Maharani',
              createdAt: '2026-12-01',
              notes: 'Menanyakan estimasi produksi 15 totebag kanvas dengan bordir logo komunitas.',
            },
            {
              id: 'LD-105',
              name: 'Eka Putri Ramadhani',
              contact: '@ekaputri.shop',
              source: 'Instagram',
              status: 'New',
              sales: 'Dina Maharani',
              createdAt: '2026-12-02',
              notes: 'Baru masuk dari DM Instagram, menanyakan stok hampers kopi edisi Desember.',
            },
            {
              id: 'LD-106',
              name: 'Fajar Nugroho',
              contact: '0811-7723-1098',
              source: 'WhatsApp',
              status: 'Converted',
              sales: 'Bagas Saputra',
              createdAt: '2026-11-22',
              notes: 'Repeat order paket merchandise seminar kampus, pembayaran lunas.',
            },
            {
              id: 'LD-107',
              name: 'Gita Permata',
              contact: '@gitapermata_craft',
              source: 'TikTok',
              status: 'Follow-up',
              sales: 'Bagas Saputra',
              createdAt: '2026-11-28',
              notes: 'Meminta foto contoh kemasan kotak kayu sebelum memutuskan jumlah order.',
            },
            {
              id: 'LD-108',
              name: 'Hendra Gunawan',
              contact: '0819-3304-7712',
              source: 'Website',
              status: 'Interested',
              sales: 'Bagas Saputra',
              createdAt: '2026-11-30',
              notes: 'Mengisi formulir permintaan penawaran untuk 30 paket souvenir rapat tahunan.',
            },
            {
              id: 'LD-109',
              name: 'Indah Sari',
              contact: '0812-5561-0934',
              source: 'WhatsApp',
              status: 'Converted',
              sales: 'Siti Rahmawati',
              createdAt: '2026-11-25',
              notes: 'Checkout 12 paket hampers teh dan cangkir keramik untuk pengiriman Bogor.',
            },
            {
              id: 'LD-110',
              name: 'Joko Susilo',
              contact: '@jokosusilo.official',
              source: 'Instagram',
              status: 'Contacted',
              sales: 'Siti Rahmawati',
              createdAt: '2026-12-01',
              notes: 'Menanyakan ongkir kargo ke Bandung dan ketersediaan kartu ucapan custom.',
            },
            {
              id: 'LD-111',
              name: 'Kartika Dewi',
              contact: '0878-4412-6601',
              source: 'TikTok',
              status: 'New',
              sales: 'Siti Rahmawati',
              createdAt: '2026-12-02',
              notes: 'Komentar di video katalog totebag, baru dialihkan ke WhatsApp admin.',
            },
            {
              id: 'LD-112',
              name: 'Lukman Hakim',
              contact: '0852-6120-9843',
              source: 'WhatsApp',
              status: 'Lost',
              sales: 'Bagas Saputra',
              createdAt: '2026-11-20',
              notes: 'Membutuhkan pengiriman hari yang sama untuk 100 unit, jadwal produksi penuh.',
            },
          ],
          followUps: [
            {
              id: 'FU-201',
              leadId: 'LD-103',
              leadName: 'Citra Wijaya',
              sales: 'Dina Maharani',
              dueDate: '2026-12-01',
              note: 'Kirim ulang tabel harga reseller dan tanyakan varian produk yang diminati.',
              status: 'Terlambat',
            },
            {
              id: 'FU-202',
              leadId: 'LD-102',
              leadName: 'Budi Santoso',
              sales: 'Dina Maharani',
              dueDate: '2026-12-02',
              note: 'Konfirmasi harga grosir 40 tumbler custom dan kirim simulasi desain logo.',
              status: 'Menunggu',
            },
            {
              id: 'FU-203',
              leadId: 'LD-107',
              leadName: 'Gita Permata',
              sales: 'Bagas Saputra',
              dueDate: '2026-12-02',
              note: 'Kirim 3 foto kemasan kotak kayu dari batch produksi minggu ini.',
              status: 'Menunggu',
            },
            {
              id: 'FU-204',
              leadId: 'LD-108',
              leadName: 'Hendra Gunawan',
              sales: 'Bagas Saputra',
              dueDate: '2026-12-03',
              note: 'Follow-up persetujuan penawaran souvenir rapat tahunan bersama tim pengadaan.',
              status: 'Menunggu',
            },
            {
              id: 'FU-205',
              leadId: 'LD-110',
              leadName: 'Joko Susilo',
              sales: 'Siti Rahmawati',
              dueDate: '2026-12-03',
              note: 'Informasikan estimasi tarif kargo Bandung dan contoh layout kartu ucapan.',
              status: 'Menunggu',
            },
            {
              id: 'FU-206',
              leadId: 'LD-101',
              leadName: 'Ayu Lestari',
              sales: 'Dina Maharani',
              dueDate: '2026-11-26',
              note: 'Konfirmasi alamat pengiriman 25 hampers dan nomor resi kurir.',
              status: 'Selesai',
            },
            {
              id: 'FU-207',
              leadId: 'LD-109',
              leadName: 'Indah Sari',
              sales: 'Siti Rahmawati',
              dueDate: '2026-11-27',
              note: 'Cek penerimaan paket hampers keramik dan tawarkan katalog edisi berikutnya.',
              status: 'Selesai',
            },
          ],
          orders: [
            {
              id: 'ORD-301',
              customerName: 'Ayu Lestari',
              product: 'Paket Hampers Kopi Nusantara (25 box)',
              amount: 3125000,
              date: '2026-11-25',
              status: 'Completed',
              sales: 'Dina Maharani',
            },
            {
              id: 'ORD-302',
              customerName: 'Fajar Nugroho',
              product: 'Merchandise Kit Seminar Kampus (30 set)',
              amount: 2400000,
              date: '2026-11-23',
              status: 'Completed',
              sales: 'Bagas Saputra',
            },
            {
              id: 'ORD-303',
              customerName: 'Indah Sari',
              product: 'Hampers Teh & Cangkir Keramik (12 box)',
              amount: 1680000,
              date: '2026-11-26',
              status: 'Completed',
              sales: 'Siti Rahmawati',
            },
            {
              id: 'ORD-304',
              customerName: 'Budi Santoso',
              product: 'Sample Tumbler Grafir Custom (4 pcs)',
              amount: 380000,
              date: '2026-11-30',
              status: 'Processing',
              sales: 'Dina Maharani',
            },
            {
              id: 'ORD-305',
              customerName: 'Hendra Gunawan',
              product: 'Sample Souvenir Rapat Tahunan (3 set)',
              amount: 285000,
              date: '2026-12-01',
              status: 'Processing',
              sales: 'Bagas Saputra',
            },
            {
              id: 'ORD-306',
              customerName: 'Citra Wijaya',
              product: 'Starter Pack Reseller Katalog (1 paket)',
              amount: 450000,
              date: '2026-12-02',
              status: 'Pending',
              sales: 'Dina Maharani',
            },
            {
              id: 'ORD-307',
              customerName: 'Lukman Hakim',
              product: 'Totebag Kanvas Express (100 pcs)',
              amount: 1850000,
              date: '2026-11-21',
              status: 'Cancelled',
              sales: 'Bagas Saputra',
            },
          ],
        };
      }

      let state = loadState();
      let currentView = 'dashboard';
      let sidebarCollapsed = false;
      let globalSearch = '';
      let leadStatusFilter = 'Semua';
      let leadSourceFilter = 'Semua';
      let followUpFilter = 'Semua';
      let orderStatusFilter = 'Semua';
      let draggedLeadId = null;
      let activeDrawerLeadId = null;
      let chartInstances = [];
      let lastFocusedElement = null;

      function loadState() {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (!raw) return createDefaultData();
          const parsed = JSON.parse(raw);
          if (!parsed || !Array.isArray(parsed.leads) || !Array.isArray(parsed.orders) || !Array.isArray(parsed.followUps)) {
            return createDefaultData();
          }
          return parsed;
        } catch (err) {
          return createDefaultData();
        }
      }

      function saveState() {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (err) {}
      }

      function escapeHtml(value) {
        return String(value == null ? '' : value)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function formatIDR(amount) {
        const num = Number(amount) || 0;
        return 'Rp' + num.toLocaleString('id-ID');
      }

      function formatDateID(isoDate) {
        if (!isoDate) return '-';
        const parts = String(isoDate).split('-');
        if (parts.length !== 3) return isoDate;
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        const mIdx = parseInt(parts[1], 10) - 1;
        return parseInt(parts[2], 10) + ' ' + (months[mIdx] || parts[1]) + ' ' + parts[0];
      }

      function getInitials(name) {
        const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
        if (parts.length === 0) return 'CF';
        if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      }

      function getRoleConfig() {
        return ROLES[state.role] || ROLES.owner;
      }

      function getSalesMembers() {
        return state.team.filter((m) => m.active && m.role === 'Sales / Agent').map((m) => m.name);
      }

      function getVisibleLeads() {
        const rc = getRoleConfig();
        if (!rc.salesFilter) return state.leads;
        return state.leads.filter((l) => l.sales === rc.salesFilter);
      }

      function getVisibleFollowUps() {
        const rc = getRoleConfig();
        if (!rc.salesFilter) return state.followUps;
        return state.followUps.filter((f) => f.sales === rc.salesFilter);
      }

      function getVisibleOrders() {
        const rc = getRoleConfig();
        if (!rc.salesFilter) return state.orders;
        return state.orders.filter((o) => o.sales === rc.salesFilter);
      }

      // Disciplined muted status indicator dots (avoiding loud rainbow pill walls)
      function getStageDotColor(status) {
        switch (status) {
          case 'New': return '#525D57';
          case 'Contacted': return '#047857';
          case 'Follow-up': return '#B45309';
          case 'Interested': return '#059669';
          case 'Converted': return '#14532D';
          case 'Lost': return '#991B1B';
          default: return '#525D57';
        }
      }

      function getOrderDotColor(status) {
        switch (status) {
          case 'Pending': return '#B45309';
          case 'Processing': return '#047857';
          case 'Completed': return '#14532D';
          case 'Cancelled': return '#991B1B';
          default: return '#525D57';
        }
      }

      function getFollowUpTextClass(status) {
        if (status === 'Selesai') return 'text-forest-900';
        if (status === 'Terlambat') return 'text-[#991B1B]';
        return 'text-[#92400E]';
      }

      function showToast(message, type) {
        const region = document.getElementById('toast-region');
        if (!region) return;
        const el = document.createElement('div');
        const bgClass = type === 'error' ? 'bg-[#991B1B] text-white' : 'bg-pine-900 text-white border border-pine-700';
        el.className = 'pointer-events-auto px-4 py-3 rounded-xl text-xs font-medium shadow-md flex items-center justify-between gap-3 ' + bgClass;
        el.innerHTML = '<span>' + escapeHtml(message) + '</span>';
        region.appendChild(el);
        window.setTimeout(() => {
          el.remove();
        }, 3200);
      }
