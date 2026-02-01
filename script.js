const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const questionScreen = document.getElementById("question-screen");
const successScreen = document.getElementById("success-screen");

yesBtn.addEventListener("click", () => {
  // Hide the question and show the success message
  questionScreen.classList.add("hidden");
  successScreen.classList.remove("hidden");
});

// Optional: Make the 'No' button run away when hovered!
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});
