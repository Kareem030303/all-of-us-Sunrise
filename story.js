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
// --- ACT II EXPANSION: CHAPTERS 7–10 (ALL SURVIVING CORE 7 PLAYABLE) ---
let act2Queue = [], act2Notes = [], act2NextFn = null;

function runGroupTurn(title, intro, actions, nextChapterFn) {
  act2Notes = []; act2NextFn = nextChapterFn;
  act2Queue = Object.keys(actions).filter(name => alive[name]);
  if (!act2Queue.length) { nextChapterFn(); return; }
  showNextCharacterTurn(title, intro, actions);
}

function showNextCharacterTurn(title, intro, actions) {
  if (!act2Queue.length) {
    setScene(title + " — Recap", `<p>${act2Notes.join("<br>")}</p>`,
      `<button onclick="act2NextFn()">Continue</button>`);
    return;
  }
  let name = act2Queue.shift();
  let opts = actions[name];
  let btns = opts.map((o, i) => `<button onclick="pickAct2(${i})">${o.label}</button>`).join("");
  window._curOpts = opts; window._curTitle = title; window._curIntro = intro; window._curActions = actions; window._curName = name;
  setScene(`${title} — ${name}'s Turn`, `<p>${intro}</p><p><strong>What does ${name} do?</strong></p>`, btns);
}

function pickAct2(idx) {
  let chosen = window._curOpts[idx];
  if (chosen.die) kill(window._curName);
  act2Notes.push(`<strong>${window._curName}:</strong> ${chosen.result}`);
  if (chosen.note) butterflyLog.push(chosen.note);
  showNextCharacterTurn(window._curTitle, window._curIntro, window._curActions);
}

// CHAPTER 7
function ch7() {
  runGroupTurn("Chapter 7: The Underground Lab",
    "Beneath the Truth or Consequences hot springs, the survivors discover the secret facility where the 50% human, 25% tiger, 25% monkey hybrid was created!",
    {
      Michael: [
        { label: "Download the hybrid's DNA logs", result: "Secured proof of the human-organ experiment.", note: "Michael downloaded the lab DNA logs." },
        { label: "Smash the terminal", result: "Destroyed the computers—losing key intel." }
      ],
      Jonah: [
        { label: "Stay serious & watch the rear hall", result: "Spotted movement early instead of joking around." },
        { label: "Make a loud joke on the PA mic", result: "Echoed through the facility—drawing the hybrid closer!", note: "Jonah's PA joke alerted the hybrid." }
      ],
      Mickey: [
        { label: "Guard the blast door with a pipe", result: "Held the choke point with Army discipline." },
        { label: "Kick open a locked containment cell", result: "Sprang a security snare and twisted his ankle!" }
      ],
      Chase: [
        { label: "Grab extra water canisters & flares", result: "Stocked up on the hybrid's exact weaknesses!", note: "Chase packed water & flares." },
        { label: "Leave supplies behind to move fast", result: "Moved quickly but left empty-handed." }
      ],
      Mikayla: [
        { label: "Sweep the dark corners silently", result: "Cleared the room using black-belt focus." },
        { label: "Rush into the dark unguarded", result: "Nearly got ambushed from the ceiling." }
      ],
      Jayla: [
        { label: "Decode the security keypad", result: "Used her book-smarts to unlock the escape tunnel!" },
        { label: "Trust an unverified intercom voice", result: "Lured toward a trap—narrowly pulled back!" }
      ],
      Emma: [
        { label: "Actually listen to Michael's plan", result: "Swallowed her pride and stuck with the group.", note: "Emma cooperated with the team." },
        { label: "Walk off insisting she's fine alone", result: "Split off into the dark corridor alone!" }
      ]
    }, ch8);
}

// CHAPTER 8 (INCLUDES DON'T MOVE)
function ch8() {
  runGroupTurn("Chapter 8: Elephant Butte Tunnels",
    "The hybrid hunts the group through the flooded drainage tunnels beneath Elephant Butte Lake!",
    {
      Michael: [{ label: "Map the high-ground exit", result: "Guided the group above the rising water." }],
      Jonah: [{ label: "Toss a wrench to distract it", result: "Sent the hybrid chasing the wrong echo." }],
      Mickey: [{ label: "Cover the rear quietly", result: "Kept his guard up without making a sound." }],
      Chase: [{ label: "Splash mineral water across the floor", result: "Created a barrier that weakens its tiger instincts!" }],
      Mikayla: [{ label: "Ready a silent rear-kick stance", result: "Prepared to strike if it turns its back." }],
      Jayla: [{ label: "Spot the emergency ladder", result: "Found the climb out of the flooded tunnel." }],
      Emma: [{ label: "Stay quiet behind Chase", result: "Held her tongue as footsteps closed in." }]
    }, ch8DontMove);
}

function ch8DontMove() {
  setScene("Chapter 8: Submerged Silence",
    "<p>The hybrid drops into the tunnel inches away, sniffing the air above the water. Everyone must freeze!</p>",
    `<button onclick="runAct2DontMove(4, 'Emma', ch9)">HOLD STILL (4 Seconds)</button>`);
}

