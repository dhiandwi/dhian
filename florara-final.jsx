/* Florara — render final landing page (Variant A) full-width, mobile-first column */
(function () {
  const App = window.FLORARA_VARIANTS.A.Comp;
  ReactDOM.createRoot(document.getElementById("root")).render(
    React.createElement("div", { style: { maxWidth: 480, margin: "0 auto", minHeight: "100vh", boxShadow: "0 0 60px rgba(15,23,42,.08)", background: "#fff", position: "relative" } },
      React.createElement(App, null))
  );
})();
