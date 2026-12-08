(() => {
  "use strict";

  // ----- DOM references -----
  const $ = (id) => document.getElementById(id);
  const hoursEl = $("hours");
  const minutesEl = $("minutes");
  const secondsEl = $("seconds");
  const periodEl = $("period");
  const dateEl = $("date");
  const hourHand = $("hourHand");
  const minuteHand = $("minuteHand");
  const secondHand = $("secondHand");
  const btn12 = $("btn12");
  const btn24 = $("btn24");
  const ticksEl = $("ticks");

  // ----- State (remembered between visits) -----
  let is24h = false;
  try { is24h = localStorage.getItem("glassClock24h") === "true"; } catch (_) {}

  const pad = (n) => String(n).padStart(2, "0");

  // ----- Build 60 tick marks (every 5th is major) -----
  for (let i = 0; i < 60; i++) {
    const tick = document.createElement("div");
    tick.className = "tick" + (i % 5 === 0 ? " major" : "");
    tick.style.transform = `rotate(${i * 6}deg)`;
    ticksEl.appendChild(tick);
  }

  // ----- Format toggle -----
  function setFormat(use24h) {
    is24h = use24h;
    btn12.classList.toggle("active", !is24h);
    btn24.classList.toggle("active", is24h);
    btn12.setAttribute("aria-pressed", String(!is24h));
    btn24.setAttribute("aria-pressed", String(is24h));
    periodEl.hidden = is24h;
    try { localStorage.setItem("glassClock24h", String(is24h)); } catch (_) {}
    render();
  }
  btn12.addEventListener("click", () => setFormat(false));
  btn24.addEventListener("click", () => setFormat(true));

  // ----- Render the digital and analog display -----
  function render() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();
    const ms = now.getMilliseconds();

    // Digital
    const displayHour = is24h ? h : (h % 12 || 12);
    hoursEl.textContent = pad(displayHour);
    minutesEl.textContent = pad(m);
    secondsEl.textContent = pad(s);
    periodEl.textContent = h >= 12 ? "PM" : "AM";

    // Date (only rewrite when it changes)
    const dateText = now.toLocaleDateString(undefined, {
      weekday: "long", month: "long", day: "numeric", year: "numeric"
    });
    if (dateEl.textContent !== dateText) dateEl.textContent = dateText;

    // Analog – include milliseconds so the second hand sweeps smoothly
    const secDeg = (s + ms / 1000) * 6;
    const minDeg = (m + s / 60) * 6;
    const hourDeg = ((h % 12) + m / 60) * 30;
    secondHand.style.transform = `rotate(${secDeg}deg)`;
    minuteHand.style.transform = `rotate(${minDeg}deg)`;
    hourHand.style.transform = `rotate(${hourDeg}deg)`;
  }

  // ----- Animation loop -----
  function tick() {
    render();
    requestAnimationFrame(tick);
  }

  setFormat(is24h);
  requestAnimationFrame(tick);
})();
