/* ════════════════════════════════════════════════════════════════
   FLORARA — comparison board: 3 mobile variations side-by-side
   + fullscreen focus overlay (interactive, scrollable).
   ════════════════════════════════════════════════════════════════ */
(function () {
  const { useState, useEffect } = React;
  const V = window.FLORARA_VARIANTS;
  const KEYS = ["A", "B", "C"];

  function Phone({ k, w = 390, h = 768, screenRef }) {
    const { Comp } = V[k];
    return React.createElement("div", { style: { width: w + 14, flex: "0 0 auto" } },
      React.createElement("div", { style: { background: "#0E1411", borderRadius: 40, padding: 7, boxShadow: "0 24px 60px rgba(7,30,21,.28), 0 4px 12px rgba(0,0,0,.18)" } },
        React.createElement("div", { className: "fl-screen", ref: screenRef, style: { width: w, height: h, borderRadius: 33, overflow: "hidden", overflowY: "auto", background: "#fff", position: "relative" } },
          React.createElement(Comp, null))));
  }

  function LabelCard({ k }) {
    const v = V[k];
    const tint = { A: "#2563EB", B: "#2A8FE0", C: "#1D4ED8" }[k];
    return React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 11, marginBottom: 14, padding: "0 4px" } },
      React.createElement("div", { style: { flex: "0 0 34px", width: 34, height: 34, borderRadius: 10, background: tint, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 16, fontFamily: "Geist, sans-serif" } }, k),
      React.createElement("div", null,
        React.createElement("div", { style: { fontSize: 15, fontWeight: 800, color: "#111827", letterSpacing: "-0.01em" } }, v.name),
        React.createElement("div", { style: { fontSize: 11.5, color: "#6B7280", marginTop: 1 } }, v.desc)));
  }

  function App() {
    const [focus, setFocus] = useState(null); // index 0..2 or null
    useEffect(() => {
      const onKey = (e) => {
        if (focus == null) return;
        if (e.key === "Escape") setFocus(null);
        if (e.key === "ArrowRight") setFocus((f) => (f + 1) % 3);
        if (e.key === "ArrowLeft") setFocus((f) => (f + 2) % 3);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [focus]);

    return React.createElement("div", { style: { minHeight: "100vh", background: "#EAEEF1", fontFamily: "Geist, 'Plus Jakarta Sans', sans-serif" } },
      // header
      React.createElement("header", { style: { padding: "30px 32px 8px", maxWidth: 1320, margin: "0 auto" } },
        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" } },
          React.createElement("div", { style: { width: 34, height: 34, borderRadius: 10, background: "#2563EB", display: "grid", placeItems: "center" } },
            React.createElement(window.FLU.Icon, { name: "droplet2", size: 20, style: { color: "#fff" } })),
          React.createElement("h1", { style: { margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em", color: "#0E1411" } }, "Florara — Landing Page Iklan"),
          React.createElement("span", { style: { fontSize: 12.5, fontWeight: 700, color: "#fff", background: "#2563EB", padding: "4px 10px", borderRadius: 999 } }, "3 variasi")),
        React.createElement("p", { style: { margin: "10px 0 0", fontSize: 13.5, color: "#4B5563", maxWidth: 760, lineHeight: 1.55 } },
          "Tiga arah visual untuk halaman iklan Biang Konsentrat Florara (mobile-first, cold traffic Meta Ads). Semua interaktif: geser kalkulator hemat, pilih aroma, buka FAQ. Klik ",
          React.createElement("b", null, "“Lihat penuh”"), " untuk membuka satu variasi besar dan men-scroll. Slot foto bisa diisi sendiri (drag gambar).")),
      // board
      React.createElement("div", { style: { overflowX: "auto", padding: "22px 32px 56px" } },
        React.createElement("div", { style: { display: "flex", gap: 30, minWidth: "min-content", margin: "0 auto", width: "fit-content" } },
          KEYS.map((k, i) => React.createElement("div", { key: k },
            React.createElement(LabelCard, { k }),
            React.createElement(Phone, { k }),
            React.createElement("button", { onClick: () => setFocus(i), className: "fl-focus-btn",
              style: { marginTop: 14, width: "100%", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "10px", borderRadius: 10, border: "1px solid #D5DBE0", background: "#fff", color: "#111827", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" } },
              React.createElement(window.FLU.Icon, { name: "arrow-right", size: 15, style: { color: "#2563EB" } }), "Lihat penuh"))))),
      // focus overlay
      focus != null && React.createElement(FocusOverlay, { idx: focus, setFocus }));
  }

  function FocusOverlay({ idx, setFocus }) {
    const k = KEYS[idx];
    const v = V[k];
    const tint = { A: "#2563EB", B: "#2A8FE0", C: "#1D4ED8" }[k];
    return React.createElement("div", {
      onClick: (e) => { if (e.target === e.currentTarget) setFocus(null); },
      style: { position: "fixed", inset: 0, zIndex: 100, background: "rgba(10,20,16,.72)", backdropFilter: "blur(6px)", display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 12px" } },
      // top bar
      React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, width: "100%", maxWidth: 520, marginBottom: 12, color: "#fff" } },
        React.createElement("div", { style: { width: 28, height: 28, borderRadius: 8, background: tint, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 14 } }, k),
        React.createElement("div", null,
          React.createElement("div", { style: { fontSize: 15, fontWeight: 800 } }, v.name),
          React.createElement("div", { style: { fontSize: 11.5, opacity: .7 } }, v.desc)),
        React.createElement("div", { style: { marginLeft: "auto", display: "flex", gap: 8 } },
          React.createElement(NavBtn, { name: "arrow-right", flip: true, onClick: () => setFocus((idx + 2) % 3) }),
          React.createElement(NavBtn, { name: "arrow-right", onClick: () => setFocus((idx + 1) % 3) }),
          React.createElement(NavBtn, { name: "x", onClick: () => setFocus(null) }))),
      // phone (bigger)
      React.createElement("div", { style: { background: "#0E1411", borderRadius: 44, padding: 8, boxShadow: "0 30px 80px rgba(0,0,0,.5)", flex: "1 1 auto", minHeight: 0, display: "flex" } },
        React.createElement("div", { className: "fl-screen", style: { width: 414, maxWidth: "calc(100vw - 60px)", borderRadius: 36, overflow: "hidden", overflowY: "auto", background: "#fff" } },
          React.createElement(v.Comp, null))));
  }
  function NavBtn({ name, onClick, flip }) {
    return React.createElement("button", { onClick, style: { width: 36, height: 36, borderRadius: 10, border: "1px solid rgba(255,255,255,.25)", background: "rgba(255,255,255,.08)", color: "#fff", display: "grid", placeItems: "center", cursor: "pointer" } },
      React.createElement(window.FLU.Icon, { name, size: 18, style: flip ? { transform: "scaleX(-1)" } : null }));
  }

  ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
})();
