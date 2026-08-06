const STORAGE_KEY = 'novaBagItems';
const WISHLIST_KEY = 'novaWishlist';
let bagItems = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
let activeCategory = 'all';

const categoryFor = item => item.category || (['001','002','003'].includes(item.id) ? 'women' : ['006','007','008'].includes(item.id) ? 'men' : 'accessories');
const money = value => `₹${Number(value).toLocaleString('en-IN')}`;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
}

function updateHeader() {
  document.querySelectorAll('.bag-item-count').forEach(el => {
    el.textContent = bagItems.length;
    el.style.display = bagItems.length ? 'inline-flex' : 'none';
  });
  const count = document.querySelector('.wishlist-count');
  if (count) { count.textContent = wishlist.length; count.style.display = wishlist.length ? 'inline-flex' : 'none'; }
}

function showToast(message) {
  const toast = document.querySelector('.toast');
  if (!toast) return;
  toast.textContent = message; toast.classList.add('show');
  clearTimeout(window.novaToast); window.novaToast = setTimeout(() => toast.classList.remove('show'), 2200);
}

function filteredItems() {
  const query = (document.querySelector('.search-input')?.value || '').trim().toLowerCase();
  return items.filter(item => (activeCategory === 'all' || categoryFor(item) === activeCategory) &&
    (!query || `${item.company} ${item.item_name}`.toLowerCase().includes(query)));
}

function renderProducts() {
  const container = document.querySelector('#itemsContainer');
  if (!container) return;
  const results = filteredItems();
  document.querySelector('.empty-state').hidden = results.length > 0;
  container.innerHTML = results.map(item => `
    <article class="item-container">
      <div class="item-image-wrap"><img class="item-image" src="${item.image}" alt="${item.item_name}"><button class="item-wish ${wishlist.includes(item.id) ? 'saved' : ''}" data-wish="${item.id}" aria-label="${wishlist.includes(item.id) ? 'Remove from' : 'Add to'} wishlist">${wishlist.includes(item.id) ? '♥' : '♡'}</button></div>
      <div class="item-meta"><div class="item-topline"><div class="company-name">${item.company}</div><div class="rating">${item.rating.stars ? `★ ${item.rating.stars}` : 'New'}</div></div><div class="item-name">${item.item_name}</div><div class="price">${money(item.current_price)} <span class="original-price">${money(item.original_price)}</span><span class="discount">${item.discount_percentage ? `${item.discount_percentage}% off` : ''}</span></div><button class="btn-add-bag" data-add="${item.id}">${bagItems.includes(item.id) ? 'In your bag ✓' : 'Add to bag'}</button></div>
    </article>`).join('');
}

function addToBag(id) {
  if (!bagItems.includes(id)) { bagItems.push(id); saveState(); updateHeader(); renderProducts(); showToast('Added to your bag'); }
  else showToast('This piece is already in your bag');
}

document.addEventListener('click', event => {
  const addButton = event.target.closest('[data-add]');
  const wishButton = event.target.closest('[data-wish]');
  if (addButton) addToBag(addButton.dataset.add);
  if (wishButton) {
    const id = wishButton.dataset.wish;
    wishlist = wishlist.includes(id) ? wishlist.filter(itemId => itemId !== id) : [...wishlist, id];
    saveState(); updateHeader(); renderProducts(); showToast(wishlist.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist');
  }
});

document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-button').forEach(item => item.classList.remove('selected'));
  button.classList.add('selected'); activeCategory = button.dataset.category; renderProducts();
}));
document.querySelector('.search-input')?.addEventListener('input', renderProducts);
document.querySelector('#wishlistButton')?.addEventListener('click', () => {
  showToast(wishlist.length ? `${wishlist.length} saved piece${wishlist.length > 1 ? 's' : ''}` : 'Your wishlist is empty');
});
document.querySelector('#newsletterForm')?.addEventListener('submit', event => {
  event.preventDefault(); event.target.querySelector('.form-message').textContent = 'You’re on the list — welcome to NOVA.'; event.target.reset();
});

updateHeader(); renderProducts();
