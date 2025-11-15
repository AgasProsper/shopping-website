// Random menu slider for Today's Menu section
const allMenuProducts = {
  "All Breads": [
    { name: "Purple sweet potato sourdough", price: "₦12,000", description: "Naturally colored and rich in antioxidants with a mild, earthy flavor.", image: "images/purple-sweetpotato-sourdough.jpg", category: "Sourdough" },
    { name: "Plain sourdough", price: "₦7,000", description: "Classic crusty bread with a chewy texture and mildly tangy taste.", image: "images/plain-sourdough.jpg", category: "Sourdough" },
    { name: "Cinnamon raisin sourdough", price: "₦10,000", description: "Sweet and spiced sourdough, packed with juicy raisins.", image: "images/cinnamon-raisen-sourdough.jpg", category: "Sourdough" },
    { name: "Classic banana bread", price: "₦25,000", description: "Moist, sweet bread made with ripe bananas and love.", image: "images/bannabread.png", category: "Quick Breads" },
    { name: "Banana blueberry bread", price: "₦28,000", description: "Banana bread with bursts of fresh blueberries.", image: "images/banana-blueberry-bread.jpg", category: "Quick Breads" },
    { name: "Brioche loaf", price: "₦8,000", description: "Rich, buttery, and soft – perfect for French toast or sandwiches.", image: "images/brioche-loaf.jpg", category: "Buns" },
    { name: "Plain bagel", price: "₦8,800", description: "Chewy, classic bagel perfect for any spread.", image: "images/plain-bagel.jpg", category: "Buns" },
    { name: "Whole wheat bagel", price: "₦10,000", description: "A wholesome take on the classic bagel.", image: "images/whole-wheat-bagel.jpg", category: "Buns" },
    { name: "Plain baguette (Pack of 3)", price: "₦10,000", description: "Traditional French bread with a crisp crust and soft inside.", image: "images/plain-baguette.jpg", category: "Sourdough" }
  ],
  // "Muffins": [
  //   { name: "Blueberry muffin", price: "₦3,500", description: "Fluffy muffins packed with fresh blueberries.", image: "images/bannabread.png", category: "Muffins" },
  //   { name: "Chocolate chip muffin", price: "₦3,500", description: "Rich chocolate chips in every bite.", image: "images/bannabread.png", category: "Muffins" }
  // ],
  "Quick Breads": [
    { name: "Classic banana bread", price: "₦25,000", description: "Moist, sweet bread made with ripe bananas and love.", image: "images/bannabread.png", category: "Quick Breads" },
    { name: "Banana blueberry bread", price: "₦28,000", description: "Banana bread with bursts of fresh blueberries.", image: "images/banana-blueberry-bread.jpg", category: "Quick Breads" },
    { name: "Classic zucchini bread", price: "₦25,000", description: "Soft, moist bread made with fresh zucchini.", image: "images/classic-zucchini-bread.jpg", category: "Quick Breads" }
  ],
  "Buns": [
    { name: "Brioche loaf", price: "₦8,000", description: "Rich, buttery, and soft – perfect for French toast or sandwiches.", image: "images/brioche-loaf.jpg", category: "Buns" },
    { name: "Plain bagel", price: "₦8,800", description: "Chewy, classic bagel perfect for any spread.", image: "images/plain-bagel.jpg", category: "Buns" },
    { name: "Whole wheat bagel", price: "₦10,000", description: "A wholesome take on the classic bagel.", image: "images/whole-wheat-bagel.jpg", category: "Buns" }
  ],
  // "Parfait": [
  //   { name: "Banoffee pie parfait", price: "₦8,000", description: "Layers of banana, toffee, and creamy yogurt.", image: "images/sourdough.jpg", category: "Parfait" },
  //   { name: "Strawberry cheesecake parfait", price: "₦8,000", description: "Rich cheesecake flavors with strawberry sweetness.", image: "images/sourdough.jpg", category: "Parfait" }
  // ],
  "Sourdough": [
    { name: "Purple sweet potato sourdough", price: "₦12,000", description: "Naturally colored and rich in antioxidants with a mild, earthy flavor.", image: "images/purple-sweetpotato-sourdough.jpg", category: "Sourdough" },
    { name: "Plain sourdough", price: "₦7,000", description: "Classic crusty bread with a chewy texture and mildly tangy taste.", image: "images/plain-sourdough.jpg", category: "Sourdough" },
    { name: "Cinnamon raisin sourdough", price: "₦10,000", description: "Sweet and spiced sourdough, packed with juicy raisins.", image: "images/images/cinnamon-raisen-sourdough.jpg", category: "Sourdough" },
    { name: "Multiseed sourdough", price: "₦10,600", description: "A hearty loaf loaded with nutritious seeds for extra crunch.", image: "images/multiseed-sourdough.jpg", category: "Sourdough" }
  ]
};

let currentCategory = "All Breads";

function getRandomProducts(count) {
  const products = allMenuProducts[currentCategory];
  const shuffled = [...products].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

let autoSlideInterval;

function updateMenuDisplay() {
  const container = document.querySelector('.products-container');
  if (!container) return;
  
  const currentCards = container.querySelectorAll('.product-card');
  
  currentCards.forEach((card, i) => {
    setTimeout(() => card.classList.add('slide-out'), i * 150);
  });
  
  setTimeout(() => {
    const products = getRandomProducts(2);
    container.innerHTML = products.map(product => `
      <div class="product-card slide-in">
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
          <div class="product-header">
            <h3 class="product-title">${product.name}</h3>
            <span class="product-price">${product.price}</span>
          </div>
          <p class="product-description">${product.description}</p>
          <button class="product-order-btn">Order</button>
        </div>
      </div>
    `).join('');
    
    const newCards = container.querySelectorAll('.product-card');
    newCards.forEach((card, i) => {
      setTimeout(() => card.classList.remove('slide-in'), 50 + (i * 150));
    });
    
    attachOrderHandlers();
  }, 600);
}

function startAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(updateMenuDisplay, 5000);
}

function attachOrderHandlers() {
  document.querySelectorAll('.menu .product-order-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const name = card.querySelector('.product-title').textContent;
      const priceText = card.querySelector('.product-price').textContent.replace(/[₦,]/g, '');
      if (typeof addToCart === 'function') {
        addToCart(name, parseInt(priceText));
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateMenuDisplay();
  startAutoSlide();
  
  const navButtons = document.querySelectorAll('.menu .nav-btn');
  navButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      updateMenuDisplay();
      startAutoSlide();
    });
  });
  
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('more-btn')) {
        window.location.href = 'menu-page.html';
        return;
      }
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.textContent;
      updateMenuDisplay();
      startAutoSlide();
    });
  });
});
