// 1. Kazi ya Dark Mode
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeBtn.textContent = "☀️ Light Mode";
  } else {
    themeBtn.textContent = "🌙 Dark Mode";
  }
});

// 2. Kazi ya Fomu (Kuandika ujumbe ndani ya ukurasa)
const form = document.getElementById("contactForm");
const responseMsg = document.getElementById("responseMsg");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("userName").value;

  responseMsg.textContent = "✅ Asante sana " + name + "! Ujumbe wako umepokelewa.";
  form.reset();
});
