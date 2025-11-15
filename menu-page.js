const menuData = {
  sourdough: [
    {title: "Purple sweet potato sourdough", price: "₦12,000", description: "Naturally colored and rich in antioxidants with a mild, earthy flavor.", image:"images/purple-sweetpotato-sourdough.jpg"},
    {title: "Plain sourdough", price: "₦7,000", description: "Classic crusty bread with a chewy texture and mildly tangy taste.",image:"images/plain-sourdough.jpg"},
    {title: "Cinnamon raisin sourdough", price: "₦10,000", description: "Sweet and spiced sourdough, packed with juicy raisins.",image:"images/cinnamon-raisen-sourdough.jpg"},
    {title: "Multiseed sourdough", price: "₦10,600", description: "A hearty loaf loaded with nutritious seeds for extra crunch.",image:"images/multiseed-sourdough.jpg"},
    {title: "Turmeric & black pepper sourdough", price: "₦10,000", description: "Golden-hued bread with a peppery kick and anti-inflammatory benefits.",image:"images/turmeric-blackpepper-sourdough1.jpg"},
    {title: "Whole wheat sourdough", price: "₦10,000", description: "A healthier twist on classic sourdough with a nutty taste.",image:"images/whole-wheat-sourdough.jpg"}
  ],
  loafbread: [
    {title: "Brioche loaf", price: "₦8,000", description: "Rich, buttery, and soft – perfect for French toast or sandwiches.",image:"images/brioche-loaf.jpg"},
    {title: "Plain white loaf", price: "₦3,800", description: "Soft, fluffy, and ideal for everyday toast and sandwiches.",image:"images/plain-white-loaf.jpg"},
    {title: "Lean loaf", price: "₦2,500", description: "Simple, clean loaf for healthy, light meals.",image:"images/lean-loaf.jpg"},
    {title: "Whole wheat multiseed loaf", price: "₦5,000", description: "Nutritious and hearty with the goodness of whole grains and seeds.",image:"images/whole-wheat-multiseed-loaf.jpg"},
    {title: "Challah loaf (braided)", price: "₦6,500", description: "Soft, slightly sweet, beautifully braided traditional bread.",image:"images/challah-loaf-braided.jpg"}
  ],
  quickbreads: [
    {title: "Classic banana bread", price: "₦25,000", description: "Moist, sweet bread made with ripe bananas and love.",image:"images/bannabread.png"},
    {title: "Banana blueberry bread", price: "₦28,000", description: "Banana bread with bursts of fresh blueberries.",image:"images/banana-blueberry-bread.jpg"},
    {title: "Classic zucchini bread", price: "₦25,000", description: "Soft, moist bread made with fresh zucchini for a healthy twist.",image:"images/classic-zucchini-bread.jpg"},
    {title: "Gluten-free banana bread", price: "₦30,000", description: "Deliciously moist bread made without gluten – for everyone to enjoy.",image:"images/gluten-free-banana-bread.jpg"}
  ],
  bagels: [
    {title: "Plain bagel", price: "₦8,800", description: "Chewy, classic bagel perfect for any spread.", image:"images/plain-bagel.jpg"},
    {title: "Cinnamon raisin bagel", price: "₦12,000", description: "Warm cinnamon flavor and juicy raisins in every bite.", image:"images/cinnamon-raisin-bagel.jpg"},
    {title: "Multiseed bagel", price: "₦10,000", description: "Crunchy, nutritious, and perfect for hearty fillings.", image:"images/multiseed-bagel.jpg"},
    {title: "Whole wheat bagel", price: "₦10,000", description: "A wholesome take on the classic bagel.",image:"images/whole-wheat-bagel.jpg"},
    {title: "Sesame bagel", price: "₦9,000", description: "Topped with toasted sesame seeds for extra flavor.",image:"images/sesame-bagel.jpg"},
    {title: "Viennois", price: "₦8,500", description: "Soft and slightly sweet, a cross between a bun and a roll.",image:"images/viennois.jpg"}
  ],
  baguette: [
    {title: "Plain baguette (Pack of 3)", price: "₦10,000", description: "Traditional French bread with a crisp crust and soft inside.",image:"images/plain-baguette.jpg"},
    {title: "Whole wheat baguette", price: "₦10,000", description: "A rustic baguette made with wholesome whole wheat flour.",image:"images/whole-wheat-baguette.jpg"},
    {title: "Multiseed baguette", price: "₦12,000", description: "Crispy crust with a nutty, seeded flavor throughout.",image:"images/multiseed-baguette.jpg"}
   ],
  // sandwichrolls: [
  //   {title: "Viennois sandwich roll (Pack of 4)", price: "₦8,000", description: "Soft and slightly sweet, perfect for burgers or sandwiches."},
  //   {title: "Submarine roll", price: "₦8,500", description: "Long and sturdy roll for all your favorite sandwich fillings."}
  // ],
  // burgerbuns: [
  //   {title: "Mini burgers (Pack of 12)", price: "₦14,000", description: "Bite-sized buns perfect for sliders and party snacks."},
  //   {title: "Mini burger sliders (Pack of 9)", price: "₦9,000", description: "Mini buns for stylish and tasty mini burgers."},
  //   {title: "Small burgers (Pack of 8)", price: "₦9,500", description: "Ideal for medium-sized burgers or sandwiches."},
  //   {title: "Regular burgers (Pack of 9)", price: "₦9,500", description: "Classic burger buns – soft, fluffy, and just right."},
  //   {title: "English muffin (Pack of 9)", price: "₦9,500", description: "Crusty outside, soft inside – great for breakfast sandwiches."}
  // ],
  // flatbreads: [
  //   {title: "Turmeric & black pepper flatbread (Pack of 5)", price: "₦10,000", description: "Spiced, golden flatbread full of flavor and warmth."},
  //   {title: "Purple sweet potato flatbread (Pack of 5)", price: "₦10,000", description: "Vibrantly colored and slightly sweet, soft flatbread."},
  //   {title: "Orange sweet potato flatbread (Pack of 5)", price: "₦10,000", description: "Sweet and savory flatbread made with orange sweet potato."},
  //   {title: "Kale flatbread (Pack of 5)", price: "₦10,000", description: "Packed with greens, this flatbread is soft and nutritious."},
  //   {title: "Tortilla (Pack of 5)", price: "₦7,500", description: "Soft, flexible flatbread for wraps, tacos, and more."},
  //   {title: "Naan bread (Pack of 5)", price: "₦7,500", description: "Soft and pillowy Indian-style bread, perfect with dips."}
  // ],
  // juices: [
  //   {title: "Pineapple juice", price: "₦2,600", description: "Fresh and tangy juice packed with tropical goodness."},
  //   {title: "Orange juice", price: "₦4,000", description: "Refreshing, vitamin-rich juice made from ripe oranges."},
  //   {title: "Pineapple & ginger juice", price: "₦5,000", description: "Zesty blend of sweet pineapple and spicy ginger."},
  //   {title: "Watermelon juice", price: "₦5,000", description: "Cool, hydrating juice with a natural sweetness."},
  //   {title: "Watermelon & mint juice", price: "₦4,500", description: "A refreshing combo of juicy watermelon and cooling mint."},
  //   {title: "Sugarcane & mint", price: "₦4,500", description: "Natural sweet juice with a minty twist."}
  // // ],
  // immunityshots: [
  //   {title: "Beetroot immunity shot", price: "₦7,500", description: "A vibrant health shot loaded with antioxidants."},
  //   {title: "Celery, cucumber, pineapple, parsley detox", price: "₦7,500", description: "A cleansing green shot to refresh and detoxify."}
  // ],
  // parfaits: [
  //   {title: "Banoffee pie parfait", price: "₦8,000", description: "Layers of banana, toffee, and creamy yogurt – indulgent and fun."},
  //   {title: "Lemon blueberry swirl parfait", price: "₦8,000", description: "Tangy lemon and sweet berries swirled into creamy perfection."},
  //   {title: "Pina colada parfait", price: "₦8,000", description: "Tropical layers of pineapple, coconut, and yogurt."},
  //   {title: "Chocolate chip cookie parfait", price: "₦8,000", description: "Crumbly cookies meet creamy yogurt in every spoonful."},
  //   {title: "Strawberry cheesecake parfait", price: "₦8,000", description: "Rich cheesecake flavors with strawberry sweetness."}
  // ]
};

