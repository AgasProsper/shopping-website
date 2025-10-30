const productIngredients = {
  "Purple sweet potato sourdough": ["Natural starter", "Purple sweet potato", "Unbleached wheat flour", "Sea salt"],
  "Plain sourdough": ["Natural starter", "Unbleached wheat flour", "Sea salt", "Filtered water"],
  "Cinnamon raisin sourdough": ["Natural starter", "Dried raisins", "Ground cinnamon", "Organic yeast"],
  "Multiseed sourdough": ["Natural starter", "Sunflower seeds", "Pumpkin seeds", "Flax seeds"],
  "Classic banana bread": ["Ripe bananas", "Whole wheat flour", "Cane sugar", "Free-range eggs"],
  "Banana blueberry bread": ["Ripe bananas", "Fresh blueberries", "Whole wheat flour", "Cane sugar"],
  "Brioche loaf": ["Butter", "Fresh eggs", "Milk", "Sugar", "Yeast"],
  "Plain bagel": ["Stone-ground flour", "Organic yeast", "Sea salt", "Malt syrup"],
  "Cinnamon raisin bagel": ["Stone-ground flour", "Dried raisins", "Ground cinnamon", "Organic yeast"],
  "Whole wheat bagel": ["Whole wheat flour", "Organic yeast", "Honey", "Sea salt"],
  "Plain baguette (Pack of 3)": ["French flour", "Active yeast", "Sea salt", "Filtered water"],
  "Pineapple juice": ["Fresh pineapple", "Filtered water", "Natural sweetener"],
  "Pineapple & ginger juice": ["Fresh pineapple", "Ginger root", "Lime juice", "Mint leaves"],
  "Banoffee pie parfait": ["Greek yogurt", "Banana", "Toffee sauce", "Graham cracker"],
  "Chocolate chip cookie parfait": ["Greek yogurt", "Chocolate chips", "Cookie crumble", "Honey drizzle"]
};

function openProductModal(productName, price, description, category, image) {
  const backdrop = document.getElementById('modal-backdrop');
  const modal = backdrop.querySelector('.product-modal');
  
  const ingredients = productIngredients[productName] || ["Natural ingredients", "No preservatives", "Made fresh daily"];
  
  modal.innerHTML = `
    <img src="${image}" alt="${productName}" class="modal-image">
    <div class="modal-product-info">
      <h3 class="modal-product-name">${productName}</h3>
      <p class="modal-product-category">${category}</p>
      <p class="modal-product-price">${price}</p>
    </div>
    <p class="modal-description">${description}</p>
    <div class="modal-ingredients">
      <p class="modal-ingredients-title">Highlight Ingredients</p>
      <ul class="modal-ingredients-list">
        ${ingredients.map(ing => `<li>${ing}</li>`).join('')}
      </ul>
    </div>
    <div class="modal-footer">
      <button class="modal-add-cart" data-name="${productName}" data-price="${price.replace(/[₦,]/g, '')}">Add to Cart</button>
      <button class="modal-close">Close</button>
    </div>
  `;
  
  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  modal.querySelector('.modal-add-cart').addEventListener('click', (e) => {
    const name = e.target.dataset.name;
    const price = parseInt(e.target.dataset.price);
    if (typeof addToCart === 'function') {
      addToCart(name, price);
    }
    closeProductModal();
  });
  
  modal.querySelector('.modal-close').addEventListener('click', closeProductModal);
  
  modal.focus();
}

function closeProductModal() {
  const backdrop = document.getElementById('modal-backdrop');
  backdrop.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  const backdrop = document.createElement('div');
  backdrop.id = 'modal-backdrop';
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = '<div class="product-modal" tabindex="-1" role="dialog" aria-modal="true"></div>';
  document.body.appendChild(backdrop);
  
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeProductModal();
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('active')) {
      closeProductModal();
    }
  });
});
