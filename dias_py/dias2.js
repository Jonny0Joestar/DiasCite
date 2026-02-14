document.querySelector(".register-btn").addEventListener("click", () => {
      const acc = document.getElementById("account").value.trim();
      const pass = document.getElementById("new-password").value.trim();
      const confirmPass = document.getElementById("confirm-password").value.trim();
      const msg = document.getElementById("message");

      msg.classList.remove("show", "success", "error");

      if (!acc || !pass || !confirmPass) {
        msg.textContent = "Барлық жолдарды толтыр!";
        msg.classList.add("fade-message", "error", "show");
        return;
      }

      if (pass !== confirmPass) {
        msg.textContent = "❌ Порольдар бірдей емес!";
        msg.classList.add("fade-message", "error", "show");
        return;
      }

      localStorage.setItem("account", acc);
      localStorage.setItem("password", pass);

      msg.textContent = "✅ Аккаунт ашылды! Войти бетіне өтіңіз.";
      msg.classList.add("fade-message", "success", "show");

      setTimeout(() => {
        window.location.href = "dias1.html";
      }, 2500);
    });