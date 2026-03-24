// const createAcc = document.getElementById("register-btn");

// createAcc.addEventListener("click", function () {
//   const name = document.getElementById("name").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value;
//   const confirm = document.getElementById("confirm").value;

//   if (!name || !email || !password || !confirm) {
//     alert("Please fill in all fields.");
//     return;
//   }
//   if (password.length < 6) {
//     alert("Password must be at least 6 characters.");
//     return;
//   }
//   if (password !== confirm) {
//     alert("Passwords do not match.");
//     return;
//   }
//   createAcc.classList.add("loading");
//   createAcc.disabled = true;
//   setTimeout(function () {
//     const result = registerUser(name, email, password);
//     createAcc.classList.remove("loading");
//     createAcc.disabled = false;

//     if (result.success) {
//       setTimeout(() => (window.location.href = "home.html"), 1200);
//     } else {
//       alert(result.message);
//     }
//   }, 700);
// });

const createAcc = document.getElementById("register-btn");

createAcc.addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;
  if (!name || !email || !password || !confirm) {
    alert("Please fill in all fields.");
    return;
  }
  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }
  if (password !== confirm) {
    alert("Passwords do not match.");
    return;
  }
  createAcc.classList.add("loading");
  createAcc.disabled = true;
  setTimeout(() => {
    const result = registerUser(name, email, password);
    createAcc.classList.remove("loading");
    createAcc.disabled = false;
    if (result.success) {
      setTimeout(() => (window.location.href = "home.html"), 1200);
    } else {
      alert(result.message);
    }
  }, 700);
});
