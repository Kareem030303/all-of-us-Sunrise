let alive = { Michael: true, Jonah: true, Mickey: true, Chase: true, Mikayla: true, Jayla: true, Emma: true };
let teamUp = false, knowsWeakness = false, timer = null;

function setScene(title, text, btns, note = "") {
  document.getElementById("scene-title").innerText = title;
  document.getElementById("story-text").innerHTML = text;
  document.getElementById("choices").innerHTML = btns;
  if (note) document.getElementById("butterfly").innerText = "🦋 " + note;
}

function kill(name) {
  if (!alive[name]) return;
  alive[name] = false;
  let b = document.getElementById("status-" + name);
  b.className = "char-badge dead";
  b.innerText = name + ": DECEASED";
}

function stopTimer() {
  if (timer) { clearInterval(timer); timer = null; }
  document.getElementById("timer-display").innerText = "";
  document.getElementById("dont-move-zone").style.display = "none";
}

function showPrologue() {
  setScene("Prologue: Truth or Consequences",
    "<p>Seven friends are stranded at an abandoned hot-springs resort in Truth or Consequences, NM—hunted by an unstable 50% human, 25% tiger, 25% monkey hybrid with human organs, human-like limbs, monkey agility, and tiger speed.</p>",
    `<button onclick="ch1()">Start Chapter 1</button>`);
}

function ch1() {
  setScene("Chapter 1: Desert Blackout",
    "<p>Jonah jokes the claw marks are a prank while Emma insists she knows a shortcut alone. Above Jayla, a human-limbed shadow scrambles across the rafters. What does Mikayla do?</p>",
    `<button onclick="teamUp=true;ch2('Mikayla & Mickey teamed up.')">Call Mickey for backup</button>
     <button onclick="teamUp=false;ch2('Mikayla went alone.')">Rush in alone</button>`);
}

function ch2(note) {
  setScene("Chapter 2: Mimic in the Dark",
    "<p>Jayla trusts a voice mimicking Michael—and the hybrid drops from the ceiling at blinding tiger speed!</p>",
    `<button onclick="resolveCh2()">COUNTER ATTACK!</button>`, note);
  let t = 5;
  document.getElementById("timer-display").innerText = `⏱️ REACT: ${t}s`;
  timer = setInterval(() => {
    if (--t > 0) document.getElementById("timer-display").innerText = `⏱️ REACT: ${t}s`;
    else { stopTimer(); kill("Jayla"); setScene("Chapter 2: Too Slow", "<p>Tiger speed overwhelms everyone—Jayla doesn't make it.</p>", `<button onclick="ch3()">Chapter 3</button>`); }
  }, 1000);
}

function resolveCh2() {
  stopTimer();
  if (teamUp) setScene("Chapter 2: Survived", "<p>Mickey blocks the lunge and Mikayla lands a black-belt strike—saving Jayla!</p>", `<button onclick="ch3()">Chapter 3</button>`);
  else { kill("Jayla"); setScene("Chapter 2: Outmatched", "<p>Alone against tiger speed, Mikayla is knocked back before she can save Jayla.</p>", `<button onclick="ch3()">Chapter 3</button>`); }
}

function ch3() {
  setScene("Chapter 3: The Boiler Room",
    "<p>Michael and Chase spot a lab file: '3 species overload human organs—water or fire strips smarts & bite force; zero rear defense.' What do they do?</p>",
    `<button onclick="knowsWeakness=true;ch4('Learned water/fire & rear-strike weakness.')">Read file & grab flare</button>
     <button onclick="knowsWeakness=false;ch4('Missed the lab file.')">Barricade door immediately</button>`);
}

function ch4(note) {
  setScene("Chapter 4: Dead Air",
    "<p>Jonah's air-horn prank backfires and Emma refuses to listen—now the hybrid sniffs inches from their hiding spot!</p>",
    `<button onclick="dontMove()">HOLD BREATH (4s)</button>`, note);
}

