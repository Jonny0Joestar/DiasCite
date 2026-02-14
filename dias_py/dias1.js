function checkLogin() {
  const acc = document.getElementById("account").value;
  const pass = document.getElementById("password").value;
  const savedAcc = localStorage.getItem("account");
  const savedPass = localStorage.getItem("password");
  if (acc === savedAcc && pass === savedPass) {
    window.location.href = "dias3.html"; // 👉 3ші бетке өтеміз
  } else {
    document.getElementById("error-message").style.display = "block";
  }
}