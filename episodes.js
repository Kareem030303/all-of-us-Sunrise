// --- EPISODES / CHAPTER SELECT BAR (ZERO ERASING NEEDED) ---
(function buildEpisodeBar() {
  const chapters = [
    { label: "Prologue", fn: () => showPrologue() },
    { label: "Ch 1", fn: () => ch1() },
    { label: "Ch 2 (QTE)", fn: () => ch2("Jumped via Chapter Select.") },
    { label: "Ch 3", fn: () => ch3() },
    { label: "Ch 4 (Don't Move)", fn: () => ch4("Jumped via Chapter Select.") },
    { label: "Ch 5", fn: () => ch5() },
    { label: "Ch 6", fn: () => ch6() },
    { label: "Ch 7 (Act II)", fn: () => ch7() },
    { label: "Ch 8", fn: () => ch8() },
    { label: "Ch 9", fn: () => ch9() },
    { label: "Ch 10", fn: () => ch10() },
    { label: "Ch 11 (Act III)", fn: () => ch11() },
    { label: "Ch 12", fn: () => ch12() },
    { label: "Ch 13 (Don't Move)", fn: () => ch13() },
    { label: "Ch 14", fn: () => ch14() },
    { label: "Ch 15", fn: () => ch15() }
  ];

  const bar = document.createElement("div");
  bar.style.cssText = "margin-top:25px;padding:15px;background:#141414;border:1px solid #2b2b2b;border-radius:8px;";
  bar.innerHTML = `<div style="color:#888;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Episodes — Chapter Select</div>`;

  chapters.forEach(ep => {
    const btn = document.createElement("button");
    btn.innerText = ep.label;
    btn.style.cssText = "background:#222;color:#ddd;border:1px solid #444;padding:6px 10px;margin:4px 4px 0 0;font-size:12px;border-radius:4px;cursor:pointer;";
    btn.onmouseover = () => btn.style.background = "#3a3a3a";
    btn.onmouseout = () => btn.style.background = "#222";
    btn.onclick = () => {
      stopTimer();
      window.removeEventListener("mousemove", () => {});
      ep.fn();
    };
    bar.appendChild(btn);
  });

  document.body.appendChild(bar);
})();
