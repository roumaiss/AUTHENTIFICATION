function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  console.log(hash);
  return hash.toString(16);
}

// // Charger au démarrage
// var users = JSON.parse(localStorage.getItem("users")) || [];

// var currentUser = null; // null = nobody logged in
// // Sauvegarder
// function saveUsers() {
//   localStorage.setItem("users", JSON.stringify(users));
// }
// // creation of an accont
// function registerUser(name, email, password) {
//   var exist = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
//   if (exist)
//     return {
//       success: false,
//       message: "An account with this email already exists.",
//     };
//   const newUser = {
//     name,
//     email: email.toLowerCase(),
//     password: simpleHash(password),
//   };
//   users.push(newUser);
//   saveUsers();
//   createSession(newUser);
//   return {
//     success: true,
//   };
// }

// // login
// function loginUser(email, password) {
//   var user = users.find(
//     (u) =>
//       u.email === email.toLowerCase() && u.password === simpleHash(password),
//   );

//   if (!user) {
//     return {
//       success: false,
//       message: "Invalid email or password.",
//     };
//   }

//   createSession(user);
//   return {
//     success: true,
//   };
// }
// // session
// function createSession(user) {
//   localStorage.setItem("currentName", user.name);
//   localStorage.setItem("currentEmail", user.email);
// }

// function logout() {
//   localStorage.removeItem("currentName");
//   localStorage.removeItem("currentEmail");
// }

const users = localStorage.getItem("users")
  ? JSON.parse(localStorage.getItem("users"))
  : [];

function registerUser(name, email, password) {
  const exist = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
  if (exist)
    return {
      success: false,
      message: "This email is already used",
    };
  const newUser = {
    name,
    email: email.toLowerCase(),
    password: simpleHash(password),
  };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  createSession(newUser);
  return {
    success: true,
  };
}

function createSession(user) {
  localStorage.setItem("currentUser", JSON.stringify(user));
}

function getSession() {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
}

function loginUser(email, password) {
  const exist = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() &&
      u.password === simpleHash(password),
  );
  console.log(exist);
  if (!exist) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }
  createSession(exist);
  return {
    success: true,
  };
}

function logout() {
  localStorage.removeItem("currentUser");
}
