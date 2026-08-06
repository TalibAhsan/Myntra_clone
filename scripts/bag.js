const bagContainer = document.querySelector('.bag-items-container');
const summaryContainer = document.querySelector('.bag-summary');

function renderBag() {
  const selected = bagItems.map(id => items.find(item => item.id === id)).filter(Boolean);
  document.querySelector('.bag-heading-count').textContent = `(${selected.length})`;
  if (!selected.length) {
    bagContainer.innerHTML = '<div class="empty-bag">Your bag is waiting for something good.<br><a href="../index.html#shop">Continue shopping ↗</a></div>';
    summaryContainer.innerHTML = ''; return;
  }
  bagContainer.innerHTML = selected.map(item => `<article class="bag-item-container"><div class="item-left-part"><img class="bag-item-img" src="../${item.image}" alt="${item.item_name}"></div><div class="item-right-part"><div class="company">${item.company}</div><div class="item-name">${item.item_name}</div><div class="price-container">${money(item.current_price)} <span class="original-price">${money(item.original_price)}</span><span class="discount">${item.discount_percentage ? `${item.discount_percentage}% off` : ''}</span></div><div class="return-period"><span class="return-period-days">${item.return_period || 14} day</span>&nbsp; easy returns</div><div class="delivery-details">Arrives by <span class="delivery-details-days">${item.delivery_date || 'next week'}</span></div></div><button class="remove-from-cart" data-remove="${item.id}" aria-label="Remove ${item.item_name}">×</button></article>`).join('');
  const mrp = selected.reduce((sum, item) => sum + item.original_price, 0);
  const discount = selected.reduce((sum, item) => sum + item.original_price - item.current_price, 0);
  const fee = 99; const total = mrp - discount + fee;
  summaryContainer.innerHTML = `<div class="price-header">ORDER SUMMARY</div><div class="price-item"><span>Subtotal (${selected.length} items)</span><span>${money(mrp - discount)}</span></div><div class="price-item"><span>Discount</span><span class="priceDetail-base-discount">−${money(discount)}</span></div><div class="price-item"><span>Delivery</span><span>${money(fee)}</span></div><div class="price-footer"><span>Total</span><span>${money(total)}</span></div><button class="btn-place-order" id="placeOrder">Continue to checkout ↗</button>`;
}

document.addEventListener('click', event => {
  const remove = event.target.closest('[data-remove]');
  if (remove) { bagItems = bagItems.filter(id => id !== remove.dataset.remove); saveState(); updateHeader(); renderBag(); }
  if (event.target.closest('#placeOrder')) alert('Checkout is ready for the next step.');
});
renderBag();
