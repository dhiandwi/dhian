/* ════════════════════════════════════════════════════════════════
   FLORARA — shared UI building blocks (theme-agnostic via CSS vars)
   Reads: --accent --accent-2 --accent-ink --ink --muted --line
          --card --tint --radius --radius-lg
   Exports to window.
   ════════════════════════════════════════════════════════════════ */
(function () {
  const { useState, useEffect, useRef } = React;
  const F = window.FLORARA;

  /* ─── ICONS ─────────────────────────────────────────── */
  const STROKE = {
    lock: ["M7 11V7a5 5 0 0 1 10 0v4", "rect:5,11,14,10,2"],
    "shield-check": ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "M9 11.5l2.2 2.2L15.5 9"],
    leaf: ["M11 20A7 7 0 0 1 4 13C4 7 11 4 20 4c0 9-3 16-9 16z", "M4.5 21c3.5-4 6-7.5 7.5-12"],
    truck: ["M1.5 4.5h13v11h-13z", "M14.5 8.5h4l3.5 3.5v3.5h-7.5z", "circle:6,18,2", "circle:18,18,2"],
    history: ["circle:12,12,8.5", "M12 8v4.2l3 1.8"],
    check: ["M20 6L9 17l-5-5"],
    "chevron-down": ["M6 9l6 6 6-6"],
    "arrow-right": ["M5 12h14", "M13 6l6 6-6 6"],
    droplet: ["M12 2.7S5 10.1 5 14.5a7 7 0 1 0 14 0C19 10.1 12 2.7 12 2.7z"],
    wind: ["M4 9h11a3 3 0 1 0-3-3", "M4 14h15a3 3 0 1 1-3 3", "M4 11.5h8"],
    "spray-can": ["M7.5 9h7v12h-7z", "M9 9V6h4v3", "circle:16.5,4.5,0.6", "circle:18.5,6,0.6", "circle:18.5,3,0.6", "circle:20,4.5,0.6"],
    beaker: ["M9 3h6", "M10 3v5.5L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9.5V3", "M7.5 14h9"],
    x: ["M6 6l12 12", "M18 6L6 18"],
    plus: ["M12 6v12", "M6 12h12"],
    minus: ["M6 12h12"],
    calculator: ["rect:4,2.5,16,19,2.5", "M8 7h8", "M8 12h.01", "M12 12h.01", "M16 12v5", "M8 16h.01", "M12 16h.01"],
    flask: ["M9 3h6", "M10 3v5.5L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9.5V3"],
    nose: ["M9 4c-1 3-2 5-3.5 7C4 13 4 16 7 16", "M7 16c0 2 2 3.5 5 3.5s5-1.2 5-3.5"],
  };
  const FILLED = {
    star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 18.6 6.6 20l1-6.1L3.2 9.5l6.1-.9z",
    zap: "M13 2L4 14h6l-1 8 9-12h-6z",
    sparkles: "M12 3l1.7 4.4L18 9l-4.3 1.6L12 15l-1.7-4.4L6 9l4.3-1.6z",
    play: "M8 5v14l11-7z",
    droplet2: "M12 2.7S5 10.1 5 14.5a7 7 0 1 0 14 0C19 10.1 12 2.7 12 2.7z",
  };

  function Icon({ name, size = 20, stroke = 2, style, className }) {
    if (name === "whatsapp") {
      return React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", style, className },
        React.createElement("path", { d: "M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.34 4.96L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.92-7.04A9.9 9.9 0 0 0 12.04 2zm5.8 14.06c-.25.69-1.44 1.32-1.98 1.36-.53.05-.53.42-3.35-.7-2.82-1.12-4.6-3.99-4.74-4.18-.14-.18-1.13-1.5-1.13-2.86s.71-2.03.97-2.31c.25-.28.55-.35.74-.35l.53.01c.17.01.4-.06.62.48.25.6.83 2.06.9 2.2.07.14.12.32.02.5-.09.18-.14.29-.28.45l-.42.49c-.14.14-.28.29-.12.57.17.28.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.29 1.41.28.14.45.12.62-.07.17-.18.71-.83.9-1.11.18-.28.37-.23.62-.14.25.09 1.61.76 1.89.9.28.14.46.21.53.32.07.12.07.65-.18 1.34z" }));
    }
    const fillD = FILLED[name];
    if (fillD) {
      return React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", style, className },
        React.createElement("path", { d: fillD }));
    }
    const parts = STROKE[name] || STROKE.check;
    const kids = parts.map((p, i) => {
      if (p.startsWith("rect:")) {
        const [x, y, w, h, r] = p.slice(5).split(",").map(Number);
        return React.createElement("rect", { key: i, x, y, width: w, height: h, rx: r || 0 });
      }
      if (p.startsWith("circle:")) {
        const [cx, cy, r] = p.slice(7).split(",").map(Number);
        return React.createElement("circle", { key: i, cx, cy, r });
      }
      return React.createElement("path", { key: i, d: p });
    });
    return React.createElement("svg", {
      width: size, height: size, viewBox: "0 0 24 24", fill: "none",
      stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round", style, className,
    }, kids);
  }

  /* ─── HOOKS ─────────────────────────────────────────── */
  function useInView(opts = {}) {
    const ref = useRef(null);
    const [seen, setSeen] = useState(false);
    useEffect(() => {
      const el = ref.current;
      if (!el || seen) return;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } });
      }, { threshold: opts.threshold ?? 0.3, root: opts.root ?? null });
      io.observe(el);
      return () => io.disconnect();
    }, [seen]);
    return [ref, seen];
  }

  function useCountUp(target, run, dur = 900) {
    const [v, setV] = useState(0);
    const fromRef = useRef(0);
    useEffect(() => {
      if (!run) return;
      const from = fromRef.current;
      const start = performance.now();
      let raf;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const e = 1 - Math.pow(1 - t, 3);
        setV(from + (target - from) * e);
        if (t < 1) raf = requestAnimationFrame(tick);
        else fromRef.current = target;
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [target, run]);
    return v;
  }

  /* ─── small atoms ───────────────────────────────────── */
  function Pill({ children, tone = "accent", style }) {
    const map = {
      accent: { bg: "var(--tint)", fg: "var(--accent-deep, var(--accent))" },
      solid: { bg: "var(--accent)", fg: "var(--accent-ink)" },
      ghost: { bg: "transparent", fg: "var(--muted)", bd: "1px solid var(--line)" },
    };
    const s = map[tone];
    return React.createElement("span", {
      style: {
        display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 700,
        letterSpacing: "0.04em", textTransform: "uppercase", padding: "5px 11px", borderRadius: 999,
        background: s.bg, color: s.fg, border: s.bd || "none", ...style,
      },
    }, children);
  }

  function SectionHead({ eyebrow, title, sub, align = "left" }) {
    return React.createElement("div", { style: { textAlign: align, marginBottom: 18, display: "grid", gap: 8, justifyItems: align === "center" ? "center" : "start" } },
      eyebrow && React.createElement(Pill, null, eyebrow),
      React.createElement("h2", { style: { margin: 0, fontSize: 24, lineHeight: 1.15, letterSpacing: "-0.02em", fontWeight: 800, color: "var(--ink)" } }, title),
      sub && React.createElement("p", { style: { margin: 0, fontSize: 14.5, lineHeight: 1.55, color: "var(--muted)", maxWidth: 460 } }, sub)
    );
  }

  /* ─── WhatsApp CTA button ───────────────────────────── */
  function WAButton({ label = "Pesan via WhatsApp", text, big, block, style }) {
    return React.createElement("a", {
      href: text ? F.waLink(text) : F.waGeneral, target: "_blank", rel: "noopener",
      className: "fl-wa-btn",
      style: {
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 9,
        background: "#22A45D", color: "#fff", fontWeight: 700, textDecoration: "none",
        padding: big ? "15px 24px" : "12px 18px", borderRadius: "var(--radius)",
        fontSize: big ? 16 : 14.5, width: block ? "100%" : "auto",
        boxShadow: "0 6px 18px rgba(34,164,93,0.32)", ...style,
      },
    }, React.createElement(Icon, { name: "whatsapp", size: big ? 22 : 19 }), label);
  }

  /* ─── RATIO ANIMATION (1 botol → N liter) ───────────── */
  function RatioAnim({ liters = 5, bottle = "250ml" }) {
    const [ref, seen] = useInView({ threshold: 0.4 });
    const n = useCountUp(liters, seen, 1100);
    const fillH = seen ? 84 : 0;
    return React.createElement("div", { ref, style: { display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 18, padding: "8px 0" } },
      // bottle
      React.createElement("div", { style: { display: "grid", justifyItems: "center", gap: 8 } },
        React.createElement("div", { style: { position: "relative", width: 46, height: 92 } },
          React.createElement("div", { style: { position: "absolute", left: 16, top: -10, width: 14, height: 12, background: "var(--accent)", borderRadius: "3px 3px 0 0" } }),
          React.createElement("div", { style: { position: "absolute", inset: 0, top: 8, border: "2.5px solid var(--accent)", borderRadius: "8px 8px 12px 12px", background: "var(--tint)", overflow: "hidden" } },
            React.createElement("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, height: seen ? "12%" : "70%", background: "var(--accent)", opacity: 0.85, transition: "height 1s ease 0.2s" } })
          )
        ),
        React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--muted)" } }, "Biang " + bottle)
      ),
      // plus water
      React.createElement("div", { style: { display: "grid", justifyItems: "center", gap: 4, color: "var(--muted)", paddingBottom: 22 } },
        React.createElement(Icon, { name: "plus", size: 18 }),
        React.createElement("span", { style: { fontSize: 10.5, fontWeight: 700 } }, "AIR")
      ),
      // jug fills
      React.createElement("div", { style: { display: "grid", justifyItems: "center", gap: 8 } },
        React.createElement("div", { style: { position: "relative", width: 96, height: 104, border: "2.5px solid var(--accent)", borderRadius: "6px 6px 14px 14px", overflow: "hidden", background: "var(--card)" } },
          React.createElement("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, height: fillH + "%", background: "linear-gradient(180deg, var(--accent-2,var(--accent)), var(--accent))", transition: "height 1.1s cubic-bezier(.22,1,.36,1) 0.15s" } }),
          React.createElement("div", { className: "fl-mono", style: { position: "absolute", inset: 0, display: "grid", placeItems: "center", color: seen ? "#fff" : "var(--accent)", fontSize: 26, fontWeight: 700, transition: "color .8s", zIndex: 2 } }, Math.round(n) + " L")
        ),
        React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--muted)" } }, "Parfum siap pakai")
      )
    );
  }

  /* ─── SAVINGS CALCULATOR ─────────────────────────────── */
  function Calculator() {
    const [L, setL] = useState(F.nums.defaultLiter);
    const metanol = L * F.nums.metanolPerL;
    const florara = L * F.nums.florara1LperL;
    const hemat = metanol - florara;
    const pct = Math.round((hemat / metanol) * 100);
    const maxBar = metanol;
    return React.createElement("div", { style: { background: "var(--card)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: 20, boxShadow: "var(--shadow,0 1px 2px rgba(0,0,0,.05))" } },
      React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 } },
        React.createElement("label", { style: { fontSize: 13, fontWeight: 700, color: "var(--ink)" } }, "Pemakaian parfum / bulan"),
        React.createElement("span", { className: "fl-mono", style: { fontSize: 20, fontWeight: 700, color: "var(--accent-deep,var(--accent))" } }, L + " L")
      ),
      React.createElement("input", {
        type: "range", min: 10, max: 300, step: 5, value: L,
        onChange: (e) => setL(+e.target.value),
        className: "fl-range", style: { width: "100%", accentColor: "var(--accent)", margin: "8px 0 18px" },
      }),
      // bars
      React.createElement(Bar, { label: "Parfum metanol", value: metanol, max: maxBar, color: "#C0563B", strike: true }),
      React.createElement(Bar, { label: "Florara", value: florara, max: maxBar, color: "var(--accent)" }),
      // result
      React.createElement("div", { style: { marginTop: 16, padding: "14px 16px", borderRadius: "var(--radius)", background: "var(--tint)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } },
        React.createElement("div", null,
          React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", fontWeight: 600 } }, "Hemat per bulan"),
          React.createElement("div", { className: "fl-mono", style: { fontSize: 24, fontWeight: 700, color: "var(--accent-deep,var(--accent))", letterSpacing: "-0.01em" } }, F.rp(hemat))
        ),
        React.createElement("div", { style: { textAlign: "right" } },
          React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", fontWeight: 600 } }, "Setahun ≈ " + F.rp(hemat * 12)),
          React.createElement("div", { style: { display: "inline-flex", alignItems: "center", gap: 5, marginTop: 3, background: "var(--accent)", color: "var(--accent-ink)", padding: "3px 10px", borderRadius: 999, fontSize: 13, fontWeight: 800 } },
            React.createElement(Icon, { name: "zap", size: 14 }), "Hemat " + pct + "%")
        )
      ),
      React.createElement("p", { style: { margin: "10px 2px 0", fontSize: 11.5, color: "var(--muted)", lineHeight: 1.5 } }, "Hitungan: metanol ±Rp30.000/L vs Florara (1L) Rp17.500/L. Modal riil bisa lebih murah lagi untuk pembelian volume.")
    );
  }
  function Bar({ label, value, max, color, strike }) {
    const w = Math.max(6, (value / max) * 100);
    return React.createElement("div", { style: { marginBottom: 12 } },
      React.createElement("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 5 } },
        React.createElement("span", { style: { fontSize: 12.5, fontWeight: 600, color: "var(--ink)" } }, label),
        React.createElement("span", { className: "fl-mono", style: { fontSize: 12.5, fontWeight: 700, color: strike ? "var(--muted)" : "var(--ink)", textDecoration: strike ? "line-through" : "none" } }, F.rp(value))
      ),
      React.createElement("div", { style: { height: 12, borderRadius: 999, background: "var(--line)", overflow: "hidden" } },
        React.createElement("div", { style: { height: "100%", width: w + "%", borderRadius: 999, background: color, transition: "width .5s cubic-bezier(.22,1,.36,1)" } }))
    );
  }

  /* ─── AROMA PICKER ──────────────────────────────────── */
  function AromaPicker() {
    const [i, setI] = useState(0);
    const a = F.aromas[i];
    return React.createElement("div", null,
      React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 } },
        F.aromas.map((x, idx) => React.createElement("button", {
          key: x.name, onClick: () => setI(idx),
          style: {
            cursor: "pointer", border: idx === i ? "2px solid var(--accent)" : "1px solid var(--line)",
            background: idx === i ? "var(--tint)" : "var(--card)", color: "var(--ink)",
            padding: "8px 13px", borderRadius: 999, fontSize: 13, fontWeight: idx === i ? 700 : 600,
            display: "inline-flex", alignItems: "center", gap: 7, transition: "all .15s",
          },
        },
          React.createElement("span", { style: { width: 12, height: 12, borderRadius: 999, background: x.tint, border: "1px solid rgba(0,0,0,.12)" } }),
          x.name))
      ),
      React.createElement("div", { key: a.name, className: "fl-fade", style: { display: "flex", gap: 16, alignItems: "center", padding: 18, borderRadius: "var(--radius-lg)", background: "linear-gradient(135deg," + a.tint + "55, var(--card))", border: "1px solid var(--line)" } },
        React.createElement("div", { style: { flex: "0 0 64px", width: 64, height: 64, borderRadius: 18, background: a.tint, display: "grid", placeItems: "center", boxShadow: "inset 0 -8px 16px rgba(0,0,0,.08)" } },
          React.createElement(Icon, { name: "droplet2", size: 30, style: { color: a.deep } })),
        React.createElement("div", null,
          React.createElement("div", { style: { fontSize: 18, fontWeight: 800, color: "var(--ink)" } }, a.name),
          React.createElement("div", { style: { fontSize: 13, fontWeight: 700, color: a.deep, margin: "1px 0 5px" } }, a.char),
          React.createElement("div", { style: { fontSize: 13, color: "var(--muted)", lineHeight: 1.45 } }, a.note))
      )
    );
  }

  /* ─── COMPARISON vs METANOL ─────────────────────────── */
  function VsMetanol() {
    const c = F.compare;
    return React.createElement("div", { style: { borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--line)", background: "var(--card)" } },
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1.1fr 1fr 1.2fr" } },
        [c.head[0], c.head[1], c.head[2]].map((h, idx) => React.createElement("div", {
          key: idx, style: {
            padding: "11px 12px", fontSize: 12.5, fontWeight: 800,
            background: idx === 2 ? "var(--accent)" : "var(--tint)",
            color: idx === 2 ? "var(--accent-ink)" : "var(--muted)",
            textAlign: idx === 0 ? "left" : "center",
          },
        }, h || "")),
        c.rows.map((r, ri) => [
          React.createElement("div", { key: "k" + ri, style: cellStyle(ri, "k") }, r.k),
          React.createElement("div", { key: "m" + ri, style: { ...cellStyle(ri, "m"), color: "var(--muted)", textAlign: "center" } }, r.m),
          React.createElement("div", { key: "f" + ri, style: { ...cellStyle(ri, "f"), textAlign: "center", fontWeight: 700, color: "var(--ink)", background: ri % 2 ? "var(--tint)" : "color-mix(in srgb, var(--accent) 7%, var(--card))" } },
            React.createElement("span", { style: { display: "inline-flex", gap: 5, alignItems: "center", justifyContent: "center", flexWrap: "wrap" } },
              React.createElement(Icon, { name: "check", size: 13, style: { color: "var(--accent)", flex: "0 0 auto" } }), r.f)),
        ]).flat()
      )
    );
    function cellStyle(ri) {
      return { padding: "11px 12px", fontSize: 12.5, borderTop: "1px solid var(--line)", display: "flex", alignItems: "center", color: "var(--ink)", fontWeight: 600, justifyContent: "flex-start" };
    }
  }

  /* ─── FAQ ACCORDION ─────────────────────────────────── */
  function Faq() {
    const [open, setOpen] = useState(0);
    return React.createElement("div", { style: { display: "grid", gap: 10 } },
      F.faq.map((f, i) => {
        const on = open === i;
        return React.createElement("div", { key: i, style: { border: "1px solid var(--line)", borderRadius: "var(--radius)", background: "var(--card)", overflow: "hidden" } },
          React.createElement("button", {
            onClick: () => setOpen(on ? -1 : i),
            style: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "14px 16px", background: "none", border: "none", cursor: "pointer", textAlign: "left", color: "var(--ink)", fontSize: 14, fontWeight: 700 },
          },
            f.q,
            React.createElement(Icon, { name: "chevron-down", size: 18, style: { flex: "0 0 auto", color: "var(--accent)", transition: "transform .2s", transform: on ? "rotate(180deg)" : "none" } })),
          React.createElement("div", { style: { maxHeight: on ? 240 : 0, overflow: "hidden", transition: "max-height .28s ease" } },
            React.createElement("p", { style: { margin: 0, padding: "0 16px 15px", fontSize: 13.5, lineHeight: 1.55, color: "var(--muted)" } }, f.a))
        );
      })
    );
  }

  /* ─── QUICK ORDER FORM ──────────────────────────────── */
  function OrderForm() {
    const [d, setD] = useState({ nama: "", wa: "", kota: "", paket: F.packages[1].name, aroma: F.aromas[0].name });
    const set = (k) => (e) => setD({ ...d, [k]: e.target.value });
    const msg = "Halo Florara, saya mau pesan:\n• Nama: " + (d.nama || "-") + "\n• WhatsApp: " + (d.wa || "-") + "\n• Kota: " + (d.kota || "-") + "\n• Paket: " + d.paket + "\n• Aroma: " + d.aroma + "\nMohon info ongkir & cara bayar ya.";
    const inp = { width: "100%", padding: "11px 13px", borderRadius: "var(--radius)", border: "1px solid var(--line)", background: "var(--card)", color: "var(--ink)", fontSize: 14, fontFamily: "inherit" };
    return React.createElement("div", { style: { display: "grid", gap: 10 } },
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 } },
        React.createElement("input", { style: inp, placeholder: "Nama", value: d.nama, onChange: set("nama") }),
        React.createElement("input", { style: inp, placeholder: "No. WhatsApp", value: d.wa, onChange: set("wa"), inputMode: "tel" })
      ),
      React.createElement("input", { style: inp, placeholder: "Kota", value: d.kota, onChange: set("kota") }),
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 } },
        React.createElement("select", { style: inp, value: d.paket, onChange: set("paket") }, F.packages.map((p) => React.createElement("option", { key: p.id, value: p.name }, p.name))),
        React.createElement("select", { style: inp, value: d.aroma, onChange: set("aroma") }, F.aromas.map((a) => React.createElement("option", { key: a.name, value: a.name }, a.name)))
      ),
      React.createElement(WAButton, { label: "Kirim pesanan via WhatsApp", text: msg, block: true, big: true }),
      React.createElement("p", { style: { margin: "2px 2px 0", fontSize: 11.5, color: "var(--muted)", textAlign: "center" } }, "Pesanan diteruskan ke CS — dibantu hitung ongkir & penghematan.")
    );
  }

  /* ─── Trust strip ───────────────────────────────────── */
  function TrustStrip({ cols = 2 }) {
    return React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(" + cols + ",1fr)", gap: 10 } },
      F.trust.map((t, i) => React.createElement("div", { key: i, style: { display: "flex", gap: 10, alignItems: "center", padding: "12px 13px", borderRadius: "var(--radius)", background: "var(--card)", border: "1px solid var(--line)" } },
        React.createElement("div", { style: { flex: "0 0 34px", width: 34, height: 34, borderRadius: 10, background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--accent-deep,var(--accent))" } }, React.createElement(Icon, { name: t.icon, size: 18 })),
        React.createElement("div", null,
          React.createElement("div", { style: { fontSize: 12.5, fontWeight: 700, color: "var(--ink)", lineHeight: 1.1 } }, t.label),
          React.createElement("div", { style: { fontSize: 11, color: "var(--muted)", marginTop: 2 } }, t.sub))))
    );
  }

  /* ─── TESTIMONIALS ──────────────────────────────────── */
  function Testimonials({ p = "x" }) {
    return React.createElement("div", { style: { display: "grid", gap: 12 } },
      F.testimonials.map((t, i) => React.createElement("div", { key: i, style: { background: "var(--card)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: 16, boxShadow: "var(--shadow,0 1px 2px rgba(0,0,0,.05))" } },
        React.createElement("div", { style: { display: "flex", gap: 11, alignItems: "center", marginBottom: 10 } },
          React.createElement("image-slot", { id: p + "-tm-" + i, shape: "circle", placeholder: "Foto", style: { width: "44px", height: "44px", flex: "0 0 44px" } }),
          React.createElement("div", { style: { flex: 1 } },
            React.createElement("div", { style: { fontSize: 13.5, fontWeight: 800, color: "var(--ink)" } }, t.name),
            React.createElement("div", { style: { fontSize: 11.5, color: "var(--muted)", fontWeight: 600 } }, t.role + " · " + t.city)),
          React.createElement("div", { style: { display: "flex", gap: 1, color: "var(--accent)" } },
            [0, 1, 2, 3, 4].map((s) => React.createElement(Icon, { key: s, name: "star", size: 13 })))),
        React.createElement("p", { style: { margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "var(--ink)" } }, "“" + t.quote + "”"))),
      React.createElement("p", { style: { margin: "2px 2px 0", fontSize: 11, color: "var(--muted)", textAlign: "center" } }, "Testimoni ilustrasi — ganti dengan testimoni & foto pelanggan asli Anda."));
  }

  /* ─── MAKER / LEGITIMACY BADGE ──────────────────────── */
  function MakerBadge() {
    return React.createElement("div", { style: { background: "var(--card)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: 18, boxShadow: "var(--shadow,0 1px 2px rgba(0,0,0,.05))" } },
      React.createElement("div", { style: { display: "flex", gap: 11, alignItems: "flex-start", marginBottom: 14 } },
        React.createElement("div", { style: { flex: "0 0 40px", width: 40, height: 40, borderRadius: 12, background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--accent-deep,var(--accent))" } }, React.createElement(Icon, { name: "shield-check", size: 22 })),
        React.createElement("div", null,
          React.createElement("div", { style: { fontSize: 15, fontWeight: 800, color: "var(--ink)", lineHeight: 1.25 } }, F.maker.title),
          React.createElement("p", { style: { margin: "5px 0 0", fontSize: 12.5, lineHeight: 1.5, color: "var(--muted)" } }, F.maker.body))),
      React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "var(--line)", borderRadius: "var(--radius)", overflow: "hidden" } },
        F.maker.stats.map((s, i) => React.createElement("div", { key: i, style: { background: "var(--card)", padding: "11px 8px", textAlign: "center" } },
          React.createElement("div", { className: "fl-mono", style: { fontSize: 17, fontWeight: 700, color: "var(--accent-deep,var(--accent))" } }, s.v),
          React.createElement("div", { style: { fontSize: 10.5, color: "var(--muted)", fontWeight: 600, marginTop: 2 } }, s.l)))),
      React.createElement("div", { style: { display: "flex", gap: 12, alignItems: "center", marginTop: 14, padding: "10px 12px", borderRadius: "var(--radius)", background: "var(--tint)" } },
        React.createElement("image-slot", { id: "qr-tutorial", shape: "rounded", radius: "8", placeholder: "QR", style: { width: "54px", height: "54px", flex: "0 0 54px" } }),
        React.createElement("div", null,
          React.createElement("div", { style: { fontSize: 12.5, fontWeight: 700, color: "var(--ink)" } }, "Scan: video tutorial takaran 15 detik"),
          React.createElement("div", { style: { fontSize: 11.5, color: "var(--muted)", marginTop: 2 } }, "Pencampuran zero-error — hasil dijamin konsisten."))));
  }

  /* ─── GUARANTEE / RISK REVERSAL ─────────────────────── */
  function Guarantee() {
    return React.createElement("div", { style: { background: "var(--card)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: 18, boxShadow: "var(--shadow,0 1px 2px rgba(0,0,0,.05))" } },
      React.createElement("div", { style: { fontSize: 16, fontWeight: 800, color: "var(--ink)" } }, F.guarantee.title),
      React.createElement("p", { style: { margin: "4px 0 14px", fontSize: 12.5, color: "var(--muted)", lineHeight: 1.5 } }, F.guarantee.sub),
      React.createElement("div", { style: { display: "grid", gap: 12 } },
        F.guarantee.points.map((g, i) => React.createElement("div", { key: i, style: { display: "flex", gap: 11, alignItems: "flex-start" } },
          React.createElement("div", { style: { flex: "0 0 34px", width: 34, height: 34, borderRadius: 10, background: "var(--tint)", display: "grid", placeItems: "center", color: "var(--accent-deep,var(--accent))" } }, React.createElement(Icon, { name: g.icon, size: 17 })),
          React.createElement("div", null,
            React.createElement("div", { style: { fontSize: 13.5, fontWeight: 700, color: "var(--ink)" } }, g.t),
            React.createElement("div", { style: { fontSize: 12, color: "var(--muted)", marginTop: 1, lineHeight: 1.45 } }, g.d))))));
  }

  /* ─── PAYMENT & SHIPPING SAFETY ─────────────────────── */
  function PaySafe() {
    const chip = { display: "inline-flex", alignItems: "center", padding: "7px 12px", borderRadius: 999, border: "1px solid var(--line)", background: "var(--card)", fontSize: 12, fontWeight: 700, color: "var(--ink)" };
    const Row = (label, items) => React.createElement("div", { style: { marginBottom: 10 } },
      React.createElement("div", { style: { fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 7 } }, label),
      React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 7 } }, items.map((x, i) => React.createElement("span", { key: i, style: chip }, x))));
    return React.createElement("div", { style: { background: "var(--tint)", borderRadius: "var(--radius-lg)", padding: 16 } },
      React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 7, marginBottom: 12, color: "var(--accent-deep,var(--accent))", fontSize: 13, fontWeight: 800 } },
        React.createElement(Icon, { name: "lock", size: 16 }), "Pembayaran & pengiriman aman"),
      Row("Bayar pakai", F.pay),
      Row("Dikirim via", F.ship));
  }

  /* ─── VIDEO SPOT (poster + play → lightbox) ─────────── */
  function VideoSpot({ id, label = "Video", dur = "0:30", caption, src, ratio = "16 / 9" }) {
    const [open, setOpen] = useState(false);
    const chip = { display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 9px", borderRadius: 999, background: "rgba(8,15,12,.62)", color: "#fff", fontSize: 11, fontWeight: 700, backdropFilter: "blur(4px)" };
    return React.createElement(React.Fragment, null,
      React.createElement("div", { style: { position: "relative", borderRadius: "var(--radius-lg)", overflow: "hidden", border: "1px solid var(--line)", aspectRatio: ratio, background: "#0E1712" } },
        React.createElement("image-slot", { id, shape: "rect", placeholder: "Drop thumbnail video", style: { position: "absolute", inset: 0, width: "100%", height: "100%" } }),
        React.createElement("button", { onClick: () => setOpen(true), "aria-label": "Putar video",
          style: { position: "absolute", inset: 0, border: "none", cursor: "pointer", background: "linear-gradient(180deg, rgba(8,15,12,.05), rgba(8,15,12,.45))", display: "grid", placeItems: "center" } },
          React.createElement("span", { style: { width: 58, height: 58, borderRadius: 999, background: "rgba(255,255,255,.94)", display: "grid", placeItems: "center", boxShadow: "0 8px 24px rgba(0,0,0,.35)", color: "var(--accent-deep,var(--accent))" } },
            React.createElement(Icon, { name: "play", size: 26, style: { marginLeft: 3 } }))),
        React.createElement("div", { style: { position: "absolute", left: 10, bottom: 10, ...chip } }, label),
        React.createElement("div", { style: { position: "absolute", right: 10, bottom: 10, ...chip } }, dur)),
      caption ? React.createElement("p", { style: { margin: "9px 2px 0", fontSize: 12.5, color: "var(--muted)", lineHeight: 1.5 } }, caption) : null,
      open ? React.createElement("div", { onClick: (e) => { if (e.target === e.currentTarget) setOpen(false); },
        style: { position: "fixed", inset: 0, zIndex: 200, background: "rgba(6,12,9,.86)", backdropFilter: "blur(6px)", display: "grid", placeItems: "center", padding: 18 } },
        React.createElement("div", { style: { position: "relative", width: "100%", maxWidth: 560 } },
          React.createElement("button", { onClick: () => setOpen(false), style: { position: "absolute", top: -42, right: 0, width: 34, height: 34, borderRadius: 9, border: "1px solid rgba(255,255,255,.3)", background: "rgba(255,255,255,.1)", color: "#fff", cursor: "pointer", display: "grid", placeItems: "center" } }, React.createElement(Icon, { name: "x", size: 18 })),
          src
            ? React.createElement("video", { src, controls: true, autoPlay: true, playsInline: true, style: { width: "100%", borderRadius: 14, background: "#000", display: "block" } })
            : React.createElement("div", { style: { aspectRatio: ratio, borderRadius: 14, background: "#0E1712", border: "1px dashed rgba(255,255,255,.25)", display: "grid", placeItems: "center", textAlign: "center", padding: 24 } },
                React.createElement("div", null,
                  React.createElement(Icon, { name: "play", size: 30, style: { color: "rgba(255,255,255,.6)" } }),
                  React.createElement("div", { style: { color: "#fff", fontSize: 14, fontWeight: 700, marginTop: 10 } }, "Video belum disambungkan"),
                  React.createElement("div", { style: { color: "rgba(255,255,255,.6)", fontSize: 12.5, marginTop: 4, maxWidth: 320 } }, "Sambungkan file / link video (YouTube / MP4) Florara Anda di sini."))))) : null);
  }

  window.FLU = { Icon, useInView, useCountUp, Pill, SectionHead, WAButton, RatioAnim, Calculator, AromaPicker, VsMetanol, Faq, OrderForm, TrustStrip, Testimonials, MakerBadge, Guarantee, PaySafe, VideoSpot };
})();
