document.querySelector(".logo").addEventListener("click", function() {
    window.location.href = "dias3.html";
});


  const currencySelector = document.getElementById("currencySelector");
  const dropdown = document.getElementById("currencyDropdown");
  const selectedCurrency = document.getElementById("selectedCurrency");
  const currencyFlag = document.getElementById("currencyFlag");

  currencySelector.addEventListener("click", () => {
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
  });

  dropdown.querySelectorAll("li").forEach(item => {
    item.addEventListener("click", () => {
      const code = item.getAttribute("data-code");
      const flag = item.getAttribute("data-flag");

      selectedCurrency.textContent = code;
      currencyFlag.src = flag;
      dropdown.style.display = "none";
    });
  });

  document.addEventListener("click", function (e) {
    if (!currencySelector.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });

document.querySelector(".button-add").addEventListener("click", function() {
    window.location.href = "dias5.html";
});

document.querySelector(".button-buy").addEventListener("click", function() {
    const button = this;

    // Батырманың түсін және мәтінін өзгерту
    button.style.transition = "all 0.4s ease"
    button.style.backgroundColor = "#4CAF50"; // Жасыл түс
    button.style.color = "#fff"; // Ақ мәтін
    const originalText = button.textContent;
    button.textContent = "Рахмет! Сатып алдың 😎";

    // 3 секундтан кейін бастапқы қалпына келтіру
    setTimeout(() => {
        button.style.backgroundColor = "#EBD4FF";
        button.style.color = "#B050FD";
        button.textContent = originalText;
    }, 3000);
});