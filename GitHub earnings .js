(() => {
  const q = new URLSearchParams(location.search);
  const nama = (q.get("nama") || "").trim().slice(0, 12);
  const pesan = (q.get("pesan") || "").slice(0, 100);
  if (!nama) return;

  const colors = ["#ffd23f", "#ff6b6b", "#4ecdc4", "#95e06c"];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, css, text) => {
    const e = document.createElement(tag);
    e.style.cssText = css;
    if (text) e.textContent = text;
    return e;
  };

  const screen = el("div", "position:fixed;inset:0;z-index:9999;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:20px;padding:24px;box-sizing:border-box;text-align:center;color:#fff;font-family:'Trebuchet MS',sans-serif;background:linear-gradient(#1b2a6b,#5aa9e6 75%,#5b8c3a 75%,#6b4a2f 80%)");

  // Falling block confetti
  if (!calm) {
    for (let i = 0; i < 50; i++) {
      const b = el("i", `position:fixed;top:-20px;left:${Math.random() * 100}%;width:12px;height:12px;pointer-events:none;background:${colors[i % 4]}`);
      screen.appendChild(b);
      b.animate(
        [{ transform: "translateY(0) rotate(0)" }, { transform: "translateY(110vh) rotate(360deg)" }],
        { duration: 3000 + Math.random() * 3000, delay: Math.random() * 3000, iterations: Infinity }
      );
    }
  }

  screen.appendChild(el("div", "font-size:22px;font-weight:bold", "Selamat Ulang Tahun"));

  // Name spelled in bouncing blocks
  const row = el("div", "display:flex;flex-wrap:wrap;justify-content:center;gap:8px");
  [...nama.toUpperCase()].forEach((letter, i) => {
    const block = el("span", `display:grid;place-items:center;width:52px;height:52px;font-size:32px;font-weight:900;color:#222;background:${colors[i % 4]};box-shadow:inset -6px -6px 0 rgba(0,0,0,.25),0 6px 0 rgba(0,0,0,.3)`, letter);
    row.appendChild(block);
    if (!calm) {
      block.animate(
        [{ transform: "translateY(-300px)", opacity: 0 }, { transform: "translateY(12px)", opacity: 1, offset: 0.7 }, { transform: "translateY(0)", opacity: 1 }],
        { duration: 600, delay: i * 150, fill: "backwards" }
      );
    }
  });
  screen.appendChild(row);

  screen.appendChild(el("div", "font-size:20px;max-width:320px;background:rgba(0,0,0,.45);padding:14px 18px", pesan || "Semoga harimu seru!"));

  const button = el("button", "font:bold 22px 'Trebuchet MS',sans-serif;padding:14px 36px;border:0;cursor:pointer;color:#222;background:#ffd23f;box-shadow:0 6px 0 #a87f00", "Mulai main");
  button.onclick = () => screen.remove();
  screen.appendChild(button);

  document.body.appendChild(screen);
})();
