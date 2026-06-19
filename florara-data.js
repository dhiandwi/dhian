/* ════════════════════════════════════════════════════════════════
   FLORARA — shared content + helpers (plain JS global)
   Sumber: Marketing Blueprint & Product Knowledge Handbook v1.0
   Bahasa: Indonesia. Angka: locale id-ID.
   ════════════════════════════════════════════════════════════════ */
(function () {
  const WA_NUMBER = "6281234567890"; // placeholder CS Jujura
  const fmt = new Intl.NumberFormat("id-ID");
  const rp = (n) => "Rp" + fmt.format(Math.round(n));

  function waLink(text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  const FLORARA = {
    WA_NUMBER,
    rp,
    fmt: (n) => fmt.format(n),
    waLink,

    brand: {
      name: "FLORARA",
      category: "Biang Konsentrat Parfum Laundry",
      maker: "Diproduksi MIB · ekosistem Jujura sejak 2015",
      tagline: "Wanginya tahan lama, hemat hingga 40%.",
    },

    // angka kunci
    nums: {
      metanolPerL: 30000,     // pembanding
      florara1LperL: 17500,   // modal 1L ecer
      florara250perL: 19000,  // modal 250ml
      hematPct: 42,           // 1L ecer vs metanol
      heroPrice: 95000,       // 250ml
      defaultLiter: 40,       // kalkulator default L/bln
    },

    hero: {
      eyebrow: "Biang Konsentrat Parfum Laundry · Water-based",
      headline: "Pangkas biaya parfum laundry hingga 40%.",
      sub: "Florara itu biang-nya — 1 botol dicampur air bersih jadi berliter-liter parfum siap pakai. Wangi tahan lama, bebas apek, tanpa bayar mahal ongkir air.",
      // klaim per botol hero
      proof: "1 botol 250ml → 5 liter parfum siap pakai · modal cuma Rp19.000/liter",
    },

    trust: [
      { icon: "history", label: "Jujura sejak 2015", sub: "Ribuan pelanggan aktif" },
      { icon: "truck", label: "Subsidi ongkir", sub: "s/d Rp20.000 / kg" },
      { icon: "shield", label: "Anti-apek", sub: "Formula anti-bacterial" },
      { icon: "leaf", label: "Water-based", sub: "Lebih aman napas" },
    ],

    // konsep biang konsentrat
    concept: {
      title: "Beli esensnya saja — airnya tambah sendiri",
      body: "Parfum laundry siap pakai isinya mayoritas air: berat dan mahal diongkir. Florara dikirim sebagai biang murni (konsentrat). Air tinggal Anda tambahkan sendiri di tempat. Itulah kenapa modal per liter jauh lebih murah.",
      steps: [
        { n: 1, t: "Tuang biang", d: "Tuang 1 botol Florara ke dalam wadah/jerigen." },
        { n: 2, t: "Tambah air bersih", d: "250ml → 5 liter air · 1 Liter → 20 liter air." },
        { n: 3, t: "Siap semprot", d: "Aduk rata. Semprot 1–2× per pakaian, jarak 20–30 cm." },
      ],
    },

    usp: [
      {
        icon: "lock",
        name: "Aroma-Lock Technology",
        claim: "Wangi tahan lama",
        body: "Molekul wangi mengunci pada serat kain dan aktif setelah air menguap sempurna — aroma tidak cepat hilang.",
      },
      {
        icon: "shield-check",
        name: "Anti-Bacterial Active",
        claim: "Bebas bau apek",
        body: "Menghambat bakteri penyebab bau apek. Air campuran tetap steril, pakaian wangi meski musim lembap.",
      },
      {
        icon: "leaf",
        name: "Safe Breath Formula",
        claim: "Lebih aman napas",
        body: "Berbasis air (water-based), bukan metanol — lebih aman untuk pernapasan karyawan & pelanggan laundry.",
      },
    ],

    aromas: [
      { name: "Sakura", tint: "#F9C5D5", deep: "#C2185B", char: "Floral manis lembut", note: "Universal & populer — pilihan aman." },
      { name: "Cherry Blossom", tint: "#F6B8C8", deep: "#AD1457", char: "Floral manis + buah", note: "Feminin, kesan lembut & manis." },
      { name: "Snappy", tint: "#BFE3D6", deep: "#0F9D58", char: "Segar, bersih, energik", note: "Untuk yang suka aroma fresh & ringan." },
      { name: "Bakkarat", tint: "#E6D6B8", deep: "#9A7B2E", char: "Mewah & elegan", note: "Kesan premium untuk laundry kelas atas." },
      { name: "Clean Satin", tint: "#CDE3EC", deep: "#2D6E8E", char: "Bersih lembut, 'kain baru'", note: "Netral, aman untuk semua kalangan." },
    ],

    compare: {
      head: ["", "Parfum Metanol", "Florara"],
      rows: [
        { k: "Basis", m: "Metanol", f: "Water-based — aman napas", win: true },
        { k: "Bentuk", m: "Siap pakai (berat)", f: "Konsentrat (ringan, hemat ongkir)", win: true },
        { k: "Bau apek", m: "Rentan apek", f: "Anti-bacterial, bebas apek", win: true },
        { k: "Ketahanan aroma", m: "Cepat menguap", f: "Lebih tahan lama", win: true },
        { k: "Modal / liter", m: "± Rp30.000", f: "Rp13.750 – 19.000", win: true },
      ],
    },

    packages: [
      {
        id: "250",
        name: "Biang 250ml",
        role: "Pintu masuk · risiko rendah",
        price: 95000,
        unit: "→ 5 liter parfum siap pakai",
        per: "Modal Rp19.000 / liter",
        badge: null,
        feats: ["Pas untuk 1 jerigen 5L", "Coba tanpa risiko besar", "Di bawah Rp100.000"],
      },
      {
        id: "komplit",
        name: "Paket Coba Komplit",
        role: "Paling laris · upgrade hemat",
        price: 115000,
        unit: "250ml + 3 aroma mini siap semprot",
        per: "GRATIS ONGKIR",
        badge: "PALING LARIS",
        feats: ["Biang 250ml (→ 5L)", "3 aroma mini buat uji hidung", "Gratis ongkir — hemat lagi"],
      },
      {
        id: "1L",
        name: "Biang 1 Liter",
        role: "Mesin profit · paling hemat",
        price: 350000,
        unit: "→ 20 liter parfum siap pakai",
        per: "Modal Rp17.500 / liter",
        badge: null,
        feats: ["Stok sebulan untuk laundry rutin", "Harga turun untuk volume", "Harga agen mulai Rp260rb (>20pcs)"],
      },
    ],

    faq: [
      { q: "Florara langsung disemprot ke baju?", a: "Tidak. Florara adalah biang — dicampur air bersih dulu sesuai takaran (250ml : 5L · 1L : 20L), baru disemprot." },
      { q: "Sekuat parfum metanol?", a: "Aromanya lebih lembut karena pelarutnya air, tapi lebih tahan lama (minim penguapan). Metanol lebih menyengat tapi cepat hilang. Mau lebih kuat? Turunkan rasio air (1:15 atau 1:10)." },
      { q: "Kok hasilnya bisa apek?", a: "Hampir selalu karena salah takar atau air kotor. Pakai takaran benar + air bersih (PDAM/sumur/galon yang tidak berbau & keruh) — dijamin bebas apek." },
      { q: "Berapa lama aroma bertahan?", a: "14 hari di dalam packing, 14 hari bila disimpan di lemari. Saat dipakai untuk aktivitas harian: 1–2 jam tergantung kondisi." },
      { q: "Aman untuk pernapasan?", a: "Lebih aman dari metanol karena water-based (Safe Breath Formula). Hindari kontak langsung ke kulit sensitif/bayi." },
      { q: "Bisa dijual lagi / jadi agen?", a: "Bisa. Ada harga agen bertingkat untuk volume besar (mulai Rp260.000/botol 1L di atas 20 pcs). Tanya CS untuk skema keagenan." },
      { q: "Berapa lama masa simpannya?", a: "Hingga 1 tahun dalam kondisi normal (suhu 22–30°C, tidak kena matahari langsung) — baik biang maupun yang sudah dicampur." },
    ],

    // ── TRUST FACTOR ──────────────────────────────────
    testimonials: [
      { name: "Bu Sari", role: "Laundry Melati", city: "Makassar", quote: "Biaya parfum sebulan turun jauh. Yang bikin lega, nggak ada lagi komplain bau apek dari pelanggan." },
      { name: "Pak Andi", role: "Kiloan Express", city: "Surabaya", quote: "Awalnya ragu water-based bakal tipis. Ternyata wanginya nempel sampai baju diantar ke pelanggan." },
      { name: "Koh Rudi", role: "Agen Laundry Supply", city: "Medan", quote: "Ongkir biang jauh lebih murah. Saya malah jualan lagi ke laundry-laundry sekitar. Cuan dobel." },
    ],

    guarantee: {
      title: "Coba tanpa khawatir",
      sub: "Florara dirancang biar Anda berani beralih dari metanol tanpa rugi.",
      points: [
        { icon: "shield-check", t: "Risiko rendah", d: "Mulai Rp95.000 — di bawah Rp100rb untuk coba." },
        { icon: "spray-can", t: "Zero-error SOP", d: "CS dampingi takaran + QR video tutorial 15 detik." },
        { icon: "truck", t: "Subsidi ongkir", d: "Sampai Rp20.000/kg — beban ongkir kami bantu." },
        { icon: "history", t: "Bisa diretur konsultasi", d: "Hasil kurang pas? CS bantu diagnosa & perbaiki takaran." },
      ],
    },

    maker: {
      title: "Diproduksi resmi oleh MIB · ekosistem Jujura",
      body: "Jujura adalah supplier bahan baku laundry yang sudah berjalan sejak 2015 dengan ribuan pelanggan aktif. Setiap kemasan Florara dilengkapi kontak customer care resmi.",
      stats: [
        { v: "2015", l: "Berdiri" },
        { v: "Ribuan", l: "Pelanggan aktif" },
        { v: "Resmi", l: "Kontak CS di label" },
      ],
    },

    pay: ["QRIS", "Virtual Account", "Transfer Bank", "COD"],
    ship: ["JNE", "J&T", "SiCepat", "Indah Cargo", "Dakota"],

    closing: {
      title: "Coba Florara hari ini — hemat mulai botol pertama.",
      sub: "Risiko rendah, di bawah Rp100.000. Tim CS bantu hitung penghematan sesuai pemakaian laundry Anda.",
    },
  };

  // pesan WA siap-kirim untuk CTA umum
  FLORARA.waGeneral = waLink(
    "Halo Florara, saya pemilik laundry dan tertarik dengan Biang Konsentrat Parfum Florara. Boleh info lengkap & cara pesan?"
  );

  window.FLORARA = FLORARA;
})();
