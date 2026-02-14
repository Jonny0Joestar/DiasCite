  const slides = document.getElementById('slides');
  const dotsContainer = document.getElementById('dots');
  const totalSlides = document.querySelectorAll('.slide').length;
  let currentIndex = 0;

  function updateSlide() {
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
    document.querySelectorAll('.dot').forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlide();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlide();
  }

  function createDots() {
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlide();
      });
      dotsContainer.appendChild(dot);
    }
  }

  const favorite = document.getElementById('favorite-heart');

favorite.addEventListener('click', () => {
  favorite.classList.toggle('active');
});

 const btn = document.getElementById("add-to-cart-btn");

btn.addEventListener("click", () => {
  // Батырма жазуын ауыстыру
  const originalText = btn.textContent;
  btn.textContent = "Добавлено в корзину";
  btn.disabled = true;

  // 2 сек. кейін қалпына келтіру
  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
  }, 2000);

  // Продукт инфосын жинау
  const product = {
    title: document.querySelector('.title')?.innerText.trim() || "Манга / JoJo's Bizarre Adventure ТОМ 1 Steel Ball Run, Jojo",
    image: document.querySelector('.product-image')?.getAttribute('src') || "photo1.png",
    price: document.querySelector('.price')?.innerText.trim() || "6790₸",
    oldPrice: document.querySelector('.old-price')?.innerText.trim() || "8290₸"
  };

  // ЛокалСтореджке қосу
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));

  // Келесі бетке өту (қаласаң)
  window.location.href = 'dias5.html';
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
  createDots();