function runAct2DontMove(sec, victim, nextFn) {
  document.getElementById("choices").innerHTML = "";
  let z = document.getElementById("dont-move-zone"), t = sec, failed = false;
  z.style.display = "block"; z.innerText = `🤫 DON'T MOVE! (${t}s)`;
  function fail() {
    if (failed) return; failed = true; clean();
    let target = alive[victim] ? victim : Object.keys(alive).find(k => alive[k]);
    if (target) kill(target);
    setScene("CAUGHT!", `<p>A sudden twitch triggered its tiger speed—${target || "someone"} didn't survive!</p>`, `<button onclick="${nextFn.name}()">Continue</button>`, "Failed Don't Move check.");
  }
  function clean() { stopTimer(); window.removeEventListener("mousemove", fail); window.removeEventListener("touchstart", fail); }
  setTimeout(() => {
    if (failed) return;
    window.addEventListener("mousemove", fail); window.addEventListener("touchstart", fail);
    timer = setInterval(() => {
      if (--t > 0) z.innerText = `🤫 DON'T MOVE! (${t}s)`;
      else { clean(); setScene("FROZEN IN FEAR", "<p>Not a single muscle moved—the hybrid climbs away into the dark!</p>", `<button onclick="${nextFn.name}()">Continue</button>`, "Passed Don't Move check."); }
    }, 1000);
  }, 600);
}

// CHAPTER 9
function ch9() {
  runGroupTurn("Chapter 9: The Last Stand at the Bathhouse",
    "Back at the main Truth or Consequences bathhouse just before dawn, the hybrid corners the survivors!",
    {
      Michael: [{ label: "Coordinate the trap timing", result: "Lined everyone up for one synchronized strike." }],
      Jonah: [{ label: "Bait its attention from the balcony", result: "Kept its eyes off the fighters below." }],
      Mickey: [
        { label: "Creep silently behind its back & strike", result: "Landed a devastating stealth punch while avoiding its jaws!" },
        { label: "Charge straight at its teeth", result: "Got caught by its tiger bite force!", die: true }
      ],
      Chase: [
        { label: "Drench it with hot-spring water", result: "Short-circuited its smarts and bite force!" },
        { label: "Try to wrestle it directly", result: "Overpowered because he hates fighting!", die: true }
      ],
      Mikayla: [
        { label: "Deliver a silent black-belt knockout kick", result: "Dropped the weakened hybrid instantly from behind!" },
        { label: "Attack loudly from the front", result: "Triggered its tiger reflexes!", die: true }
      ],
      Jayla: [{ label: "Ignite the emergency flare", result: "Blinded its instincts with firelight!" }],
      Emma: [
        { label: "Hold the exit door open for everyone", result: "Proved she truly cares about the group!" },
        { label: "Lock the door early to save herself", result: "Panicked and nearly trapped the others!" }
      ]
    }, ch10);
}

// CHAPTER 10 (FINALE)
function ch10() {
  runGroupTurn("Chapter 10: Sunrise — All Of Us",
    "First light hits the New Mexico desert. The hybrid lunges one final time at the main exit—every survivor must make their final move!",
    {
      Michael: [{ label: "Hold the flare line until sunlight hits", result: "Guided the final escape strategy." }],
      Jonah: [{ label: "Pull his brother Michael clear of debris", result: "Had Michael's back when it counted most." }],
      Mickey: [{ label: "Shield the rear exit", result: "Stood tall until everyone cleared the door." }],
      Chase: [{ label: "Help the injured across the threshold", result: "Refused to leave anyone behind." }],
      Mikayla: [{ label: "Guard her sister Jayla to safety", result: "Kept her promise to protect Jayla." }],
      Jayla: [{ label: "Sprint into the desert sunrise", result: "Reached open daylight!" }],
      Emma: [{ label: "Run together with the group", result: "Made it out side-by-side with the others!" }]
    }, () => runAct2DontMove(5, "Michael", final10Ending));
}

function final10Ending() {
  let count = Object.values(alive).filter(Boolean).length;
  let text = count === 7
    ? "TRUE 10-CHAPTER VICTORY — ALL OF US SURVIVED! Every single member of the Core Seven walked out of Truth or Consequences into the New Mexico sunrise!"
    : `${count} of 7 survived all 10 chapters in Truth or Consequences.`;
  let secretBtn = count === 7 ? `<button style="background:#1b4332;" onclick="postCredits()">Watch Secret Post-Credits Scene</button>` : "";
  setScene(`10-Chapter Finale: ${count}/7 Survived`, `<p>${text}</p>`, secretBtn + `<button onclick="location.reload()">Play Again</button>`);
}

// Hook seamlessly after Chapter 6 without editing story.js!
const _origCh6 = ch6;
ch6 = function() {
  setScene("Chapter 6: Sunrise Over Truth or Consequences",
    "<p>Dawn approaches—but the underground lab alarm just triggered! Do you end the story at Chapter 6 or push deeper into Chapters 7–10?</p>",
    `<button onclick="ending(true)">Finish at Chapter 6 (Ignite Flare)</button>
     <button style="background:#1d3557;" onclick="ch7()">Continue into Act II (Chapters 7–10: All 7 Playable!)</button>`);
};
