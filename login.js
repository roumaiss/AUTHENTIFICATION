// document.getElementById("toggle-pass").addEventListener("click", function () {
//   const input = document.getElementById("password");
//   input.type = input.type === "password" ? "text" : "password";
// });

const loginBtn = document.getElementById("login-btn");

loginBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  loginBtn.classList.add("loading");
  loginBtn.disabled = true;

  setTimeout(() => {
    const result = loginUser(email, password);
    loginBtn.classList.remove("loading");
    loginBtn.disabled = false;

    if (result.success) {
      document.getElementById("card").classList.add("fade-out");
      setTimeout(() => (window.location.href = "home.html"), 400);
    } else {
      alert(result.message);
    }
  }, 600);
});
