let progress = 0;

function login() {
  let user = document.getElementById("username").value;

  if (user === "") {
    alert("Enter your name");
    return;
  }

  localStorage.setItem("user", user);
  document.getElementById("login").style.display = "none";
  document.getElementById("content").style.display = "block";
}

function checkAnswer(answer) {
  let result = document.getElementById("result");

  if (answer === "a") {
    result.innerHTML = "✅ Correct!";
    updateProgress(50);
  } else {
    result.innerHTML = "❌ Wrong!";
  }
}
function updateProgress(value) {
  progress += value;

  if (progress > 100) progress = 100;

  document.getElementById("progressBar").value = progress;
  document.getElementById("progressText").innerText = progress + "%";

  localStorage.setItem("progress", progress);
}

// Load saved progress
window.onload = function () {
  let savedProgress = localStorage.getItem("progress");

  if (savedProgress) {
    progress = savedProgress;
    document.getElementById("progressBar").value = progress;
    document.getElementById("progressText").innerText = progress + "%";
  }
};