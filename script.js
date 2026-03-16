const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const successMessage = document.getElementById("successMessage");

  emailError.textContent = "";
  passwordError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(email === ""){
    emailError.textContent = "Email is required";
    isValid = false;
  } 
  else if(!emailPattern.test(email)){
    emailError.textContent = "Enter a valid email";
    isValid = false;
  }

  if(password === ""){
    passwordError.textContent = "Password is required";
    isValid = false;
  }
  else if(password.length < 6){
    passwordError.textContent = "Password must be at least 6 characters";
    isValid = false;
  }

  if(isValid){
    successMessage.textContent = "Login successful!";
  }
});