const btnMinus = document.getElementById('btn-minus');
const btnPlus = document.getElementById('btn-plus');
const quantityEl = document.getElementById('quantity');
const currentPriceEl = document.getElementById('current-price');
const summaryItemsPriceEl = document.getElementById('summary-items-price');
const summaryTotalEl = document.getElementById('summary-total');
const orderBtn = document.getElementById('order-btn');
const agreeCheckbox = document.getElementById('agree-checkbox');

const basePrice = 6790;
const discount = 1500;
let quantity = 1;

function updatePrices() {
   const totalPrice = basePrice * quantity;
   const discountedPrice = totalPrice - discount;

   quantityEl.textContent = quantity;
   currentPriceEl.textContent = discountedPrice > 0 ? discountedPrice : 0;
   summaryItemsPriceEl.textContent = totalPrice;
   summaryTotalEl.textContent = discountedPrice > 0 ? discountedPrice : 0;
 }

btnPlus.addEventListener('click', () => {
   quantity++;
   updatePrices();
});

btnMinus.addEventListener('click', () => {
   if (quantity > 1) {
     quantity--;
     updatePrices();
   }
});

agreeCheckbox.addEventListener('change', () => {
   orderBtn.disabled = !agreeCheckbox.checked;
});