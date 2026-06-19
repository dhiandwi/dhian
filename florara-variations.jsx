/* ════════════════════════════════════════════════════════════════
   FLORARA — three full landing-page variations
   A · Klinis & Hemat   B · Segar & Hangat   C · Promo Tegas
   Mobile-first; compose window.FLU shared sections.
   ════════════════════════════════════════════════════════════════ */
(function () {
  const F = window.FLORARA;
  const { Icon, SectionHead, WAButton, RatioAnim, Calculator, AromaPicker, VsMetanol, Faq, OrderForm, TrustStrip, Pill, Testimonials, MakerBadge, Guarantee, PaySafe, VideoSpot } = window.FLU;
  const h = React.createElement;
  const Frag = React.Fragment;

  const THEMES = {
    A: { "--accent": "#2563EB", "--accent-2": "#3B82F6", "--accent-deep": "#1D4ED8", "--accent-ink": "#fff", "--ink": "#0F172A", "--muted": "#64748B", "--line": "#E2E8F0", "--card": "#fff", "--tint": "#EFF6FF", "--bg": "#F8FAFC", "--radius": "10px", "--radius-lg": "16px", "--shadow": "0 1px 2px rgba(0,0,0,.06)", fontFamily: '"Geist","Plus Jakarta Sans",sans-serif' },
    B: { "--accent": "#2A8FE0", "--accent-2": "#5DAEEC", "--accent-deep": "#1B6FB8", "--accent-ink": "#fff", "--ink": "#0E2233", "--muted": "#4E667A", "--line": "#D6E6F2", "--card": "#fff", "--tint": "#E8F3FC", "--bg": "#F1F8FE", "--radius": "16px", "--radius-lg": "24px", "--shadow": "0 6px 20px rgba(42,143,224,.1)", fontFamily: '"Plus Jakarta Sans","Geist",sans-serif' },
    C: { "--accent": "#2563EB", "--accent-2": "#60A5FA", "--accent-deep": "#1D4ED8", "--accent-ink": "#fff", "--ink": "#0F172A", "--muted": "#5B6B82", "--line": "#E3E8F0", "--card": "#fff", "--tint": "#EEF4FF", "--bg": "#FFFFFF", "--radius": "12px", "--radius-lg": "16px", "--shadow": "0 2px 10px rgba(0,0,0,.06)", fontFamily: '"Geist","Plus Jakarta Sans",sans-serif' },
  };

  const Sec = ({ style, children }) => h("section", { style: { padding: "36px 20px", ...style } }, children);

  function Wordmark({ light }) {
    return h("div", { style: { display: "flex", alignItems: "center", gap: 9 } },
      h("div", { style: { width: 30, height: 30, borderRadius: 9, background: light ? "rgba(255,255,255,.16)" : "var(--tint)", display: "grid", placeItems: "center", color: light ? "#fff" : "var(--accent-deep,var(--accent))" } }, h(Icon, { name: "droplet2", size: 18 })),
      h("div", { style: { lineHeight: 1 } },
        h("div", { style: { fontSize: 17, fontWeight: 800, letterSpacing: "0.14em", color: light ? "#fff" : "var(--ink)" } }, "FLORARA"),
        h("div", { style: { fontSize: 8.5, fontWeight: 700, letterSpacing: "0.18em", color: light ? "rgba(255,255,255,.7)" : "var(--muted)", marginTop: 2 } }, "BIANG KONSENTRAT")));
  }

  function TopBar({ light }) {
    return h("div", { style: { position: "sticky", top: 0, zIndex: 20, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: light ? "transparent" : "color-mix(in srgb, var(--bg) 86%, transparent)", backdropFilter: "blur(10px)", borderBottom: light ? "none" : "1px solid var(--line)" } },
      h(Wordmark, { light }),
      h("a", { href: F.waGeneral, target: "_blank", rel: "noopener", style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700, textDecoration: "none", color: light ? "#fff" : "var(--accent-deep,var(--accent))", border: "1px solid " + (light ? "rgba(255,255,255,.4)" : "var(--line)"), borderRadius: 999, padding: "7px 13px" } },
        h(Icon, { name: "whatsapp", size: 15 }), "Chat CS"));
  }

  function ProductSlot({ id, h: ht = 260, radius = 18, label }) {
    return h("image-slot", { id, shape: "rounded", radius: String(radius), placeholder: label || "Drop foto produk", style: { display: "block", width: "100%", height: ht + "px" } });
  }

  function PackageCards() {
    return h("div", { style: { display: "grid", gap: 14 } },
      F.packages.map((p) => {
        const hot = !!p.badge;
        return h("div", { key: p.id, style: { position: "relative", borderRadius: "var(--radius-lg)", border: hot ? "2px solid var(--accent)" : "1px solid var(--line)", background: hot ? "color-mix(in srgb, var(--accent) 5%, var(--card))" : "var(--card)", padding: 18, boxShadow: hot ? "0 10px 30px color-mix(in srgb, var(--accent) 22%, transparent)" : "var(--shadow)" } },
          hot ? h("div", { style: { position: "absolute", top: -11, right: 16, background: "var(--accent)", color: "var(--accent-ink)", fontSize: 10.5, fontWeight: 800, letterSpacing: "0.06em", padding: "4px 11px", borderRadius: 999 } }, p.badge) : null,
          h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 } },
            h("div", null,
              h("div", { style: { fontSize: 16.5, fontWeight: 800, color: "var(--ink)" } }, p.name),
              h("div", { style: { fontSize: 12, fontWeight: 600, color: "var(--accent-deep,var(--accent))", marginTop: 2 } }, p.role)),
            h("div", { style: { textAlign: "right" } },
              h("div", { className: "fl-mono", style: { fontSize: 21, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.01em" } }, F.rp(p.price)),
              h("div", { style: { fontSize: 11, color: "var(--muted)", fontWeight: 600 } }, p.per))),
          h("div", { style: { fontSize: 12.5, color: "var(--muted)", margin: "8px 0 12px", fontWeight: 600 } }, p.unit),
          h("ul", { style: { listStyle: "none", margin: "0 0 14px", padding: 0, display: "grid", gap: 7 } },
            p.feats.map((ft, i) => h("li", { key: i, style: { display: "flex", gap: 8, fontSize: 12.5, color: "var(--ink)", alignItems: "flex-start" } },
              h(Icon, { name: "check", size: 15, style: { color: "var(--accent)", flex: "0 0 auto", marginTop: 1 } }), ft))),
          h(WAButton, { label: "Pesan " + p.name, text: "Halo Florara, saya mau pesan " + p.name + " (" + F.rp(p.price) + "). Mohon info ongkir & cara bayar.", block: true, style: hot ? {} : { background: "var(--accent)", boxShadow: "0 4px 14px color-mix(in srgb, var(--accent) 30%, transparent)" } }));
      }));
  }

  function UspGrid() {
    return h("div", { style: { display: "grid", gap: 12 } },
      F.usp.map((u, i) => h("div", { key: i, style: { display: "flex", gap: 14, padding: 16, borderRadius: "var(--radius-lg)", background: "var(--card)", border: "1px solid var(--line)" } },
        h("div", { style: { flex: "0 0 46px", width: 46, height: 46, borderRadius: 14, background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--accent-deep,var(--accent))" } }, h(Icon, { name: u.icon, size: 23 })),
        h("div", null,
          h("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } },
            h("span", { style: { fontSize: 15, fontWeight: 800, color: "var(--ink)" } }, u.name),
            h("span", { style: { fontSize: 11, fontWeight: 700, color: "var(--accent-ink)", background: "var(--accent)", padding: "2px 8px", borderRadius: 999 } }, u.claim)),
          h("p", { style: { margin: "5px 0 0", fontSize: 13, lineHeight: 1.5, color: "var(--muted)" } }, u.body)))));
  }

  function ConceptBlock() {
    return h("div", null,
      h("div", { style: { background: "var(--card)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: "20px 16px", marginBottom: 16 } },
        h(RatioAnim, { liters: 5, bottle: "250ml" })),
      h("div", { style: { display: "grid", gap: 10 } },
        F.concept.steps.map((s) => h("div", { key: s.n, style: { display: "flex", gap: 12, alignItems: "flex-start" } },
          h("div", { className: "fl-mono", style: { flex: "0 0 28px", width: 28, height: 28, borderRadius: 999, background: "var(--accent)", color: "var(--accent-ink)", display: "grid", placeItems: "center", fontSize: 14, fontWeight: 700 } }, s.n),
          h("div", null,
            h("div", { style: { fontSize: 14, fontWeight: 700, color: "var(--ink)" } }, s.t),
            h("div", { style: { fontSize: 12.5, color: "var(--muted)", marginTop: 1 } }, s.d))))));
  }

  function Footer() {
    return h("footer", { style: { padding: "26px 20px 34px", borderTop: "1px solid var(--line)", background: "var(--card)" } },
      h(Wordmark, null),
      h("p", { style: { margin: "12px 0 0", fontSize: 12, lineHeight: 1.6, color: "var(--muted)" } }, F.brand.maker + ". Setiap kemasan dilengkapi kontak CS resmi. Klaim resmi: hemat hingga 40% vs metanol · wangi tahan lama · bebas apek."),
      h("p", { style: { margin: "10px 0 0", fontSize: 11, color: "var(--muted)" } }, "© 2026 Florara · Jujura. Gambar produk bersifat ilustrasi."));
  }

  function TrustStack() {
    return h("div", { style: { display: "grid", gap: 14 } }, h(MakerBadge, null), h(Guarantee, null), h(PaySafe, null));
  }

  /* ══════════ VARIANT A — Klinis & Hemat ══════════ */
  function VariantA() {
    const statBig = { fontSize: 27, fontWeight: 700 };
    return h("div", { className: "fl-root", style: { ...THEMES.A, background: "var(--bg)", color: "var(--ink)", minHeight: "100%", paddingBottom: 70 } },
      h(TopBar, null),
      h(Sec, { style: { paddingTop: 22, paddingBottom: 26 } },
        h(Pill, null, F.hero.eyebrow),
        h("h1", { style: { margin: "14px 0 0", fontSize: 32, lineHeight: 1.08, letterSpacing: "-0.025em", fontWeight: 800, color: "var(--ink)" } }, "Pangkas biaya parfum laundry ", h("span", { style: { color: "var(--accent-deep)" } }, "hingga 40%.")),
        h("p", { style: { margin: "12px 0 0", fontSize: 14.5, lineHeight: 1.55, color: "var(--muted)" } }, F.hero.sub),
        h("div", { style: { margin: "18px 0", borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--line)", background: "var(--card)" } }, h(ProductSlot, { id: "A-hero", h: 230, radius: 0, label: "Drop foto botol Florara 250ml" })),
        h("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 18 } },
          [["40%", "lebih hemat"], ["5 L", "per botol 250ml"], ["Rp19rb", "modal / liter"]].map((s, i) =>
            h("div", { key: i, style: { background: "var(--card)", border: "1px solid var(--line)", borderRadius: 12, padding: "12px 10px", textAlign: "center" } },
              h("div", { className: "fl-mono", style: { ...statBig, color: "var(--accent-deep)" } }, s[0]),
              h("div", { style: { fontSize: 11, color: "var(--muted)", fontWeight: 600, marginTop: 2 } }, s[1])))),
        h("div", { style: { display: "grid", gap: 10 } },
          h(WAButton, { label: "Pesan via WhatsApp", big: true, block: true }),
          h("a", { href: "#pesan-A", style: { textAlign: "center", fontSize: 13.5, fontWeight: 700, color: "var(--accent-deep)", textDecoration: "none", padding: "11px", border: "1px solid var(--line)", borderRadius: "var(--radius)", background: "var(--card)" } }, "Isi form pesan cepat"))),
      h(Sec, { style: { paddingTop: 8 } }, h(TrustStrip, { cols: 2 })),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Cara kerja", title: F.concept.title, sub: F.concept.body }),
        h(ConceptBlock, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Lihat sendiri", title: "Demo: campur & semprot", sub: "30 detik membuktikan zero-error dan wanginya." }),
        h(VideoSpot, { id: "A-vid-demo", label: "Demo pencampuran", dur: "0:30", caption: "Tuang biang \u2192 tambah air bersih \u2192 semprot. Sekali lihat langsung paham." })),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Hitung sendiri", title: "Berapa Anda bisa hemat?", sub: "Geser sesuai pemakaian parfum laundry Anda per bulan." }),
        h(Calculator, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Teknologi", title: "Tiga keunggulan formula", sub: "Bukan sekadar murah — dibuat untuk menjaga retensi pelanggan laundry Anda." }),
        h(UspGrid, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Florara vs Metanol", title: "Kenapa beralih dari metanol?" }),
        h(VsMetanol, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "5 Aroma", title: "Pilih karakter aromanya", sub: "Aroma yang sudah terbukti kuat & stabil." }),
        h(AromaPicker, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Kata mereka", title: "Dipakai pemilik laundry se-Indonesia", sub: "Praktisi yang sudah beralih dari metanol ke Florara." }),
        h(VideoSpot, { id: "A-vid-kol", label: "Testimoni KOL", dur: "1:20", caption: "Pemilik laundry partner berbagi pengalaman nyata pakai Florara." }),
        h("div", { style: { height: 14 } }),
        h(Testimonials, { p: "A" })),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Paket & harga", title: "Mulai dari Rp95.000", sub: "Risiko rendah untuk mencoba — naik volume saat sudah cocok." }),
        h(PackageCards, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Bisa dipercaya", title: "Kenapa laundry percaya Florara", sub: "Merek baru, tapi berdiri di atas ekosistem yang sudah teruji." }),
        h(TrustStack, null)),
      h(Sec, { style: { background: "var(--card)" }, id: "pesan-A" },
        h("a", { id: "pesan-A" }),
        h(SectionHead, { eyebrow: "Pesan cepat", title: "Isi data, lanjut ke WhatsApp" }),
        h(OrderForm, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "FAQ", title: "Pertanyaan yang sering muncul" }),
        h(Faq, null)),
      h(Sec, { style: { background: "var(--tint)", textAlign: "center" } },
        h("h2", { style: { margin: 0, fontSize: 23, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--ink)" } }, F.closing.title),
        h("p", { style: { margin: "10px auto 18px", fontSize: 14, color: "var(--muted)", maxWidth: 380, lineHeight: 1.55 } }, F.closing.sub),
        h(WAButton, { label: "Pesan via WhatsApp", big: true, block: true })),
      h(Footer, null),
      h("div", { style: { position: "sticky", bottom: 0, zIndex: 30, display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "color-mix(in srgb, var(--bg) 92%, transparent)", backdropFilter: "blur(10px)", borderTop: "1px solid var(--line)" } },
        h("div", { style: { lineHeight: 1.1 } },
          h("div", { className: "fl-mono", style: { fontSize: 18, fontWeight: 700, color: "var(--ink)" } }, "Rp95.000"),
          h("div", { style: { fontSize: 10.5, color: "var(--muted)", fontWeight: 600 } }, "Biang 250ml \u2192 5L")),
        h(WAButton, { label: "Pesan sekarang", text: "Halo Florara, saya mau pesan Biang 250ml (Rp95.000). Info ongkir ya.", style: { marginLeft: "auto", flex: 1, background: "var(--accent)", boxShadow: "0 6px 16px rgba(37,99,235,.35)" } })));
  }

  /* ══════════ VARIANT B — Segar & Hangat ══════════ */
  function VariantB() {
    return h("div", { className: "fl-root", style: { ...THEMES.B, background: "var(--bg)", color: "var(--ink)", minHeight: "100%" } },
      h(TopBar, null),
      h("section", { style: { padding: "26px 20px 30px", background: "radial-gradient(120% 90% at 80% 0%, #DCEBFB 0%, var(--bg) 60%)" } },
        h("div", { style: { display: "inline-flex", alignItems: "center", gap: 7, background: "#fff", border: "1px solid var(--line)", borderRadius: 999, padding: "6px 12px", fontSize: 11.5, fontWeight: 700, color: "var(--accent-deep)" } },
          h(Icon, { name: "leaf", size: 14 }), "Water-based · wangi tahan lama"),
        h("h1", { style: { margin: "16px 0 0", fontSize: 33, lineHeight: 1.1, letterSpacing: "-0.02em", fontWeight: 800 } }, "Wangi laundry yang ", h("span", { style: { color: "var(--accent)" } }, "tahan lama"), " & jauh lebih hemat."),
        h("p", { style: { margin: "12px 0 18px", fontSize: 15, lineHeight: 1.55, color: "var(--muted)" } }, F.hero.sub),
        h("div", { style: { position: "relative", borderRadius: 28, overflow: "hidden", boxShadow: "0 18px 40px rgba(42,143,224,.18)", marginBottom: 18 } },
          h(ProductSlot, { id: "B-hero", h: 300, radius: 28, label: "Drop foto produk / lifestyle laundry" }),
          h("div", { style: { position: "absolute", left: 14, bottom: 14, background: "rgba(255,255,255,.92)", backdropFilter: "blur(6px)", borderRadius: 16, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 } },
            h("div", { className: "fl-mono", style: { fontSize: 24, fontWeight: 700, color: "var(--accent-deep)" } }, "5 L"),
            h("div", { style: { fontSize: 11.5, fontWeight: 600, color: "var(--ink)", lineHeight: 1.25 } }, "parfum siap pakai", h("br"), "dari 1 botol 250ml"))),
        h(WAButton, { label: "Pesan via WhatsApp", big: true, block: true }),
        h("a", { href: "#aroma-B", style: { display: "block", textAlign: "center", marginTop: 10, fontSize: 13.5, fontWeight: 700, color: "var(--accent-deep)", textDecoration: "none" } }, "Lihat 5 pilihan aroma ↓")),
      h(Sec, null, h(TrustStrip, { cols: 2 })),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "5 Aroma", title: "Mana favorit pelanggan Anda?", sub: "Pilih karakter — kami bantu rekomendasi 3 aroma berlawanan." }),
        h(AromaPicker, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Cara kerja", title: F.concept.title, sub: F.concept.body }),
        h(ConceptBlock, null)),
      h(Sec, { style: { background: "var(--tint)" } },
        h(SectionHead, { eyebrow: "Lihat sendiri", title: "Demo singkat: tinggal campur air", sub: "Buktikan sendiri betapa mudahnya." }),
        h(VideoSpot, { id: "B-vid-demo", label: "Demo pencampuran", dur: "0:30", caption: "Tuang biang \u2192 tambah air bersih \u2192 semprot. Wangi langsung siap." })),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Teknologi", title: "Lembut di hidung, kuat di kain" }),
        h(UspGrid, null)),
      h(Sec, { style: { background: "var(--tint)" } },
        h(SectionHead, { eyebrow: "Hitung hemat", title: "Lihat penghematan Anda", sub: "Geser sesuai pemakaian per bulan." }),
        h(Calculator, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Florara vs Metanol", title: "Beda nyata dari parfum metanol" }),
        h(VsMetanol, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Kata mereka", title: "Pemilik laundry sudah membuktikan" }),
        h(VideoSpot, { id: "B-vid-kol", label: "Testimoni KOL", dur: "1:20", caption: "Cerita pemilik laundry partner soal wangi yang tahan lama & bebas apek." }),
        h("div", { style: { height: 14 } }),
        h(Testimonials, { p: "B" })),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Paket & harga", title: "Coba dulu, untung kemudian" }),
        h(PackageCards, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Bisa dipercaya", title: "Tenang, Anda dalam tangan yang tepat" }),
        h(TrustStack, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Pesan cepat", title: "Tinggal isi, lanjut chat" }),
        h(OrderForm, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "FAQ", title: "Masih ragu? Ini jawabannya" }),
        h(Faq, null)),
      h("section", { style: { padding: "40px 20px", textAlign: "center", background: "linear-gradient(160deg, var(--accent-deep), var(--accent))", color: "#fff" } },
        h("h2", { style: { margin: 0, fontSize: 25, fontWeight: 800, letterSpacing: "-0.02em" } }, F.closing.title),
        h("p", { style: { margin: "12px auto 20px", fontSize: 14.5, opacity: .92, maxWidth: 360, lineHeight: 1.55 } }, F.closing.sub),
        h(WAButton, { label: "Pesan via WhatsApp", big: true, block: true, style: { background: "#fff", color: "var(--accent-deep)", boxShadow: "0 10px 24px rgba(0,0,0,.2)" } })),
      h(Footer, null));
  }

  /* ══════════ VARIANT C — Promo Tegas ══════════ */
  function VariantC() {
    return h("div", { className: "fl-root", style: { ...THEMES.C, background: "var(--bg)", color: "var(--ink)", minHeight: "100%", paddingBottom: 72 } },
      h("div", { style: { background: "linear-gradient(165deg, #0B2A6B 0%, #1E50C8 100%)", color: "#fff", paddingBottom: 28, borderRadius: "0 0 26px 26px" } },
        h(TopBar, { light: true }),
        h("div", { style: { padding: "8px 20px 0" } },
          h("div", { style: { display: "inline-flex", alignItems: "center", gap: 7, background: "var(--accent)", color: "#fff", borderRadius: 999, padding: "6px 13px", fontSize: 12, fontWeight: 800, letterSpacing: "0.03em" } },
            h(Icon, { name: "zap", size: 14 }), "PROMO AKUISISI · GRATIS ONGKIR"),
          h("h1", { style: { margin: "16px 0 0", fontSize: 34, lineHeight: 1.06, letterSpacing: "-0.025em", fontWeight: 800 } }, "Stop boros parfum metanol."),
          h("p", { style: { margin: "12px 0 18px", fontSize: 15, lineHeight: 1.5, color: "rgba(255,255,255,.85)" } }, "Ganti ke biang konsentrat Florara — wangi tahan lama, bebas apek, dan modalnya jauh lebih murah per liter."),
          h("div", { style: { display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.18)", borderRadius: 16, padding: "14px 16px", marginBottom: 18 } },
            h("div", null,
              h("div", { style: { fontSize: 11, color: "rgba(255,255,255,.6)", fontWeight: 600 } }, "Metanol"),
              h("div", { className: "fl-mono", style: { fontSize: 17, fontWeight: 700, color: "rgba(255,255,255,.65)", textDecoration: "line-through" } }, "Rp30.000/L")),
            h(Icon, { name: "arrow-right", size: 20, style: { color: "var(--accent-2)", flex: "0 0 auto" } }),
            h("div", null,
              h("div", { style: { fontSize: 11, color: "var(--accent-2)", fontWeight: 700 } }, "Florara"),
              h("div", { className: "fl-mono", style: { fontSize: 23, fontWeight: 700, color: "#fff" } }, "Rp17.500/L")),
            h("div", { style: { marginLeft: "auto", background: "var(--accent)", borderRadius: 12, padding: "8px 11px", textAlign: "center" } },
              h("div", { className: "fl-mono", style: { fontSize: 19, fontWeight: 800 } }, "-42%"))),
          h("div", { style: { borderRadius: 18, overflow: "hidden", marginBottom: 18, border: "1px solid rgba(255,255,255,.15)" } }, h(ProductSlot, { id: "C-hero", h: 215, radius: 18, label: "Drop foto botol Florara" })),
          h(WAButton, { label: "Pesan sekarang — Rp95.000", big: true, block: true, style: { background: "var(--accent)", boxShadow: "0 10px 26px rgba(37,99,235,.42)" } }),
          h("div", { style: { textAlign: "center", marginTop: 10, fontSize: 12, color: "rgba(255,255,255,.7)" } }, "Risiko rendah · di bawah Rp100.000 · subsidi ongkir s/d Rp20rb/kg"))),
      h(Sec, { style: { paddingTop: 22 } }, h(TrustStrip, { cols: 2 })),
      h(Sec, { style: { background: "var(--tint)" } },
        h(SectionHead, { eyebrow: "Hitung dulu", title: "Berapa yang Anda buang tiap bulan?", sub: "Geser angka pemakaian — lihat selisihnya langsung." }),
        h(Calculator, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Cara kerja", title: "1 botol = berliter-liter parfum", sub: F.concept.body }),
        h(ConceptBlock, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Lihat sendiri", title: "Tonton demo 30 detik", sub: "Biar nggak ada lagi alasan takut salah takar." }),
        h(VideoSpot, { id: "C-vid-demo", label: "Demo pencampuran", dur: "0:30", caption: "Tuang biang \u2192 tambah air bersih \u2192 semprot. Zero-error." })),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Kenapa Florara", title: "Bukan cuma murah" }),
        h(UspGrid, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Adu langsung", title: "Florara vs parfum metanol" }),
        h(VsMetanol, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "5 Aroma", title: "Pilih aromanya" }),
        h(AromaPicker, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Kata mereka", title: "Sudah dibuktikan ratusan laundry" }),
        h(VideoSpot, { id: "C-vid-kol", label: "Testimoni KOL", dur: "1:20", caption: "Pemilik laundry partner: hemat, wangi tahan lama, bebas apek." }),
        h("div", { style: { height: 14 } }),
        h(Testimonials, { p: "C" })),
      h(Sec, null,
        h(SectionHead, { eyebrow: "Paket & harga", title: "Ambil paket paling laris" }),
        h(PackageCards, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Bisa dipercaya", title: "Aman dari awal sampai barang tiba" }),
        h(TrustStack, null)),
      h(Sec, { style: { background: "var(--card)" } },
        h(SectionHead, { eyebrow: "Pesan cepat", title: "Isi sekarang, CS langsung bantu" }),
        h(OrderForm, null)),
      h(Sec, null,
        h(SectionHead, { eyebrow: "FAQ", title: "Pertanyaan umum" }),
        h(Faq, null)),
      h(Footer, null),
      h("div", { style: { position: "sticky", bottom: 0, zIndex: 30, display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "color-mix(in srgb, var(--bg) 92%, transparent)", backdropFilter: "blur(10px)", borderTop: "1px solid var(--line)" } },
        h("div", { style: { lineHeight: 1.1 } },
          h("div", { className: "fl-mono", style: { fontSize: 18, fontWeight: 700, color: "var(--ink)" } }, "Rp95.000"),
          h("div", { style: { fontSize: 10.5, color: "var(--muted)", fontWeight: 600 } }, "Biang 250ml → 5L")),
        h(WAButton, { label: "Pesan sekarang", text: "Halo Florara, saya mau pesan Biang 250ml (Rp95.000). Info ongkir ya.", style: { marginLeft: "auto", flex: 1, background: "var(--accent)", boxShadow: "0 6px 16px rgba(37,99,235,.35)" } })));
  }

  window.FLORARA_VARIANTS = {
    A: { name: "Klinis & Hemat", desc: "Bersih, data-forward — fokus angka & kepercayaan", Comp: VariantA },
    B: { name: "Segar & Hangat", desc: "Airy & lifestyle — aroma-forward, ramah", Comp: VariantB },
    C: { name: "Promo Tegas", desc: "Direct-response — kontras tinggi, CTA agresif", Comp: VariantC },
  };
})();
