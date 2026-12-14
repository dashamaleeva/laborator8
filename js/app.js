const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');

if (priceRange && priceValue) {
  priceRange.addEventListener('input', () => {
    priceValue.textContent = Number(priceRange.value).toLocaleString('ru-RU') + ' ₽';
  });
}


const cartCountEl = document.getElementById('cartCount');
const addCartButtons = document.querySelectorAll('.add-to-cart-btn');
let cartCount = 3;

addCartButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    cartCount += 1;
    if (cartCountEl) {
      cartCountEl.textContent = cartCount;
    }
    const oldText = btn.textContent;
    btn.textContent = 'Добавлено ✓';
    btn.classList.replace('btn-pink', 'btn-success');
    setTimeout(() => {
      btn.textContent = oldText;
      btn.classList.replace('btn-success', 'btn-pink');
    }, 1000);
  });
});


const quickViewModal = document.getElementById('quickViewModal');

if (quickViewModal) {
  quickViewModal.addEventListener('show.bs.modal', (event) => {
    const triggerBtn = event.relatedTarget;
    if (!triggerBtn) return;

    document.getElementById('quickViewTitle').textContent = triggerBtn.dataset.title;
    document.getElementById('quickViewPrice').textContent = triggerBtn.dataset.price;
    document.getElementById('quickViewImg').src = triggerBtn.dataset.img;
  });
}
