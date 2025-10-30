const testimonials = [
  {
    name: "Prosper, Agada",
    quote: "The Banana Bread make sense for Sunday, always soft and perfect. Thanks to Karen.",
    image: "images/testimonia.jpg"
  },
  {
    name: "Chioma Okafor",
    quote: "Best sourdough in Lagos! The crust is perfect and it stays fresh for days. My family loves it.",
    image: "images/testimonia.jpg"
  },
  {
    name: "Tunde Williams",
    quote: "I order every week for my office meetings. The brioche loaf is always a hit with my team!",
    image: "images/testimonia.jpg"
  },
  {
    name: "Amara Nwosu",
    quote: "The parfaits are amazing! Fresh, delicious, and perfect for breakfast. Highly recommend.",
    image: "images/testimonia.jpg"
  },
  {
    name: "David Adeleke",
    quote: "Karen Baker never disappoints. Quality ingredients, great taste, and reliable delivery every time.",
    image: "images/testimonia.jpg"
  }
];

let currentTestimonial = 0;

function updateTestimonial() {
  const testimonial = testimonials[currentTestimonial];
  const container = document.querySelector('.testimonial-content');
  
  if (!container) return;
  
  container.style.opacity = '0';
  
  setTimeout(() => {
    container.innerHTML = `
      <div class="customer-image">
        <img src="${testimonial.image}" alt="${testimonial.name}">
      </div>
      <div class="testimonial-text">
        <div class="rating-stars">
          ${Array(5).fill('<svg width="20" height="20" viewBox="0 0 24 24" fill="#F59E0B"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>').join('')}
        </div>
        <blockquote class="testimonial-quote">${testimonial.quote}</blockquote>
        <p class="testimonial-author">— ${testimonial.name}</p>
        <div class="testimonial-nav">
          <button class="nav-btn-testimonial prev-testimonial">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#281D15" stroke-width="1.5">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button class="nav-btn-testimonial next-testimonial">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#281D15" stroke-width="1.5">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    
    container.style.opacity = '1';
    attachTestimonialHandlers();
  }, 300);
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  updateTestimonial();
}

function prevTestimonial() {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  updateTestimonial();
}

function attachTestimonialHandlers() {
  document.querySelector('.next-testimonial')?.addEventListener('click', nextTestimonial);
  document.querySelector('.prev-testimonial')?.addEventListener('click', prevTestimonial);
}

document.addEventListener('DOMContentLoaded', () => {
  attachTestimonialHandlers();
  setInterval(nextTestimonial, 6000);
});