function dontMove() {
  document.getElementById("choices").innerHTML = "";
  let z = document.getElementById("dont-move-zone"), t = 4, failed = false;
  z.style.display = "block"; z.innerText = `🤫 DON'T MOVE YOUR MOUSE OR TAP! (${t}s)`;
  function fail() {
    if (failed) return; failed = true; clean(); kill("Emma");
    setScene("Chapter 4: Caught!", "<p>Movement gave them away—Emma gets struck before Jonah can pull her down!</p>", `<button onclick="ch5()">Chapter 5</button>`, "Movement alerted it.");
  }
  function clean() { stopTimer(); window.removeEventListener("mousemove", fail); window.removeEventListener("touchstart", fail); }
  setTimeout(() => {
    if (failed) return;
    window.addEventListener("mousemove", fail); window.addEventListener("touchstart", fail);
    timer = setInterval(() => {
      if (--t > 0) z.innerText = `🤫 DON'T MOVE YOUR MOUSE OR TAP! (${t}s)`;
      else { clean(); setScene("Chapter 4: Ice Cold", "<p>You stayed frozen! The hybrid leaves—Jonah and Emma survive!</p>", `<button onclick="ch5()">Chapter 5</button>`, "Passed Don't Move."); }
    }, 1000);
  }, 600);
}

function ch5() {
  let extra = knowsWeakness ? `<button onclick="ch5End('Chase floods it with hot-spring water—stripping its smarts & bite force so Mikayla knocks it out!',false)">Have Chase flood hot-spring valve!</button>` : "";
  setScene("Chapter 5: The Flooded Bathhouse",
    "<p>The hybrid stands with its back turned in the bathhouse. Chase hates fighting, while Mikayla & Mickey stand ready. How do you attack?</p>",
    extra + `<button onclick="ch5End('Creeping silently behind its back, Mikayla lands one black-belt kick—knocking it out cold!',false)">Creep silently from behind & kick</button>
             <button onclick="ch5End('Charging head-on triggers its tiger bite force—Mickey takes a fatal hit protecting Chase!',true)">Charge straight at its face</button>`);
}

function ch5End(msg, mickeyDies) {
  if (mickeyDies) kill("Mickey");
  setScene("Chapter 5: Aftermath", `<p>${msg}</p>`, `<button onclick="ch6()">Chapter 6</button>`);
}

function ch6() {
  setScene("Chapter 6: Sunrise Over Truth or Consequences",
    "<p>Dawn breaks over New Mexico as the stunned hybrid stirs by the exit. Michael grabs a flare. Final choice!</p>",
    `<button onclick="ending(true)">Ignite flare & hold exit until sunrise</button>
     <button onclick="ending(false)">Run across the open desert</button>`);
}

function ending(smart) {
  if (!smart) kill("Jonah");
  let count = Object.values(alive).filter(Boolean).length;
  let text = count === 7 ? "ALL 7 SURVIVED! Michael leads every single friend out of Truth or Consequences at sunrise!"
    : !smart ? "You tried to outrun tiger speed in the open—Jonah sacrificed himself so the rest could reach dawn."
    : `${count} of 7 survived until sunrise in Truth or Consequences.`;
  setScene(`Epilogue: ${count}/7 Survived`, `<p>${text}</p>`, `<button onclick="location.reload()">Play Again</button>`);
}

showPrologue();
// --- ADD-ON: BUTTERFLY EFFECT PATH TRACKER (NO ERASING NEEDED) ---
let butterflyLog = [];
const originalSetScene = setScene;

setScene = function(title, text, btns, note = "") {
  if (note) butterflyLog.push(note);
  if (title.startsWith("Epilogue:") || title.startsWith("POST-CREDITS:")) {
    let items = butterflyLog.length
      ? butterflyLog.map(n => `<li>🦋 ${n}</li>`).join("")
      : "<li>No major Butterfly Effects triggered.</li>";
    text += `<div style="margin-top:18px;padding:12px;background:#111;border-left:3px solid #88c0d0;border-radius:4px;">
               <strong style="color:#88c0d0;">Your Butterfly Effect Path:</strong>
               <ul style="margin:8px 0 0 18px;color:#ccc;line-height:1.6;">${items}</ul>
             </div>`;
  }
  originalSetScene(title, text, btns, note);
};
// --- ADD-ON: BUILT-IN HORROR AUDIO (NO MP3s OR ERASING NEEDED) ---
let audioCtx = null;

function playTone(freq, type, duration, vol = 0.2) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

// Jumpscare sting whenever a character dies
const originalKill = kill;
kill = function(name) {
  playTone(110, "sawtooth", 0.7, 0.35);
  setTimeout(() => playTone(75, "square", 0.6, 0.3), 80);
  originalKill(name);
};

// Button click sound + heartbeat pulse during QTEs & Don't Move
document.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") playTone(220, "sine", 0.08, 0.12);
});
setInterval(() => {
  if (timer) {
    playTone(65, "sine", 0.15, 0.3);
    setTimeout(() => playTone(55, "sine", 0.2, 0.25), 160);
  }
}, 900);
