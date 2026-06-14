export const projects = [
  {
    id: 1,
    title: "Asisten Alya",
    subtitle: "AI Personal Assistant",
    description: "Asisten AI Android yang dapat membantu pengguna melalui perintah suara, AI Chat, kontrol aplikasi, dan otomatisasi tugas.",
    longDescription: "Aplikasi asisten suara AI native untuk Android yang memanfaatkan kecerdasan buatan dari Gemini API dan OpenRouter. Menggunakan Android Accessibility Service untuk memungkinkan asisten berinteraksi secara otomatis dengan UI aplikasi lain, membantu otomatisasi tugas harian dan aksesibilitas bagi pengguna.",
    tech: ["Kotlin", "Android", "Gemini/OpenRouter", "Accessibility Service"],
    color: "#FFD54F",
    accentColor: "rgba(255, 213, 79, 0.15)",
    icon: "🤖",
    status: "Production / Active",
    statusColor: "#4CAF50",
    demo: "https://wa.me/6285228698534?text=Halo%20Bagus,%20saya%20tertarik%20melihat%20demo%20project%20Asisten%20Alya",
    github: "https://github.com/bagusramadhan445",
    features: [
      "Integrasi suara cerdas menggunakan text-to-speech dan speech-to-text",
      "Konektivitas Gemini & OpenRouter API untuk respon chat natural",
      "Otomatisasi tugas interaksi UI menggunakan Accessibility Service",
      "Manajemen sesi dan preferensi obrolan pengguna"
    ],
    mockType: "mobile",
    screenshots: [
      "/projects/asisten alya/asisten alya1.jpg",
      "/projects/asisten alya/asisten alya2.jpg"
    ]
  },
  {
    id: 2,
    title: "Velora UMKM",
    subtitle: "Business Management System",
    description: "Aplikasi manajemen keuangan dan operasional UMKM dengan pencatatan transaksi, laporan, stok, dan analitik bisnis.",
    longDescription: "Aplikasi mobile native Android yang dirancang untuk mendukung operasional bisnis kecil. Menyediakan pembukuan kasir (Point of Sale), pelacakan inventaris stok barang secara otomatis, pelaporan laba/rugi, serta grafik analitik keuangan langsung dari genggaman pemilik bisnis.",
    tech: ["Kotlin", "Room Database", "Firebase"],
    color: "#9C27B0",
    accentColor: "rgba(156, 39, 176, 0.15)",
    icon: "🏪",
    status: "Completed / Ready",
    statusColor: "#3DDC84",
    demo: "https://wa.me/6285228698534?text=Halo%20Bagus,%20saya%20tertarik%20melihat%20demo%20project%20Velora%20UMKM",
    github: "https://github.com/bagusramadhan445",
    features: [
      "Kasir POS",
      "Manajemen Stok",
      "Laporan Keuangan",
      "Dashboard Analitik"
    ],
    mockType: "dashboard",
    screenshots: [
      "/projects/velora umkm/velora umkm1.jpg",
      "/projects/velora umkm/velora umkm2.jpg",
      "/projects/velora umkm/velora umkm3.jpg",
      "/projects/velora umkm/velora umkm4.jpg"
    ]
  },
  {
    id: 3,
    title: "QR Menu Flow",
    subtitle: "QR Menu & Order System",
    description: "Sistem menu digital berbasis QR Code yang memungkinkan pelanggan melihat menu dan melakukan pemesanan secara praktis.",
    longDescription: "Sistem pemesanan kuliner berbasis QR Code yang memadukan teknologi web modern. Pelanggan cukup memindai QR Code di meja makan untuk membuka menu interaktif berbasis React, memilih item, mengirim pesanan, dan pesanan akan masuk ke dashboard admin dapur secara real-time.",
    tech: ["React"],
    color: "#4CAF50",
    accentColor: "rgba(76, 175, 80, 0.15)",
    icon: "🍽️",
    status: "Completed / Active",
    statusColor: "#4CAF50",
    demo: "https://wa.me/6285228698534?text=Halo%20Bagus,%20saya%20tertarik%20melihat%20demo%20project%20QR%20Menu%20Flow",
    github: "https://github.com/bagusramadhan445",
    features: [
      "Scan QR Code meja makan langsung memuat menu digital",
      "Pemesanan real-time tanpa antre kasir atau pelayan",
      "Dashboard antrian pesanan dapur real-time untuk tim koki",
      "Integrasi invoice pembayaran kasir dan rekap harian"
    ],
    mockType: "tablet",
    screenshots: [
      "/projects/qr menuflow/menu flow1.jpg",
      "/projects/qr menuflow/menu flow2.jpg",
      "/projects/qr menuflow/menu flow3.jpg",
      "/projects/qr menuflow/menu flow4.jpg"
    ]
  }
];
