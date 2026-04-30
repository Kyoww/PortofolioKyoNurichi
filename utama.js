function toggleMode() {
  document.body.classList.toggle("light-mode");

  let btn = document.getElementById("modeBtn");
  btn.innerHTML = document.body.classList.contains("light-mode")
    ? "🌙 Dark"
    : "☀️ Light";
}

function showProject() {
  let project = document.getElementById("project");

  project.style.display = "block";

  setTimeout(() => {
    project.classList.add("show");
  }, 50);

  project.scrollIntoView({
    behavior: "smooth"
  });
}