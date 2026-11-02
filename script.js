// Small interactions for the frontend demo.
// The backend/database can be connected later.

const chips = document.querySelectorAll(".input-chips button");
const result = document.getElementById("inputResult");

const paths = {
  "DSA": "Recommended path: Learn DSA → Follow the DSA roadmap → Solve topic-wise problems → Take quizzes → Prepare for DSA interviews.",
  "Java": "Recommended path: Learn Java → Practice OOP → Build a Java project → Revise interview questions → Track your progress.",
  "Web Development": "Recommended path: HTML/CSS → JavaScript → Frontend → Backend → Build projects → Prepare for development interviews.",
  "Projects": "Recommended path: Choose your skill → Filter project ideas → Follow development steps → Track tasks → Add the project to your portfolio.",
  "Interview Prep": "Recommended path: CS fundamentals → DSA practice → Aptitude → Technical questions → Company preparation → Mock interview."
};

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("selected"));
    chip.classList.add("selected");

    const topic = chip.dataset.search;
    result.textContent = paths[topic] || `Let's build a learning path for ${topic}.`;
  });
});

// Reveal sections as the user scrolls.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll("section").forEach((section) => {
  section.style.transition = "opacity .7s ease, transform .7s ease";
  section.style.opacity = "0";
  section.style.transform = "translateY(25px)";
  observer.observe(section);
});

const revealStyle = document.createElement("style");
revealStyle.textContent = `
  section.visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(revealStyle);



// Step 02 opens a dedicated Practice Problems page.
const openPracticeCard = document.getElementById("openPracticeProblems");
if (openPracticeCard) {
  const openPractice = () => { window.location.href = "practice.html"; };
  openPracticeCard.addEventListener("click", openPractice);
  openPracticeCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPractice();
    }
  });
}

// Show a selected subject's topic page when arriving from practice.html.
const topicIds = ["cppTopics", "dsaTopics", "javaTopics", "pythonTopics"];
const requestedTopic = window.location.hash.slice(1);
if (topicIds.includes(requestedTopic)) {
  document.body.classList.add("topic-mode");
  topicIds.forEach((id) => {
    const section = document.getElementById(id);
    if (section) section.hidden = id !== requestedTopic;
  });
  const activeTopic = document.getElementById(requestedTopic);
  if (activeTopic) {
    activeTopic.hidden = false;
    activeTopic.classList.add("visible");
    activeTopic.style.opacity = "1";
    activeTopic.style.transform = "translateY(0)";
  }
}

// Topic pages return to the separate Practice Problems page.
["backToPractice", "backToPracticeFromDSA", "backToPracticeFromJava", "backToPracticeFromPython"].forEach((id) => {
  const button = document.getElementById(id);
  if (button) button.addEventListener("click", () => { window.location.href = "practice.html"; });
});
