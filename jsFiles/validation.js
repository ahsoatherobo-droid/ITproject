const form = document.getElementById("form");
const errorMessage = document.getElementById("error-message");


const isSignupPage = document.body.classList.contains("signupBody");
const isLoginPage = document.body.classList.contains("loginBody");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("email-input").value;
  let password = document.getElementById("pass-input").value;


  if (isSignupPage) {
    let repeatPassword = document.getElementById("rep-pass-input").value;

   
    if (!email || !password || !repeatPassword) {
      errorMessage.style.color = "red";
      errorMessage.innerText = "All fields are required";
      return;
    }

    if (password !== repeatPassword) {
      errorMessage.style.color = "red";
      errorMessage.innerText = "Passwords do not match";
      return;
    }

  
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    errorMessage.style.color = "green";
    errorMessage.innerText = "Account created successfully";

    setTimeout(() => {
      window.location.href = "loginPage.html";
    }, 1000);
  }

  if (isLoginPage) {
    let savedEmail = localStorage.getItem("email");
    let savedPassword = localStorage.getItem("password");

    if (!savedEmail || !savedPassword) {
      errorMessage.style.color = "red";
      errorMessage.innerText = "No account found, please sign up first";
      return;
    }

    if (email === savedEmail && password === savedPassword) {
      errorMessage.style.color = "green";
      errorMessage.innerText = "Login successful";

      localStorage.setItem("loggedIn", "true");
      
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      errorMessage.style.color = "red";
      errorMessage.innerText = "Wrong email or password";
    }
  }
});