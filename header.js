document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    
    hamburger.addEventListener('click', function() {
        nav.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
            nav.classList.remove('active');
        }
    });

    // Open cart panel when the Cart link is clicked
    const cartLink = document.getElementById('cart-link');
    if (cartLink) {
        cartLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof showPanel === 'function') {
                showPanel();
            } else {
                // If showPanel isn't available yet, try to dispatch a custom event
                document.dispatchEvent(new CustomEvent('openCart'));
            }
        });
    }
});