const categoryNames = {
  sourdough: "Sourdough",
  loafbread: "Loaf Bread",
  quickbreads: "Quick Breads & Muffins",
  bagels: "Bagels",
  baguette: "Baguette",
  sandwichrolls: "Sandwich Rolls",
  burgerbuns: "Burger Buns",
  // flatbreads: "Flat Breads",
  // juices: "Juices",
  // immunityshots: "Immunity Shots",
  // parfaits: "Yogurt & Parfaits"
};

Object.keys(menuData).forEach(category => {
  const section = document.getElementById(category);
  const grid = section.querySelector('.products-grid');
  
  grid.innerHTML = menuData[category].map(product => `
    <div class="product-card">
      <div class="product-image">
  <img src="${product.image }" alt="${product.title}" loading="lazy" class="product-image-img">
      </div>
      <div class="product-content">
        <div class="product-title-row">
          <h3 class="product-title">${product.title}</h3>
          <span class="product-price">${product.price}</span>
        </div>
        <p class="product-description">${product.description}</p>
        <div class="product-buttons">
          <button class="btn-add-cart" data-name="${product.title}" data-price="${product.price.replace(/[₦,]/g, '')}">Add to Cart</button>
          <button class="btn-view-details" data-name="${product.title}" data-price="${product.price}" data-description="${product.description}" data-category="${categoryNames[category]}" data-image="${product.image}">View details</button>
        </div>
      </div>
    </div>
  `).join('');
  
  grid.querySelectorAll('.btn-view-details').forEach(btn => {
    btn.addEventListener('click', () => {
      if (typeof openProductModal === 'function') {
        openProductModal(
          btn.dataset.name,
          btn.dataset.price,
          btn.dataset.description,
          btn.dataset.category,
          btn.dataset.image
        );
      }
    });
  });
  
  grid.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      if (typeof addToCart === 'function') {
        addToCart(btn.dataset.name, parseInt(btn.dataset.price));
      }
    });
  });
});

document.querySelectorAll('.category-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const sections = document.querySelectorAll('.category-section');
const tabs = document.querySelectorAll('.category-btn');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  tabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.target === current) {
      tab.classList.add('active');
    }
  });
});
