let DefaultUserName = "admin";
let DefaultUserPassword = "admin123";

const usernameInput = document.getElementById("username");
const UserPassword = document.getElementById("password");
const LoginBtn = document.getElementById("btn");
const ErrorAlert = document.getElementById("error-message");

LoginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  const enteredUsername = usernameInput.value.trim();
  const enteredPassword = UserPassword.value.trim();

  if (
    enteredUsername === DefaultUserName &&
    enteredPassword === DefaultUserPassword
  ) {
    localStorage.setItem("isLoggedIn", "true");

    window.location.href = "dashboard.html";
  } else {
    Swal.fire({
      title: "Wrong Input!",
      text: "Username or Password is wrong!",
      icon: "error",
      confirmButtonText: "OK",
    });
  }
});
