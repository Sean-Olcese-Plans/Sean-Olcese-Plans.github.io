const skillsList = document.querySelector("#skills-list");
const spotlight = document.querySelector("#skills-spotlight");
const currentSkill = document.querySelector("#current-skill");
const currentDetail = document.querySelector("#current-skill-detail");
const toggleSkills = document.querySelector("#toggle-skills");
const entries = skillsList.querySelectorAll("li");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let nextIndex = 0;
let timer;

function showNextEntry() {
  const entry = entries[nextIndex];
  currentSkill.textContent = entry.querySelector(".skill-word").textContent;
  currentDetail.textContent = entry.querySelector(".skill-detail").textContent.trim();
  nextIndex = (nextIndex + 1) % entries.length;
}

function startRotation() {
  showNextEntry();
  spotlight.hidden = false;
  skillsList.classList.add("skills-list-visually-hidden");
  toggleSkills.textContent = "Show all";
  timer = window.setInterval(showNextEntry, 6000);
}

function showAllEntries() {
  window.clearInterval(timer);
  spotlight.hidden = true;
  skillsList.classList.remove("skills-list-visually-hidden");
  toggleSkills.textContent = "Resume rotation";
}

if (!reducedMotion.matches && entries.length > 1) {
  toggleSkills.hidden = false;
  startRotation();

  toggleSkills.addEventListener("click", () => {
    if (spotlight.hidden) {
      startRotation();
    } else {
      showAllEntries();
    }
  });
}