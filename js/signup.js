
var signUpName = document.getElementById("signName");
var signUpEmail = document.getElementById("signEmail");
var signUpPassword = document.getElementById("signPassword");
var message = document.getElementById("message");


var users = JSON.parse(localStorage.getItem("user")) || [];


function add() {
  var name = signUpName.value.trim();
  var email = signUpEmail.value.trim();
  var password = signUpPassword.value.trim();


  if (name === "" || email === "" || password === "") {
    message.innerHTML = `<p class='text-danger text-center'> All inputs are required!</p>`;
    return;
  }

  //   الإيميل صحيح
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    message.innerHTML = `<p class='text-danger text-center'> Please enter a valid email!</p>`;
    return;
  }

  //  الإيميل غير مكرر
  var emailExists = users.some(user => user.email.toLowerCase() === email.toLowerCase());
  if (emailExists) {
    message.innerHTML = `<p class='text-warning text-center'> This email is already registered. Try another one.</p>`;
    return;
  }

  //   مستخدم جديد
  var newUser = {
    name: name,
    email: email,
    password: password
  };

  users.push(newUser);
  localStorage.setItem("user", JSON.stringify(users));

  //  رسالة النجاح + الانتقال
  message.innerHTML = `<p class='text-success text-center'> Registration successful! Redirecting...</p>`;

  setTimeout(() => {
    location.href = "index.html";
  }, 1500);
}
