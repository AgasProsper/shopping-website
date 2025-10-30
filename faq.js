const faqData = [
  {
    question: "How do I pay?",
    answer: "We accept bank transfers and cash on delivery. Payment details will be shared after you confirm your order via WhatsApp or Instagram DM."
  },
  {
    question: "Can you deliver?",
    answer: "Yes! We offer delivery within Lagos. Delivery fees vary based on your location. Contact us to confirm delivery availability to your area."
  },
  {
    question: "How long in advance should I order?",
    answer: "We recommend ordering at least 24 hours in advance for regular items. For special orders or large quantities, please order 48-72 hours ahead."
  },
  {
    question: "Do you share recipes?",
    answer: "Our recipes are family secrets passed down through generations. However, we occasionally share baking tips and tricks on our Instagram page!"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach((item, index) => {
    const button = item.querySelector('.faq-button');
    const answerDiv = document.createElement('div');
    answerDiv.className = 'faq-answer-wrapper';
    answerDiv.innerHTML = `<div class="faq-answer">${faqData[index].answer}</div>`;
    item.appendChild(answerDiv);
    
    button.setAttribute('aria-expanded', 'false');
    
    const toggleFAQ = () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      const svg = button.querySelector('svg');
      const answer = answerDiv.querySelector('.faq-answer');
      
      faqItems.forEach(otherItem => {
        const otherButton = otherItem.querySelector('.faq-button');
        const otherWrapper = otherItem.querySelector('.faq-answer-wrapper');
        const otherSvg = otherButton.querySelector('svg');
        
        otherButton.setAttribute('aria-expanded', 'false');
        otherWrapper.style.maxHeight = '0';
        otherWrapper.classList.remove('open');
        otherSvg.style.transform = 'rotate(0deg)';
      });
      
      if (!isOpen) {
        button.setAttribute('aria-expanded', 'true');
        answerDiv.style.maxHeight = (answer.scrollHeight + 40) + 'px';
        answerDiv.classList.add('open');
        svg.style.transform = 'rotate(180deg)';
      }
    };
    
    button.addEventListener('click', toggleFAQ);
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFAQ();
      }
    });
  });
});
