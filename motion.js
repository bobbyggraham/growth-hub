/* ============================================================
   FSG GROWTH HUB — GROWTH IN MOTION
   One file, every week. Built Sunday from Bobby's Wire label,
   reviewed Monday, posted here. Newest week on top.
   Renders:
     #ghMotionFeature  gold "This Week" spotlight (rotates the week's cards)
     #ghMotionGrid     every card, behind the Growth chip only
   Standard look = the Growth in Motion card. Navy. Gold. Done.
   People first: cards sign "— Bobby" only, no title. A card can credit a
   teammate instead with  by: "Name · Role"  (shown everywhere the card shows). Wallpapers carry no
   name, title, or stamp. It's theirs once they save it.
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- DATA ----------------
     week:  Monday of the posting week, YYYY-MM-DD
     cards: lane (RESULTS|PEOPLE|VISION|DEVELOPMENT|EXECUTION|FINANCE|VALUE),
            standard (the line), move (the technique), tone (navy|deep|light),
            by (optional): credit a teammate's quote, e.g. "Stephanie Cone · Guide"  */
  var WEEKS = [
    /* ================= ADD NEW APPROVED WEEKS HERE (newest first) =================
       Paste the week block Paula hands you after Monday review right below
       this marker. Nothing else in this file changes.
       ============================================================================ */
    { week: "2026-12-07", cards: [
      { lane: "EXECUTION", tone: "navy", standard: "See a problem? Handle it today.", move: "That past-due close date in Engage, the unanswered email, the scope question. Fix it before lunch. Small problems get expensive when they wait." },
      { lane: "RESULTS", tone: "deep", standard: "December still counts. Finish like you started.", move: "Pick three deals that can close by Dec 31. Put a real next step and a date on each one today." },
      { lane: "VISION", tone: "light", standard: "Positive isn't a plan. Honest is.", move: "Scrub your forecast. Every deal gets its true stage and a real close date, not a hopeful one." },
      { lane: "PEOPLE", tone: "navy", standard: "You rise to the room you're in. Pick it on purpose.", move: "Spend 30 minutes this week with the teammate whose habits you want. Copy one thing they do." },
      { lane: "DEVELOPMENT", tone: "deep", standard: "Tired usually means the goal got too small.", move: "Write down your 2027 goal. Make it big enough to get you up early. Tie one thing you do today to it." },
      { lane: "VALUE", tone: "light", standard: "What you feed your mind shows up in your calls.", move: "Trade one scroll session this week for an Engage Live episode in the Playbook." },
      { lane: "EXECUTION", tone: "navy", standard: "Win Monday on Sunday night.", move: "Fifteen minutes before the week starts: list your top three calls. Make the first one before 9." },
      { lane: "PEOPLE", tone: "deep", standard: "Gratitude is a daily habit, not a holiday.", move: "One short thank-you a day this week: a customer, a crew lead, or a teammate. Name exactly what they did." }
    ]},
    { week: "2026-11-23", cards: [
      { lane: "PEOPLE", tone: "navy", standard: "Be curious. And a little bit nosey.", move: "Ask the second question, then the third. The real need usually sits behind the first answer.", by: "Stephanie Cone · Guide" },
      { lane: "VISION", tone: "deep", standard: "Tell yourself the truth first. Then fix it.", move: "Pull your last lost deal. Write down one thing you controlled that cost you the job. Change it on the next one." },
      { lane: "EXECUTION", tone: "light", standard: "Skip the blame. Make the adjustment.", move: "When a job goes sideways this week, open with what you'll do differently, not who dropped it." },
      { lane: "RESULTS", tone: "navy", standard: "Anyone's grateful on a winning week. Be grateful on the hard one.", move: "Before Thursday, thank one customer who pushed you hard this year. Tell them what it made you better at." },
      { lane: "PEOPLE", tone: "deep", standard: "Thank the people nobody sees.", move: "Call out one person behind the scenes (estimating, scheduling, the crew) by name, in front of the team." },
      { lane: "VALUE", tone: "light", standard: "Your first ten words decide if they keep listening.", move: "Write the opener for your next pitch. Lead with their problem, not our company." },
      { lane: "DEVELOPMENT", tone: "navy", standard: "Hard feedback is a skill. Practice it.", move: "Give one teammate a specific, kind, honest note this week: one thing to keep, one thing to change." },
      { lane: "EXECUTION", tone: "deep", standard: "End the day with an honest scorecard.", move: "Two minutes before you log off: what went right, what went wrong, what changes tomorrow." }
    ]},
    { week: "2026-11-16", cards: [
      { lane: "RESULTS", tone: "navy", standard: "Lead with the job, not the adjectives.", move: "Next intro, skip \"we're the best.\" Name one finished job like theirs and what it changed for them." },
      { lane: "EXECUTION", tone: "deep", standard: "Say the finish line first.", move: "Open your next meeting with one sentence: by the end, we'll have decided ___. Then start on time, even with two people in the room." },
      { lane: "PEOPLE", tone: "light", standard: "Find what they're excited about. Then stay there.", move: "Swap \"How's the project going?\" for \"What's the most unexpected thing on this job?\" When they light up, ask one more." },
      { lane: "VISION", tone: "navy", standard: "A team is a mirror. Fix your part first.", move: "Before you ask what the team needs to change, name one thing you'll change this week. Then do it." },
      { lane: "DEVELOPMENT", tone: "deep", standard: "The best talkers are prepared. Keep a story bank.", move: "Put three short customer wins in a note on your phone. Glance at it before every big meeting." },
      { lane: "VALUE", tone: "light", standard: "Your topic gets the meeting. Your energy gets the next one.", move: "On your next call, sit up, take a breath, and put real energy into your first five words." },
      { lane: "EXECUTION", tone: "navy", standard: "End every meeting with a name and a date.", move: "Before anyone leaves, read each action back out loud: who, what, by when. No \"let's circle back.\"" },
      { lane: "PEOPLE", tone: "deep", standard: "Open with a win, not a vent.", move: "Start your next huddle with 30 seconds each: one win from the week. Give the hard stuff five minutes, then move to next steps." }
    ]},
    { week: "2026-11-02", cards: [
      { lane: "PEOPLE",      tone: "navy",  standard: "Nobody's a finished product. Build each other up.", move: "Before you critique a teammate's record, ask what you'd want asked of yours. Then sit down and fix it together." },
      { lane: "EXECUTION",   tone: "deep",  standard: "Great teams aren't built on the good weeks.", move: "Something went sideways on an account this week. Pull the team into one Engage Meeting, own it, assign the fix. No fingers." },
      { lane: "RESULTS",     tone: "light", standard: "Confidence is a receipt, not a feeling.", move: "Keep three promises to customers this week and log all three. Proof you do what you say compounds." },
      { lane: "VISION",      tone: "navy",  standard: "Hold the standard when it costs you something.", move: "Say the uncomfortable thing in one meeting this week: the real close date, the real scope, the real number." },
      { lane: "DEVELOPMENT", tone: "deep",  standard: "Uncomfortable means you care. Keep going.", move: "Make the one call you've been avoiding. Before noon. Then put the next step on a follow-up date." },
      { lane: "EXECUTION",   tone: "light", standard: "Diagnose before you prescribe.", move: "Next discovery: clarify why they called, name the problem, ask what they've already tried. No pitch until you can repeat their pain back to them." },
      { lane: "VALUE",       tone: "navy",  standard: "The sale isn't done when they say yes.", move: "After the win, reinforce it: one note on what they'll get and when. Log it as the next step, then go deliver it." },
      { lane: "FINANCE",     tone: "deep",  standard: "Energy is a budget. Spend the first hour on pipeline.", move: "Nothing from the inbox until your Money in Motion view is clean. Protect that hour like a customer meeting, because it is one." }
    ]},
    { week: "2026-10-19", cards: [
      { lane: "RESULTS", tone: "navy", standard: "Results end the argument.", move: "Skip the hallway debate. Log the win in Engage and let the number talk." },
      { lane: "EXECUTION", tone: "deep", standard: "Win the rep, not the headline.", move: "Forget the quarter for an hour. Nail the next call: the prep, the ask, the follow-up." },
      { lane: "DEVELOPMENT", tone: "light", standard: "Nobody gets good at what they don't practice.", move: "Pick one skill (discovery, pricing, the close) and run ten reps on it this week." },
      { lane: "PEOPLE", tone: "navy", standard: "You're not the finished product. Neither am I.", move: "Ask a customer or teammate one thing you could do better. Act on it before Friday." },
      { lane: "VISION", tone: "deep", standard: "What you let slide becomes your standard.", move: "Name one thing you've been tolerating in your book. Fix it or flag it this week." },
      { lane: "EXECUTION", tone: "light", standard: "Call it what it is. Then deal with it.", move: "Scrub one stalled opportunity today. Real close date, real next step, or close it out." },
      { lane: "VALUE", tone: "navy", standard: "Decide how far you'll go and the worry gets quiet.", move: "Before the big meeting, write your walk-away and the three things you'll do to win it. Then go." },
      { lane: "PEOPLE", tone: "deep", standard: "Build something people remember you for.", move: "Leave one customer better off than the contract asked. Then show your team how you did it." }
    ]},
    { week: "2026-10-05", cards: [
      { lane: "VALUE",       tone: "navy", standard: "Do the right thing. When you screw up, own it and fix it.", move: "Call the customer before they call you. Name the miss, bring the fix, set the date." },
      { lane: "PEOPLE",      tone: "deep", standard: "Surround yourself with people who expect you to be better.", move: "Pick one person who pushes you. Put 30 minutes on the calendar this week and bring a real problem." },
      { lane: "EXECUTION",   tone: "navy", standard: "Stop negotiating with yourself on the non-negotiables.", move: "The hardest promise to keep is the one you made to yourself. Write it down. Do it first." },
      { lane: "DEVELOPMENT", tone: "deep", standard: "Know your non-negotiables. Mine start the night before.", move: "Early to bed, early to rise. Win the morning before the inbox wakes up." },
      { lane: "EXECUTION",   tone: "navy",  standard: "Stop thinking about the problem. Attack it.", move: "Identify it. Own it. Eliminate it. Pick the deal you've been circling and make the call today." },
      { lane: "VISION",      tone: "light", standard: "The way forward isn't around it. It's through it.", move: "Write down the story you tell about why that account won't move. Then go prove it wrong." },
      { lane: "RESULTS",     tone: "deep",  standard: "Show up when you don't feel like it. That's when it counts.", move: "Make the same miss twice and it's a choice. Name one lesson from last week and run it this week." },
      { lane: "PEOPLE",      tone: "light", standard: "Say less. Mean more.", move: "Slow down. Pause after the number. Let the customer fill the silence." }
    ]},
    { week: "2026-09-28", cards: [
      { lane: "RESULTS",     tone: "navy",  standard: "Luck doesn't fill a pipeline. Monday morning does.", move: "Block the first hour. Make the calls before the inbox makes them for you." },
      { lane: "EXECUTION",   tone: "deep",  standard: "Five deals half-worked is zero deals closed.", move: "Run The Filter: Vital? Matters? What happens if it never gets done? Then finish one." },
      { lane: "PEOPLE",      tone: "light", standard: "Make the customer the hero. We're the guide with the flashlight.", move: "Every call answers one question: how do we help you succeed?" },
      { lane: "DEVELOPMENT", tone: "navy",  standard: "Growth is built in layers. Skip one and the whole thing leans.", move: "Call. Meeting. Walk. Proposal. Proof. In that order, every time." },
      { lane: "VALUE",       tone: "light", standard: "Don't announce the win. Deliver it.", move: "Proof travels farther than promises. Send yours through the Proof Builder." },
      { lane: "VISION",      tone: "deep",  standard: "Stop explaining the blank. Fill it.", move: "A great excuse is still an empty Engage record. Log it. Move it. Close it." },
      { lane: "PEOPLE",      tone: "navy",  standard: "Listen longer than you pitch.", move: "Ask one more question than feels comfortable. That's where the real scope lives." },
      { lane: "RESULTS",     tone: "deep",  standard: "#18 in the nation was earned one job at a time.", move: "EC&M's Top Electrical Contractors list. Protect it. Land the next one. Expand." },
      { lane: "EXECUTION",   tone: "navy", standard: "Lock in. Focused effort beats divided attention.", move: "Identify what matters. Execute at your highest level. Finish it right. Hold the standard. Next target, same standard." }
    ]}
  ];

  var ROTATE_MS = 6500;

  /* ---------------- helpers ---------------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function byline(c) { return c && c.by ? c.by : "Bobby"; }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function weekLabel(iso) { var p = iso.split("-"); return "Week of " + MONTHS[+p[1] - 1] + " " + (+p[2]); }
  function todayISO() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Current week = newest week that has started. Future weeks stay hidden until their Monday.
  var today = todayISO();
  var live = WEEKS.filter(function (w) { return w.week <= today; })
                  .sort(function (a, b) { return a.week < b.week ? 1 : -1; });
  if (!live.length) return;
  var current = live[0];

  /* ---------------- CSS ---------------- */
  var css = ""
    + ".gim-mark{flex:none}"
    + "#ghMotionFeature{margin:6px 0 30px;}"
    + ".gim-feat{position:relative;border-radius:16px;padding:3px;background:linear-gradient(120deg,#ebb018,#f6d27a,#ebb018);background-size:220% 220%;animation:gimShine 6s ease-in-out infinite;box-shadow:0 0 0 0 rgba(235,176,24,.55);}"
    + ".gim-feat.pulse{animation:gimShine 6s ease-in-out infinite,gimPulse 2.4s ease-out 1;}"
    + "@keyframes gimShine{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}"
    + "@keyframes gimPulse{0%{box-shadow:0 0 0 0 rgba(235,176,24,.55)}100%{box-shadow:0 0 0 18px rgba(235,176,24,0)}}"
    + ".gim-inner{background:#0b1421;border-radius:13px;padding:22px 22px 18px;color:#fff;overflow:hidden;}"
    + ".gim-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;}"
    + ".gim-badge{display:inline-flex;align-items:center;gap:8px;background:#ebb018;color:#0b1421;font:800 11px/1 'Open Sans',Arial,sans-serif;letter-spacing:2.5px;padding:8px 12px;border-radius:999px;}"
    + ".gim-badge i{width:8px;height:8px;border-radius:50%;background:#0b1421;animation:gimBlink 1.6s ease-in-out infinite;}"
    + "@keyframes gimBlink{0%,100%{opacity:1}50%{opacity:.25}}"
    + ".gim-wk{font:600 12px/1 'Open Sans',Arial,sans-serif;letter-spacing:2px;color:#c5d9fa;text-transform:uppercase;}"
    + ".gim-stage{position:relative;min-height:230px;}"
    + ".gim-slide{position:absolute;inset:0;opacity:0;transform:translateY(10px);transition:opacity .55s ease,transform .55s ease;pointer-events:none;}"
    + ".gim-slide.on{position:relative;opacity:1;transform:none;pointer-events:auto;}"
    + ".gim-lab{font:800 10.5px/1 'Open Sans',Arial,sans-serif;letter-spacing:3px;color:#ebb018;margin-bottom:8px;}"
    + ".gim-lane{display:inline-block;margin-left:10px;background:rgba(235,176,24,.14);color:#ebb018;border:1px solid rgba(235,176,24,.5);padding:3px 8px;border-radius:4px;letter-spacing:2px;}"
    + ".gim-std{font:700 clamp(24px,4.4vw,38px)/1.08 Oswald,'Arial Narrow',Arial,sans-serif;text-transform:uppercase;margin:0 0 16px;color:#fff;}"
    + ".gim-move{font:400 15px/1.55 'Open Sans',Arial,sans-serif;color:#c5d9fa;margin:0;max-width:640px;}"
    + ".gim-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:18px;}"
    + ".gim-dots{display:flex;gap:6px;align-items:center;}"
    + ".gim-dot{width:28px;height:28px;border:0;background:transparent;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;}"
    + ".gim-dot span{display:block;width:8px;height:8px;border-radius:50%;background:#365aa0;transition:all .3s;}"
    + ".gim-dot.on span{width:22px;border-radius:4px;background:#ebb018;}"
    + ".gim-acts{display:flex;gap:8px;flex-wrap:wrap;}"
    + ".gim-btn{font:700 12px/1 'Open Sans',Arial,sans-serif;letter-spacing:1px;border-radius:999px;padding:11px 16px;min-height:40px;cursor:pointer;border:1.5px solid #ebb018;background:transparent;color:#ebb018;transition:all .2s;}"
    + ".gim-btn:hover,.gim-btn:focus-visible{background:#ebb018;color:#0b1421;}"
    + ".gim-btn.solid{background:#ebb018;color:#0b1421;}"
    + ".gim-btn.solid:hover{background:#f6d27a;}"
    + ".gim-bar{height:3px;background:rgba(197,217,250,.15);border-radius:2px;margin-top:14px;overflow:hidden;}"
    + ".gim-bar b{display:block;height:100%;width:0;background:#ebb018;}"
    + ".gim-bar b.run{transition:width " + ROTATE_MS + "ms linear;width:100%;}"
    + ".gim-sign{font:400 11px/1.4 'Open Sans',Arial,sans-serif;color:#718dbc;margin-top:10px;}"
    /* mini cards (Growth chip) */
    + ".card.gim-mini{background:#133865;color:#fff;border:1px solid #133865;}"
    + ".card.gim-mini.t-deep{background:#0b1421;border-color:#0b1421;}"
    + ".card.gim-mini.t-light{background:#ededed;color:#133865;border-color:#d8d8d8;}"
    + ".card.gim-mini h3{font-family:Oswald,'Arial Narrow',Arial,sans-serif;text-transform:uppercase;font-size:19px;line-height:1.12;color:inherit;}"
    + ".card.gim-mini p{color:#c5d9fa;}"
    + ".card.gim-mini.t-light p{color:#0b1421;}"
    + ".card.gim-mini .gim-top{display:flex;justify-content:space-between;align-items:center;font:800 10px/1 'Open Sans',Arial,sans-serif;letter-spacing:2px;color:#ebb018;margin-bottom:10px;}"
    + ".card.gim-mini .card-cta{color:#ebb018;}"
    + ".card.gim-mini.t-light .card-cta,.card.gim-mini.t-light .gim-top{color:#365aa0;}"
    /* overlay */
    + ".gim-ovl{position:fixed;inset:0;background:rgba(11,20,33,.82);display:none;align-items:center;justify-content:center;padding:18px;z-index:9999;}"
    + ".gim-ovl.open{display:flex;}"
    + ".gim-big{position:relative;width:min(540px,100%);aspect-ratio:4/5;max-height:92vh;border-radius:14px;padding:clamp(22px,6vw,44px);box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;background:#133865;color:#fff;overflow:auto;}"
    + ".gim-big.t-deep{background:#0b1421;}.gim-big.t-light{background:#ededed;color:#133865;}"
    + ".gim-big .gim-std{color:inherit;font-size:clamp(26px,6vw,42px);}"
    + ".gim-big.t-light .gim-move{color:#0b1421;}.gim-big.t-light .gim-sign{color:#365aa0;}"
    + ".gim-x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:transparent;color:inherit;font-size:28px;cursor:pointer;}"
    + ".gim-rule{height:2px;background:#ebb018;margin:14px 0 10px;}"
    + ".gim-who{font:800 15px/1.2 'Open Sans',Arial,sans-serif;}"
    + ".gim-by{font:600 13px/1.3 'Open Sans',Arial,sans-serif;color:#ebb018;margin:-6px 0 14px;letter-spacing:.3px;}"
    + ".card.gim-mini .gim-by{margin:2px 0 6px;font-size:12px;}"
    + ".card.gim-mini.t-light .gim-by,.gim-big.t-light .gim-by{color:#365aa0;}"
    + ".gim-ple{font:700 11px/1 Nunito,'Open Sans',Arial,sans-serif;letter-spacing:3px;color:#ebb018;}"
    + ".gim-dl{position:relative;width:min(560px,100%);max-height:92vh;overflow:auto;background:#0b1421;color:#fff;border-radius:14px;padding:26px 22px 20px;box-sizing:border-box;border:2px solid #ebb018;}"
    + ".gim-dl .gim-x{color:#fff;}"
    + ".gim-dl-img{display:block;width:100%;height:auto;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.4);-webkit-touch-callout:default;}"
    + ".gim-dl-img.ph{width:auto;max-width:100%;max-height:56vh;margin:0 auto;}"
    + "@media (max-width:480px){.gim-long{display:none}}"
    + "@media (prefers-reduced-motion: reduce){.gim-feat,.gim-badge i{animation:none}.gim-slide{transition:none}.gim-bar b.run{transition:none}}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function mark(light) {
    var d1 = light ? "#133865" : "#ffffff", d2 = light ? "#718dbc" : "#c5d9fa";
    var pts = [[60,14,d1],[99.8,37,d2],[99.8,83,d1],[60,106,d2],[20.2,83,d1],[20.2,37,d2]];
    var s = '<svg class="gim-mark" width="30" height="30" viewBox="0 0 120 120" aria-hidden="true">';
    pts.forEach(function (p) { s += '<line x1="60" y1="60" x2="' + p[0] + '" y2="' + p[1] + '" stroke="#718dbc" stroke-width="6"/>'; });
    pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + p[2] + '"/>'; });
    return s + '<circle cx="60" cy="60" r="22" fill="#ebb018"/></svg>';
  }

  /* ---------------- overlay ---------------- */
  var ovl = document.createElement("div");
  ovl.className = "gim-ovl";
  ovl.setAttribute("role", "dialog");
  ovl.setAttribute("aria-modal", "true");
  ovl.setAttribute("aria-label", "Growth in Motion card");
  document.body.appendChild(ovl);
  var lastFocus = null;
  function openCard(week, i) {
    var c = week.cards[i], light = c.tone === "light";
    lastFocus = document.activeElement;
    ovl.innerHTML = '<div class="gim-big t-' + esc(c.tone || "navy") + '">'
      + '<button class="gim-x" aria-label="Close">&times;</button>'
      + '<div style="display:flex;align-items:center;gap:10px;">' + mark(light) + '<span class="gim-wk" style="color:inherit;opacity:.85">Growth in Motion · ' + pad(i + 1) + '</span></div>'
      + '<div><div class="gim-lab">THE STANDARD<span class="gim-lane">' + esc(c.lane) + '</span></div>'
      + '<h3 class="gim-std">' + esc(c.standard) + '</h3>'
      + '<div class="gim-lab">THE MOVE</div><p class="gim-move">' + esc(c.move) + '</p></div>'
      + '<div><div class="gim-rule"></div><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap;">'
      + '<div class="gim-who">— ' + esc(byline(c)) + '</div>'
      + '<span class="gim-ple">PROTECT · LAND · EXPAND</span></div>'
      + '<div class="gim-sign">Prepared by Lumen | FSG Business Development AI</div>'
      + '<button class="gim-btn solid" data-act="dl" style="margin-top:14px;align-self:flex-start">Download</button></div></div>';
    ovl._card = { week: week, i: i };
    ovl.classList.add("open");
    ovl.querySelector(".gim-x").focus();
  }
  function closeCard() { ovl.classList.remove("open"); ovl.innerHTML = ""; ovl._card = null; ovl._gim = null; if (lastFocus) lastFocus.focus(); lastFocus = null; }
  ovl.addEventListener("click", function (e) { if (e.target === ovl || e.target.classList.contains("gim-x")) closeCard(); });
  ovl.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCard(); });
  /* ---------------- download: phone + desktop wallpaper PNGs ---------------- */
  var SIZES = {
    phone:   { w: 1290, h: 2796, label: "Phone wallpaper" },
    desktop: { w: 2560, h: 1440, label: "Desktop wallpaper" }
  };
  var TONES = {
    navy:  { bg: "#133865", fg: "#ffffff", sub: "#c5d9fa", meta: "#c5d9fa", d1: "#ffffff", d2: "#c5d9fa" },
    deep:  { bg: "#0b1421", fg: "#ffffff", sub: "#c5d9fa", meta: "#c5d9fa", d1: "#ffffff", d2: "#c5d9fa" },
    light: { bg: "#ededed", fg: "#133865", sub: "#0b1421", meta: "#365aa0", d1: "#133865", d2: "#718dbc" }
  };
  function fontsReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([
      document.fonts.load("700 100px Oswald"), document.fonts.load("400 50px 'Open Sans'"),
      document.fonts.load("800 50px 'Open Sans'"), document.fonts.load("800 50px Nunito")
    ]).catch(function () {});
  }
  function spaced(ctx, text, x, y, sp) {
    for (var k = 0; k < text.length; k++) { ctx.fillText(text[k], x, y); x += ctx.measureText(text[k]).width + sp; }
    return x;
  }
  function spacedW(ctx, text, sp) { var w = 0; for (var k = 0; k < text.length; k++) w += ctx.measureText(text[k]).width + sp; return w - sp; }
  function wrap(ctx, text, maxW) {
    var words = text.split(" "), lines = [], line = "";
    words.forEach(function (w) { var t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line);
    return lines;
  }
  function drawMark(ctx, cx, cy, s, t, alpha) {
    ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
    var r = s * 0.383, pts = [[-90, t.d1], [-30, t.d2], [30, t.d1], [90, t.d2], [150, t.d1], [210, t.d2]];
    ctx.strokeStyle = "#718dbc"; ctx.lineWidth = s * 0.05;
    pts.forEach(function (p) { var a = p[0] * Math.PI / 180; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); ctx.stroke(); });
    pts.forEach(function (p) { var a = p[0] * Math.PI / 180; ctx.fillStyle = p[1]; ctx.beginPath(); ctx.arc(cx + r * Math.cos(a), cy + r * Math.sin(a), s * 0.092, 0, 7); ctx.fill(); });
    ctx.fillStyle = "#ebb018"; ctx.beginPath(); ctx.arc(cx, cy, s * 0.183, 0, 7); ctx.fill();
    ctx.restore();
  }
  function renderCard(week, i, kind) {
    var c = week.cards[i], t = TONES[c.tone] || TONES.navy, S = SIZES[kind];
    var cv = document.createElement("canvas"); cv.width = S.w; cv.height = S.h;
    var ctx = cv.getContext("2d"), phone = kind === "phone";
    var M = phone ? 110 : 200, maxW = phone ? S.w - 2 * M : 1560;
    ctx.fillStyle = t.bg; ctx.fillRect(0, 0, S.w, S.h);
    if (!phone) drawMark(ctx, S.w - 330, S.h / 2, 760, t, 0.10);
    ctx.textBaseline = "alphabetic";

    // Standard sizing: shrink until it fits in a sane number of lines
    var stdSize = phone ? 132 : 118, lines;
    do { ctx.font = "700 " + stdSize + "px Oswald, 'Arial Narrow', Arial, sans-serif"; lines = wrap(ctx, c.standard.toUpperCase(), maxW); if (lines.length <= (phone ? 6 : 4)) break; stdSize -= 6; } while (stdSize > 60);
    var moveSize = phone ? 54 : 46; ctx.font = "400 " + moveSize + "px 'Open Sans', Arial, sans-serif";
    var mLines = wrap(ctx, c.move, phone ? maxW : 1300);

    // Header (lockup)
    var y = phone ? 820 : 200;   // phone: clears the lock-screen clock
    drawMark(ctx, M + 50, y, 100, t);
    ctx.fillStyle = t.fg; ctx.font = "800 44px Nunito, 'Open Sans', Arial, sans-serif";
    spaced(ctx, "GROWTH", M + 130, y - 4, 5);
    ctx.fillStyle = t.meta; ctx.font = "800 38px Nunito, 'Open Sans', Arial, sans-serif";
    spaced(ctx, "HUB", M + 132, y + 40, 22);

    // Body
    y += phone ? 190 : 170;
    ctx.fillStyle = "#ebb018"; ctx.fillRect(M, y, 130, 10);
    ctx.fillStyle = t.meta; ctx.font = "600 30px 'Open Sans', Arial, sans-serif";
    spaced(ctx, "GROWTH IN MOTION · " + pad(i + 1) + "  ·  " + weekLabel(week.week).toUpperCase(), M + 160, y + 12, 4);
    y += 100;
    ctx.fillStyle = "#ebb018"; ctx.font = "800 28px 'Open Sans', Arial, sans-serif";
    var lx = spaced(ctx, "THE STANDARD", M, y, 6) + 24;
    var lw = spacedW(ctx, c.lane, 4) + 32;
    ctx.strokeStyle = "#ebb018"; ctx.lineWidth = 2; ctx.strokeRect(lx, y - 32, lw, 44);
    spaced(ctx, c.lane, lx + 16, y, 4);
    y += 30 + stdSize;
    ctx.fillStyle = t.fg; ctx.font = "700 " + stdSize + "px Oswald, 'Arial Narrow', Arial, sans-serif";
    lines.forEach(function (ln, k) { ctx.fillText(ln, M, y + k * stdSize * 1.06); });
    if (c.by) {
      y += (lines.length - 1) * stdSize * 1.06 + (phone ? 80 : 66);
      ctx.fillStyle = "#ebb018"; ctx.font = "600 " + (phone ? 40 : 34) + "px 'Open Sans', Arial, sans-serif";
      ctx.fillText("— " + c.by, M, y);
      y += phone ? 110 : 90;
    } else {
      y += (lines.length - 1) * stdSize * 1.06 + (phone ? 110 : 90);
    }
    ctx.fillStyle = "#ebb018"; ctx.font = "800 28px 'Open Sans', Arial, sans-serif";
    spaced(ctx, "THE MOVE", M, y, 6);
    y += 30 + moveSize;
    ctx.fillStyle = t.sub; ctx.font = "400 " + moveSize + "px 'Open Sans', Arial, sans-serif";
    mLines.forEach(function (ln, k) { ctx.fillText(ln, M, y + k * moveSize * 1.4); });

    // Footer
    var fy = S.h - (phone ? 330 : 200);
    ctx.fillStyle = "#ebb018"; ctx.fillRect(M, fy, phone ? maxW : S.w - 2 * M, 3);
    // Wallpapers are the person's, not ours: no name, no title, no stamp.
    ctx.fillStyle = "#ebb018"; ctx.font = "800 30px Nunito, 'Open Sans', Arial, sans-serif";
    spaced(ctx, "PROTECT · LAND · EXPAND", M, fy + 80, 6);
    return new Promise(function (res) { cv.toBlob(function (b) { res(b); }, "image/png"); });
  }

  var dlFile = null, dlUrl = null;
  function openDownload(week, i) {
    lastFocus = lastFocus || document.activeElement;
    ovl.innerHTML = '<div class="gim-dl"><button class="gim-x" aria-label="Close">&times;</button>'
      + '<div class="gim-lab" style="margin-bottom:6px">DOWNLOAD · GROWTH IN MOTION ' + pad(i + 1) + '</div>'
      + '<h3 class="gim-std" style="font-size:24px;margin-bottom:14px">Save it to Photos or set it as your wallpaper.</h3>'
      + '<div class="gim-acts" style="margin-bottom:14px"><button class="gim-btn solid" data-dl="phone">Phone wallpaper</button><button class="gim-btn" data-dl="desktop">Desktop wallpaper</button></div>'
      + '<div class="gim-dl-out"></div></div>';
    ovl.classList.add("open");
    ovl.querySelector('[data-dl="phone"]').focus();
    ovl._gim = { week: week, i: i };
    make("phone");
  }
  function make(kind) {
    var st = ovl._gim, out = ovl.querySelector(".gim-dl-out"); if (!st || !out) return;
    ovl.querySelectorAll("[data-dl]").forEach(function (b) { b.classList.toggle("solid", b.getAttribute("data-dl") === kind); });
    out.innerHTML = '<div class="gim-sign">Building your ' + SIZES[kind].label.toLowerCase() + '…</div>';
    fontsReady().then(function () { return renderCard(st.week, st.i, kind); }).then(function (blob) {
      if (!blob) { out.innerHTML = '<div class="gim-sign">Couldn\'t build the image on this browser.</div>'; return; }
      if (dlUrl) URL.revokeObjectURL(dlUrl);
      dlUrl = URL.createObjectURL(blob);
      var name = "growth-in-motion-" + st.week.week + "-" + pad(st.i + 1) + "-" + kind + ".png";
      try { dlFile = new File([blob], name, { type: "image/png" }); } catch (e) { dlFile = null; }
      var canShare = !!(dlFile && navigator.canShare && navigator.canShare({ files: [dlFile] }));
      out.innerHTML = '<img class="gim-dl-img' + (kind === "phone" ? " ph" : "") + '" src="' + dlUrl + '" alt="Growth in Motion card, ' + esc(SIZES[kind].label) + '">'
        + '<div class="gim-acts" style="margin-top:12px">'
        + (canShare ? '<button class="gim-btn solid" data-save="share">Save to Photos</button>' : '')
        + '<a class="gim-btn' + (canShare ? '' : ' solid') + '" href="' + dlUrl + '" download="' + name + '" style="text-decoration:none;display:inline-flex;align-items:center">Download PNG</a></div>'
        + '<div class="gim-sign">On iPhone: tap Save to Photos, or press and hold the image. Then Photos › Share › Use as Wallpaper.</div>';
    });
  }
  ovl.addEventListener("click", function (e) {
    var k = e.target.getAttribute && e.target.getAttribute("data-dl");
    if (k) { make(k); return; }
    if (e.target.getAttribute && e.target.getAttribute("data-save") === "share" && dlFile) {
      navigator.share({ files: [dlFile], title: "Growth in Motion" }).catch(function () {});
    }
    if (e.target.getAttribute && e.target.getAttribute("data-act") === "dl" && ovl._card) {
      openDownload(ovl._card.week, ovl._card.i);
    }
  });

  /* ---------------- grid: every card, Growth chip only ---------------- */
  var grid = document.getElementById("ghMotionGrid");
  if (grid) {
    var html = "";
    live.forEach(function (w) {
      w.cards.forEach(function (c, i) {
        var tags = "growth in motion motivation standard move development " + c.lane + " " + c.standard + " " + c.move + " " + weekLabel(w.week);
        html += '<a href="#" class="card gim-mini t-' + esc(c.tone || "navy") + '" data-section="tools" data-chip-only="true" data-gim-week="' + esc(w.week) + '" data-gim-i="' + i + '" data-tags="' + esc(tags.toLowerCase()) + '">'
          + '<div class="gim-top"><span>' + esc(c.lane) + '</span><span>' + esc(weekLabel(w.week)) + ' · ' + pad(i + 1) + '</span></div>'
          + '<h3>' + esc(c.standard) + '</h3>'
          + (c.by ? '<div class="gim-by">— ' + esc(c.by) + '</div>' : '')
          + '<p>' + esc(c.move) + '</p>'
          + '<span class="card-cta">Open card</span></a>';
      });
    });
    grid.innerHTML = html;
    grid.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest(".gim-mini") : null;
      if (!a) return;
      e.preventDefault();
      var w = live.filter(function (x) { return x.week === a.getAttribute("data-gim-week"); })[0];
      if (w) openCard(w, +a.getAttribute("data-gim-i"));
    });
  }

  /* ---------------- TODAY'S CARD: the gold strip at the top of the main page ----------------
     First thing you see after the passcode. One card a day from the live week:
     Mon = card 1, Tue = card 2 ... Sun = card 7 (the full set stays behind the Growth chip).
     "Lock it in" is a one-tap commitment, remembered in this browser until tomorrow. */
  (function () {
    var host = document.getElementById("ghToday");
    if (!host || !current.cards.length) return;
    var DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    var now = new Date(), dow = now.getDay();          // 0 = Sun
    var di = (dow + 6) % 7;                            // Mon = 0 ... Sun = 6
    var ti = di % current.cards.length, c = current.cards[ti];
    var KEY = "gh-today-lock", stamp = today + "|" + current.week + "|" + ti;
    function isLocked() { try { return localStorage.getItem(KEY) === stamp; } catch (e) { return false; } }
    function setLocked() { try { localStorage.setItem(KEY, stamp); } catch (e) {} }

    var tcss = ""
      + "#ghToday{background:#ebb018;color:#0b1421;position:relative;overflow:hidden;animation:gtIn .6s cubic-bezier(.2,.8,.2,1) both;}"
      + "#ghToday::after{content:'';position:absolute;top:0;bottom:0;left:-40%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);animation:gtSweep 2.8s ease-in-out .5s 2;pointer-events:none;}"
      + "@keyframes gtIn{from{transform:translateY(-100%);opacity:0}to{transform:none;opacity:1}}"
      + "@keyframes gtSweep{0%{left:-40%}100%{left:130%}}"
      + ".gt-in{max-width:1100px;margin:0 auto;padding:16px 20px;display:flex;align-items:center;gap:18px;}"
      + ".gt-tag{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;font:800 10px/1 'Open Sans',Arial,sans-serif;letter-spacing:2.5px;}"
      + ".gt-tag b{font:700 22px/1 Oswald,'Arial Narrow',Arial,sans-serif;letter-spacing:1px;}"
      + ".gt-body{flex:1;min-width:0;}"
      + ".gt-kick{font:800 10.5px/1 'Open Sans',Arial,sans-serif;letter-spacing:2.5px;margin-bottom:6px;opacity:.85;}"
      + ".gt-std{font:700 clamp(18px,2.6vw,26px)/1.1 Oswald,'Arial Narrow',Arial,sans-serif;text-transform:uppercase;margin:0 0 4px;color:#0b1421;}"
      + ".gt-move{font:400 14px/1.45 'Open Sans',Arial,sans-serif;margin:0;color:#0b1421;}"
      + ".gt-by{font:700 12.5px/1.3 'Open Sans',Arial,sans-serif;color:#0b1421;margin:0 0 6px;opacity:.8;}"
      + "#ghToday.done .gt-by{display:none;}"
      + ".gt-acts{flex:none;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end;}"
      + ".gt-btn{font:800 12px/1 'Open Sans',Arial,sans-serif;letter-spacing:.5px;border-radius:999px;padding:12px 16px;min-height:44px;cursor:pointer;border:2px solid #0b1421;background:transparent;color:#0b1421;transition:background .2s,color .2s;}"
      + ".gt-btn:hover,.gt-btn:focus-visible{background:#0b1421;color:#ebb018;}"
      + ".gt-btn.solid{background:#0b1421;color:#ebb018;}"
      + ".gt-btn.solid:hover{background:#133865;}"
      + ".gt-link{font:800 12px/1 'Open Sans',Arial,sans-serif;color:#0b1421;background:none;border:0;padding:12px 6px;min-height:44px;cursor:pointer;text-decoration:underline;text-underline-offset:3px;}"
      /* locked: one slim line */
      + "#ghToday.done .gt-in{padding:9px 20px;}"
      + "#ghToday.done .gt-tag,#ghToday.done .gt-move,#ghToday.done .gt-kick,#ghToday.done [data-gt=lock]{display:none;}"
      + "#ghToday.done .gt-std{font-size:15px;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}"
      + "#ghToday.done .gt-std::before{content:'\\2713  Locked in \\00b7  ';font-family:'Open Sans',Arial,sans-serif;font-weight:800;font-size:12px;letter-spacing:1.5px;}"
      + "#ghToday.done .gt-btn{min-height:36px;padding:8px 12px;}"
      + "#ghToday.pop .gt-std{animation:gtPop .5s ease;}"
      + "@keyframes gtPop{0%{transform:scale(1)}40%{transform:scale(1.04)}100%{transform:scale(1)}}"
      + "@media (max-width:720px){.gt-in{flex-wrap:wrap;gap:12px;padding:14px 16px;}.gt-tag{flex-direction:row;gap:8px;}.gt-body{flex-basis:100%;order:2;}.gt-tag{order:1;}.gt-acts{order:3;justify-content:flex-start;width:100%;}"
      + "#ghToday.done .gt-body{flex-basis:auto;flex:1;order:1}#ghToday.done .gt-acts{width:auto;order:2}#ghToday.done [data-gt=week]{display:none}"
      + "#ghToday.done .gt-std{white-space:normal;font-size:14px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}}"
      + "@media (prefers-reduced-motion: reduce){#ghToday,#ghToday::after,#ghToday.pop .gt-std{animation:none}}";
    var st = document.createElement("style"); st.textContent = tcss; document.head.appendChild(st);

    host.setAttribute("role", "region");
    host.setAttribute("aria-label", "Today's Growth in Motion card");
    host.innerHTML = '<div class="gt-in">'
      + '<div class="gt-tag">' + mark(false).replace('fill="#ffffff"', 'fill="#0b1421"').replace(/fill="#ffffff"/g, 'fill="#0b1421"').replace(/fill="#c5d9fa"/g, 'fill="#133865"').replace(/stroke="#718dbc"/g, 'stroke="#0b1421"') + '<span>TODAY</span><b>' + DAYS[dow] + '</b></div>'
      + '<div class="gt-body"><div class="gt-kick">GROWTH IN MOTION · ' + pad(ti + 1) + ' · ' + esc(c.lane) + '</div>'
      + '<h2 class="gt-std">' + esc(c.standard) + '</h2>'
      + (c.by ? '<div class="gt-by">— ' + esc(c.by) + '</div>' : '')
      + '<p class="gt-move"><b>The Move:</b> ' + esc(c.move) + '</p></div>'
      + '<div class="gt-acts" aria-live="polite">'
      + '<button class="gt-btn solid" data-gt="lock">Lock it in</button>'
      + '<button class="gt-btn" data-gt="dl">Download</button>'
      + '<button class="gt-link" data-gt="week">See this week &rarr;</button>'
      + '</div></div>';
    if (isLocked()) host.classList.add("done");

    host.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("[data-gt]") : null;
      if (!a) {
        // tapping the slim locked line opens it back up
        if (host.classList.contains("done") && e.target.closest && e.target.closest(".gt-body")) host.classList.remove("done");
        return;
      }
      var act = a.getAttribute("data-gt");
      if (act === "lock") {
        setLocked();
        host.classList.add("pop");
        setTimeout(function () { host.classList.remove("pop"); host.classList.add("done"); }, reduceMotion ? 0 : 450);
      } else if (act === "dl") {
        openDownload(current, ti);
      } else if (act === "week") {
        var chip = document.querySelector('.tag-chip[data-filter="tools"]');
        if (chip) chip.click();
        var sec = document.getElementById("tools");
        if (sec) sec.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    });
  })();

  /* ---------------- feature: this week, gold, in motion ---------------- */
  var feat = document.getElementById("ghMotionFeature");
  if (!feat) return;
  var n = current.cards.length, idx = 0, timer = null, paused = false;
  var slides = "", dots = "";
  current.cards.forEach(function (c, i) {
    slides += '<div class="gim-slide' + (i === 0 ? " on" : "") + '" aria-hidden="' + (i === 0 ? "false" : "true") + '">'
      + '<div class="gim-lab">THE STANDARD · ' + pad(i + 1) + '/' + pad(n) + '<span class="gim-lane">' + esc(c.lane) + '</span></div>'
      + '<h3 class="gim-std">' + esc(c.standard) + '</h3>'
      + (c.by ? '<div class="gim-by">— ' + esc(c.by) + '</div>' : '')
      + '<div class="gim-lab">THE MOVE</div><p class="gim-move">' + esc(c.move) + '</p></div>';
    dots += '<button class="gim-dot' + (i === 0 ? " on" : "") + '" aria-label="Card ' + (i + 1) + '"><span></span></button>';
  });
  feat.innerHTML = '<div class="gim-feat pulse"><div class="gim-inner" aria-roledescription="carousel" aria-label="Growth in Motion this week">'
    + '<div class="gim-head"><div style="display:flex;align-items:center;gap:12px;">' + mark(false)
    + '<span class="gim-badge"><i></i>THIS WEEK<span class="gim-long">&nbsp;· GROWTH IN MOTION</span></span></div>'
    + '<span class="gim-wk">' + esc(weekLabel(current.week)) + '</span></div>'
    + '<div class="gim-stage" aria-live="polite">' + slides + '</div>'
    + '<div class="gim-bar"><b></b></div>'
    + '<div class="gim-foot"><div class="gim-dots">' + dots + '</div>'
    + '<div class="gim-acts"><button class="gim-btn" data-act="pause">Pause</button>'
    + '<button class="gim-btn" data-act="download">Download</button>'
    + '<button class="gim-btn solid" data-act="all">All ' + n + ' cards &rarr;</button></div></div>'
    + '<div class="gim-sign"><span class="gim-signby">— ' + esc(byline(current.cards[0])) + '</span> &nbsp;|&nbsp; Prepared by Lumen | FSG Business Development AI</div>'
    + '</div></div>';

  var slideEls = feat.querySelectorAll(".gim-slide"), dotEls = feat.querySelectorAll(".gim-dot");
  var bar = feat.querySelector(".gim-bar b"), pauseBtn = feat.querySelector('[data-act="pause"]');
  function show(i) {
    idx = (i + n) % n;
    for (var k = 0; k < n; k++) {
      slideEls[k].classList.toggle("on", k === idx);
      slideEls[k].setAttribute("aria-hidden", k === idx ? "false" : "true");
      dotEls[k].classList.toggle("on", k === idx);
    }
    var sb = feat.querySelector(".gim-signby"); if (sb) sb.textContent = "— " + byline(current.cards[idx]);
    restartBar();
  }
  function restartBar() {
    bar.classList.remove("run"); void bar.offsetWidth;
    if (paused || reduceMotion) return;
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (!paused && timer) bar.classList.add("run"); }); });
  }
  function start() { stop(); if (!paused && !reduceMotion) timer = setInterval(function () { show(idx + 1); }, ROTATE_MS); restartBar(); }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  if (reduceMotion) { paused = true; pauseBtn.textContent = "Next"; }

  for (var d = 0; d < dotEls.length; d++) (function (k) { dotEls[k].addEventListener("click", function () { show(k); start(); }); })(d);
  feat.addEventListener("mouseenter", function () { stop(); bar.classList.remove("run"); });
  feat.addEventListener("mouseleave", start);
  feat.addEventListener("focusin", function () { stop(); bar.classList.remove("run"); });
  feat.addEventListener("focusout", start);
  feat.querySelector(".gim-stage").addEventListener("click", function () { openCard(current, idx); });
  feat.querySelector(".gim-stage").style.cursor = "pointer";

  feat.addEventListener("click", function (e) {
    var act = e.target.getAttribute && e.target.getAttribute("data-act");
    if (!act) return;
    if (act === "pause") {
      if (reduceMotion) { show(idx + 1); return; }
      paused = !paused; pauseBtn.textContent = paused ? "Play" : "Pause";
      paused ? (stop(), bar.classList.remove("run")) : start();
    } else if (act === "download") {
      stop(); bar.classList.remove("run");
      openDownload(current, idx);
    } else if (act === "all") {
      var chip = document.querySelector('.tag-chip[data-filter="tools"]');
      if (chip) chip.click();
      var sec = document.getElementById("tools");
      if (sec) sec.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  });
  start();
})();
