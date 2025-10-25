document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("growthForm");
  const reportBox = document.getElementById("report");
  const output = document.getElementById("output");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("Form submitted ✅");

    const name = document.getElementById("name").value.trim();
    const productivity = Number(document.getElementById("productivity").value);
    const mood = Number(document.getElementById("mood").value);
    const habits = Number(document.getElementById("habits").value);

    if (!name || !productivity || !mood || !habits) {
      alert("Please fill out all fields!");
      return;
    }

    const score = (productivity * 0.4) + (mood * 0.3) + (habits / 10 * 0.3);

    let message = "";
    if (score >= 8) {
      message = `🔥 Excellent work, ${name}! You’re absolutely crushing your growth goals. Keep it up!`;
    } else if (score >= 5) {
      message = `🌿 Nice job, ${name}! You’re on a steady path. Small daily improvements will take you far.`;
    } else {
      message = `🌱 Hey ${name}, every big change starts small. Stay consistent — your growth journey just began!`;
    }

    output.textContent = message;
    reportBox.classList.remove("hidden");
  });
});
