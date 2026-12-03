/* ============================================================================
   Konfigurasi Checkout Mayar.id untuk CATFLOW
   Isi URL produk/checkout Mayar.id yang aktif setelah produk dibuat di Mayar.
   Jika masih kosong (''), tombol checkout akan membuka panduan konfigurasi.
============================================================================ */
window.CATFLOW_MAYAR_CONFIG = {
  basic: '',    // Paket Basic (Rp29.000/bulan)
  pro: '',      // Paket Pro (Rp59.000/bulan)
  business: '', // Paket Business (Rp99.000/bulan)
};

window.CATFLOW_PLAN_META = {
  basic: {
    name: 'Basic',
    price: 'Rp29.000',
    period: '/bulan',
    audience: 'Penjual online solo, online shop pemula, dan reseller perorangan',
    description: 'Cocok untuk mulai merapikan data prospek masuk, catatan follow-up harian, dan status pesanan dalam satu tempat.',
    highlights: [
      'Lead Management (tambah, edit, cari, dan filter status)',
      'Follow-up Tracking dengan antrean jadwal harian',
      'Order Tracking dari Pending hingga Completed',
    ],
    note: 'Akses konsep workspace CATFLOW paket Basic.',
    primary: false,
  },
  pro: {
    name: 'Pro',
    price: 'Rp59.000',
    period: '/bulan',
    audience: 'UMKM berkembang dan online shop dengan admin CS atau tim sales kecil',
    description: 'Dirancang untuk operasional harian yang lebih padat dengan pemantauan pipeline visual dan evaluasi kanal prospek.',
    highlights: [
      'Seluruh fungsi operasional pada paket Basic',
      'Sales Pipeline 6 tahap untuk memantau progres prospek',
      'Sales Dashboard, funnel prospek, dan analitik asal kanal',
    ],
    note: 'Akses konsep workspace CATFLOW paket Pro.',
    primary: true,
  },
  business: {
    name: 'Business',
    price: 'Rp99.000',
    period: '/bulan',
    audience: 'Brand lokal dan tim penjualan aktif lintas kanal media sosial',
    description: 'Ditujukan untuk bisnis dengan pembagian peran tim yang membutuhkan ringkasan performa per sales secara terstruktur.',
    highlights: [
      'Seluruh fungsi pada paket Pro',
      'Alur kerja berbasis peran (Owner, Supervisor, Sales) dan evaluasi tim',
      'Prioritas akses untuk rencana pengembangan integrasi bertahap',
    ],
    note: 'Akses konsep workspace CATFLOW paket Business.',
    primary: false,
  },
};
