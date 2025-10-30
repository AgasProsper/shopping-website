const cart = [];

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity++;
    existing.subtotal = existing.quantity * existing.price;
  } else {
    cart.push({ name, quantity: 1, price, subtotal: price });
  }
  updateCart();
  showPanel();
}

function updateCart() {
  const panel = document.getElementById('order-card');
  const itemsList = panel.querySelector('.order-items');
  const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  itemsList.innerHTML = cart.map((item, index) => `
    <div class="order-item">
      <div class="item-info">
        <span class="item-name">${item.name}</span>
        <span class="item-qty">x${item.quantity}</span>
      </div>
      <div class="item-right">
        <span class="item-price">₦${item.subtotal.toLocaleString()}</span>
        <button class="remove-item" data-index="${index}">&times;</button>
      </div>
    </div>
  `).join('');
  
  panel.querySelector('.total-amount').textContent = `₦${total.toLocaleString()}`;

  // update cart badge with total item quantity
  setCartBadge(totalQty);
  
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index);
      cart.splice(index, 1);
      updateCart();
      if (cart.length === 0) hidePanel();
    });
  });
}

function showPanel() {
  document.getElementById('order-card').classList.add('visible');
  document.querySelector('.cart-overlay').classList.add('active');
  document.body.classList.add('cart-open');
}

function hidePanel() {
  document.getElementById('order-card').classList.remove('visible');
  document.querySelector('.cart-overlay').classList.remove('active');
  document.body.classList.remove('cart-open');
}

function clearCart() {
  if (confirm('Clear all items from cart?')) {
    cart.length = 0;
    updateCart();
    hidePanel();
  }
}

function setCartBadge(count) {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  badge.textContent = String(count);
  if (count > 0) {
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
}

function orderViaWhatsApp() {
  const message = cart.map(item => `${item.name} x${item.quantity} - ₦${item.subtotal.toLocaleString()}`).join('\n');
  const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
  const text = encodeURIComponent(`Hi Karen Baker! I'd like to order:\n\n${message}\n\nTotal: ₦${total.toLocaleString()}`);
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${text}`, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.product-order-btn, .btn-add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const name = card.querySelector('.product-title').textContent;
      const priceText = card.querySelector('.product-price').textContent.replace(/[₦,]/g, '');
      addToCart(name, parseInt(priceText));
    });
  });
  
  document.querySelectorAll('.cta-button, .btn-primary, .cta-order-btn, .special-btn, .faq-whatsapp-btn').forEach(btn => {
    if (btn.textContent.includes('WhatsApp') || btn.textContent.includes('DM')) {
      btn.addEventListener('click', () => {
        window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=Hi%20Karen%20Baker!%20I%27d%20like%20to%20place%20an%20order`, '_blank');
      });
    }
  });
  
  document.querySelectorAll('.faq-instagram-btn, .instagram-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      window.open(`https://instagram.com/${CONFIG.instagramHandle}`, '_blank');
    });
  });
  
  document.getElementById('clear-cart-btn')?.addEventListener('click', clearCart);
  document.getElementById('whatsapp-btn')?.addEventListener('click', orderViaWhatsApp);
  document.getElementById('close-panel-btn')?.addEventListener('click', hidePanel);
  document.querySelector('.cart-overlay')?.addEventListener('click', hidePanel);
  // Listen for header link fallback event
  document.addEventListener('openCart', () => {
    showPanel();
  });
  // initialize badge
  setCartBadge(cart.reduce((s, i) => s + i.quantity, 0));
});
