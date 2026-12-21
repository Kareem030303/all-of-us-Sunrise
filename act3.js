// --- ACT III EXPANSION: CHAPTERS 11–15 (EVERYBODY CAN DIE!) ---
function checkTotalWipeout() {
  if (Object.values(alive).filter(Boolean).length === 0) {
    setScene("Epilogue: 0/7 — NOBODY SURVIVED",
      "<p>TOTAL WIPEOUT: The New Mexico sun rises over an empty desert in Truth or Consequences. Not a single member of the Core Seven made it out alive...</p>",
      `<button onclick="location.reload()">Play Again</button>`, "Everybody Died Ending.");
    return true;
  }
  return false;
}

// CHAPTER 11
function ch11() {
  if (checkTotalWipeout()) return;
  runGroupTurn("Chapter 11: Elephant Butte Dam",
    "The exit gate slams shut behind them—trapping the survivors on the narrow catwalks of Elephant Butte Dam while the hybrid climbs the steel cables above!",
    {
      Michael: [
        { label: "Calculate the wind & cross the lower beam", result: "Led the route safely across the dam." },
        { label: "Sprint across the wet upper railing", result: "Slipped and fell into the dark spillway!", die: true }
      ],
      Jonah: [
        { label: "Stay focused & watch the cables", result: "Spotted the hybrid leaping above." },
        { label: "Lean over the edge making a joke", result: "Ambushed at tiger speed from the rafters!", die: true }
      ],
      Mickey: [
        { label: "Guard the narrow bridge silently", result: "Kept his footing with Army balance." },
        { label: "Swing wildly at the cables", result: "Lost balance and got dragged off the edge!", die: true }
      ],
      Chase: [
        { label: "Help steady the others across", result: "Got everyone across the narrow gap." },
        { label: "Stay behind to hold the broken gate", result: "Overwhelmed when the hybrid broke through!", die: true }
      ],
      Mikayla: [
        { label: "Keep low and move quietly", result: "Avoided triggering its predatory sight." },
        { label: "Jump across the broken catwalk gap", result: "The rusted metal gave way beneath her!", die: true }
      ],
      Jayla: [
        { label: "Follow Michael's exact footsteps", result: "Crossed the catwalk without a sound." },
        { label: "Walk toward a voice calling from the fog", result: "Fell for its human mimicry one final time!", die: true }
      ],
      Emma: [
        { label: "Accept Chase's hand across the gap", result: "Swallowed her pride and crossed safely." },
        { label: "Refuse help & cross alone", result: "Lost her footing on the slick concrete!", die: true }
      ]
    }, ch12);
}

// CHAPTER 12
function ch12() {
  if (checkTotalWipeout()) return;
  runGroupTurn("Chapter 12: The Containment Core",
    "Inside the dam's hidden generator room, high-pressure water mains and emergency flares line the walls—your best weapons against its unstable tri-species organs!",
    {
      Michael: [{ label: "Overload the main water pressure valve", result: "Primed the sprinkler flood system!" }],
      Jonah: [{ label: "Rig a tripwire with flare cords", result: "Turned his prankster skills into a real trap!" }],
      Mickey: [
        { label: "Wait silently behind the turbine", result: "Positioned for a silent rear knockout." },
        { label: "Challenge it face-to-face", result: "Caught by its full tiger bite force!", die: true }
      ],
      Chase: [{ label: "Aim the emergency fire hose", result: "Ready to drench it and strip its smarts!" }],
      Mikayla: [
        { label: "Flank silently behind its blind spot", result: "Set up a black-belt rear strike." },
        { label: "Rush in before the water hits", result: "Struck down before its speed slowed!", die: true }
      ],
      Jayla: [{ label: "Unlock the heavy blast door", result: "Opened the final tunnel to the highway!" }],
      Emma: [
        { label: "Hold the blast door switch for everyone", result: "Stood her ground until the team cleared!" },
        { label: "Bolt out early & let the door drop", result: "Got cornered alone outside!", die: true }
      ]
    }, ch13);
}

// CHAPTER 13 (DEADLY DON'T MOVE)
function ch13() {
  if (checkTotalWipeout()) return;
  setScene("Chapter 13: Blood in the Water",
    "<p>The sprinklers erupt—soaking the hybrid and short-circuiting its smarts, but it thrashes blindly in the dark inches away! FREEZE COMPLETELY STILL!</p>",
    `<button onclick="runAct3DontMove(5, ch14)">HOLD STILL (5 Seconds)</button>`);
}

