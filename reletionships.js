// --- CHARACTER RELATIONSHIP METERS & INTERACTIONS (ZERO ERASING) ---
let bonds = {
  "Michael & Jonah": 70,
  "Mikayla & Mickey": 65,
  "Mikayla & Jayla": 80,
  "Chase & Emma": 35
};

// Relationship Bar UI right below the Survivor Bar
const bondBar = document.createElement("div");
bondBar.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;background:#141414;padding:10px 12px;border-radius:6px;border:1px solid #2b2b2b;margin-bottom:20px;";
const roster = document.getElementById("roster-bar");
roster.parentNode.insertBefore(bondBar, roster.nextSibling);

function renderBonds() {
  bondBar.innerHTML = Object.keys(bonds).map(pair => {
    let val = Math.max(0, Math.min(100, bonds[pair]));
    let color = val >= 65 ? "#95d5b2" : val >= 40 ? "#ffd166" : "#ff8fa3";
    return `<span style="background:#1e1e1e;border:1px solid #333;padding:4px 9px;border-radius:4px;font-size:12px;color:${color};font-weight:bold;">
      ${pair}: ${val}%
    </span>`;
  }).join("");
}
renderBonds();

function changeBond(pair, amount, reason = "") {
  if (bonds[pair] === undefined) return;
  bonds[pair] = Math.max(0, Math.min(100, bonds[pair] + amount));
  renderBonds();
  if (reason && typeof butterflyLog !== "undefined") {
    butterflyLog.push(`${pair} (${amount > 0 ? "+" : ""}${amount}%): ${reason}`);
  }
}

// Interactive Character Conversations Panel
const chatPanel = document.createElement("div");
chatPanel.style.cssText = "margin-top:15px;padding:14px;background:#141414;border:1px solid #2b2b2b;border-radius:8px;";
chatPanel.innerHTML = `
  <div style="color:#888;font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Character Interactions — Build or Break Trust</div>
  <button style="background:#264653;font-size:13px;padding:8px 12px;" onclick="talkBrothers()">Michael & Jonah</button>
  <button style="background:#264653;font-size:13px;padding:8px 12px;" onclick="talkFighters()">Mikayla & Mickey</button>
  <button style="background:#264653;font-size:13px;padding:8px 12px;" onclick="talkSisters()">Mikayla & Jayla</button>
  <button style="background:#264653;font-size:13px;padding:8px 12px;" onclick="talkChaseEmma()">Chase & Emma</button>
  <div id="chat-box" style="margin-top:10px;color:#ddd;font-size:14px;"></div>
`;
document.getElementById("game-box").after(chatPanel);

function talkBrothers() {
  document.getElementById("chat-box").innerHTML = `<p><strong>Jonah:</strong> "Admit it, big bro—even your genius brain didn't plan for a monkey-tiger mutant!"<br>How does <strong>Michael</strong> respond?</p>
    <button style="padding:7px 12px;font-size:13px;" onclick="resolveChat('Michael & Jonah', 15, 'Michael laughs and says Jonah kept his nerves steady.')">Laugh & thank him for keeping spirits up (+15%)</button>
    <button style="padding:7px 12px;font-size:13px;" onclick="resolveChat('Michael & Jonah', -15, 'Michael snapped at Jonah to stop joking.')">Snap at him to take this seriously (-15%)</button>`;
}

function talkFighters() {
  document.getElementById("chat-box").innerHTML = `<p><strong>Mickey:</strong> "Just like dojo sparring when we were ten—you lead, I watch your blind spot."<br>How does <strong>Mikayla</strong> respond?</p>
    <button style="padding:7px 12px;font-size:13px;" onclick="resolveChat('Mikayla & Mickey', 15, 'Mikayla trusted Mickey as her sparring partner.')">Fist-bump & lock in their tag-team plan (+15%)</button>
    <button style="padding:7px 12px;font-size:13px;" onclick="resolveChat('Mikayla & Mickey', -15, 'Mikayla told Mickey not to show off.')">Tell him not to get cocky (-15%)</button>`;
}

function talkSisters() {
  document.getElementById("chat-box").innerHTML = `<p><strong>Jayla:</strong> "I'm sorry I trusted that voice in the dark, Mikayla... I thought I was smart enough not to get tricked."<br>How does <strong>Mikayla</strong> respond?</p>
    <button style="padding:7px 12px;font-size:13px;" onclick="resolveChat('Mikayla & Jayla', 15, 'Mikayla reassured Jayla that her book-smarts saved them.')">Reassure her that her smarts are saving everyone (+15%)</button>
    <button style="padding:7px 12px;font-size:13px;" onclick="resolveChat('Mikayla & Jayla', -15, 'Mikayla lectured Jayla for being naive.')">Lecture her for being too trusting (-15%)</button>`;
}

function talkChaseEmma() {
  document.getElementById("chat-box").innerHTML = `<p><strong>Chase:</strong> "Hey Emma, you don't have to act tough alone—I just want to make sure you get out safe."<br><strong>Emma:</strong> "Ugh, don't start hitting on me right now—wait... you're actually just being nice?"</p>
    <button style="padding:7px 12px;font-size:13px;" onclick="resolveChat('Chase & Emma', 25, 'Emma finally dropped her guard around Chase!')">Chase: "I'm not hitting on you, I've just got your back." (+25%)</button>
    <button style="padding:7px 12px;font-size:13px;" onclick="resolveChat('Chase & Emma', -15, 'Chase walked away from Emma.')">Chase: "Forget it, figure it out yourself." (-15%)</button>`;
}

function resolveChat(pair, delta, msg) {
  changeBond(pair, delta, msg);
  document.getElementById("chat-box").innerHTML = `<p style="color:#88c0d0;font-style:italic;">💬 ${msg}</p>`;
}

// Auto-update relationships when key story choices happen
const _bondHookScene = setScene;
setScene = function(title, text, btns, note = "") {
  if (note.includes("stayed together") || note.includes("teamed up")) changeBond("Mikayla & Mickey", 15);
  if (note.includes("separated") || note.includes("alone")) changeBond("Mikayla & Mickey", -15);
  if (note.includes("Emma cooperated")) changeBond("Chase & Emma", 20);
  if (title.includes("Finale:") && bonds["Chase & Emma"] >= 60 && alive.Chase && alive.Emma) {
    text += `<p style="color:#ffd166;"><strong>Relationship Payoff:</strong> At sunrise, Emma finally admits she was wrong about Chase—thanking him for being the only person who truly had her back all night.</p>`;
  }
  _bondHookScene(title, text, btns, note);
};







