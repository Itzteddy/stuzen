"use strict";

document.documentElement.classList.add("js");

const launchTime = new Date("2027-01-01T00:00:00+05:30").getTime();
const timer = document.querySelector("#countdown-timer");
let countdownInterval;
const timeValues = {
  days: timer.querySelector('[data-time="days"]'),
  hours: timer.querySelector('[data-time="hours"]'),
  minutes: timer.querySelector('[data-time="minutes"]'),
  seconds: timer.querySelector('[data-time="seconds"]')
};

function updateCountdown() {
  const remaining = launchTime - Date.now();

  if (remaining <= 0) {
    timer.classList.add("countdown--complete");
    timer.setAttribute("aria-label", "Happy New Year! Our journey begins.");
    timer.textContent = "HAPPY NEW YEAR! OUR JOURNEY BEGINS.";
    window.clearInterval(countdownInterval);
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  timeValues.days.textContent = String(Math.floor(seconds / 86400)).padStart(3, "0");
  timeValues.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  timeValues.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  timeValues.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

updateCountdown();
if (Date.now() < launchTime) {
  countdownInterval = window.setInterval(updateCountdown, 1000);
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