function runAct3DontMove(sec, nextFn) {
  document.getElementById("choices").innerHTML = "";
  let z = document.getElementById("dont-move-zone"), t = sec, failed = false;
  z.style.display = "block"; z.innerText = `🤫 DON'T MOVE! (${t}s)`;
  function fail() {
    if (failed) return; failed = true; clean();
    let victim = Object.keys(alive).find(k => alive[k]);
    if (victim) kill(victim);
    if (checkTotalWipeout()) return;
    setScene("STRUCK IN THE DARK!", `<p>A sudden twitch drew its blind lunge—${victim} didn't survive!</p>`, `<button onclick="${nextFn.name}()">Chapter 14</button>`, "Failed Chapter 13 Don't Move.");
  }
  function clean() { stopTimer(); window.removeEventListener("mousemove", fail); window.removeEventListener("touchstart", fail); }
  setTimeout(() => {
    if (failed) return;
    window.addEventListener("mousemove", fail); window.addEventListener("touchstart", fail);
    timer = setInterval(() => {
      if (--t > 0) z.innerText = `🤫 DON'T MOVE! (${t}s)`;
      else { clean(); setScene("UNSEEN IN THE MIST", "<p>Not a muscle moved—the weakened hybrid stumbles past into the tunnel!</p>", `<button onclick="${nextFn.name}()">Chapter 14</button>`, "Passed Chapter 13 Don't Move."); }
    }, 1000);
  }, 600);
}

// CHAPTER 14
function ch14() {
  if (checkTotalWipeout()) return;
  runGroupTurn("Chapter 14: Highway 51 Ambush",
    "Bursting onto the desert highway outside Truth or Consequences, the hybrid makes one desperate, wounded charge before sunrise!",
    {
      Michael: [
        { label: "Throw a lit flare onto the fuel leak", result: "Created a wall of fire that stripped its strength!" },
        { label: "Stand in the road trying to wave a car", result: "Blindsided at tiger speed!", die: true }
      ],
      Jonah: [
        { label: "Dive behind the concrete barrier", result: "Dodged the lunge cleanly!" },
        { label: "Taunt it one last time", result: "Never got to finish the joke!", die: true }
      ],
      Mickey: [
        { label: "Creep behind & deliver a knockout blow", result: "Dropped the weakened creature onto the asphalt!" },
        { label: "Fight it head-on without water or fire", result: "Overpowered in a brutal clash!", die: true }
      ],
      Chase: [
        { label: "Throw the last water jug at its face", result: "Blinded and shorted out its instincts!" },
        { label: "Run back to grab dropped gear", result: "Caught out in the open!", die: true }
      ],
      Mikayla: [
        { label: "Land a silent black-belt finisher", result: "Knocked it out cold as sunlight broke the ridge!" },
        { label: "Attack from the front", result: "Caught by a desperate swipe!", die: true }
      ],
      Jayla: [
        { label: "Signal the approaching state trooper", result: "Brought flashing sirens straight to the scene!" },
        { label: "Freeze in the middle of the road", result: "Caught in the final lunge!", die: true }
      ],
      Emma: [
        { label: "Pull the injured behind the guardrail", result: "Saved lives when it mattered most!" },
        { label: "Run down the open highway alone", result: "Chased down in the dark!", die: true }
      ]
    }, ch15);
}

// CHAPTER 15 (TRUE 15-CHAPTER FINALE)
function ch15() {
  if (checkTotalWipeout()) return;
  let count = Object.values(alive).filter(Boolean).length;
  let text = count === 7
    ? "TRUE 15-CHAPTER VICTORY — ALL OF US: Every single member of the Core Seven survived all 15 chapters in Truth or Consequences! As sunrise floods the New Mexico desert, police sirens arrive to seal off the dam forever."
    : `${count} of 7 survived all 15 chapters in Truth or Consequences—watching the sunrise in silence for the friends left behind.`;
  let secretBtn = count === 7 ? `<button style="background:#1b4332;" onclick="postCredits()">Watch Secret Post-Credits Scene</button>` : "";
  setScene(`15-Chapter Finale: ${count}/7 Survived`, `<p>${text}</p>`, secretBtn + `<button onclick="location.reload()">Play Again</button>`);
}

// Hook automatically onto the end of Chapter 10 without touching act2.js!
const _origFinal10 = final10Ending;
final10Ending = function() {
  if (checkTotalWipeout()) return;
  setScene("Chapter 10 Complete: The Dam Awaits",
    "<p>You made it to the exit—but the dam gates just locked you in! Push forward into Act III (Chapters 11–15) where anyone can die?</p>",
    `<button onclick="_origFinal10()">Finish at Chapter 10</button>
     <button style="background:#5a189a;" onclick="ch11()">Enter Act III (Chapters 11–15: High Lethality!)</button>`);
};
