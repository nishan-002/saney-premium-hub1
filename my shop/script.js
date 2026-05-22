// Sample products data
const products = [
    { id: 1, name: 'Premium Pack', category: 'premium', price: '$9.99', options: ['Option A', 'Option B'] },
    { id: 2, name: 'Elite Bundle', category: 'elite', price: '$19.99', options: ['Option X', 'Option Y'] },
    { id: 3, name: 'Special Offer', category: 'special', price: '$14.99', options: ['Option 1', 'Option 2'] },
    { id: 4, name: 'Premium Plus', category: 'premium', price: '$24.99', options: ['Option Alpha', 'Option Beta'] },
];

// Initialize products on page load
window.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    startCarousel();
    generateLiveActivity();
});

// Display products in grid
function displayProducts(productList) {
    const container = document.getElementById('productsContainer');
    container.innerHTML = '';
    
    productList.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="https://via.placeholder.com/120?text=${product.name}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price}</p>
            <button class="buy-button" onclick="openProductModal('${product.name}', ${JSON.stringify(product.options).replace(/"/g, '&quot;')})">Buy Now</button>
        `;
        container.appendChild(card);
    });
}

// Filter products by category
function filterCategory(category) {
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// Open product modal
function openProductModal(productName, options) {
    const modal = document.getElementById('productModal');
    const modalName = document.getElementById('modalProductName');
    const modalOptions = document.getElementById('modalProductOptions');
    
    modalName.textContent = productName;
    modalOptions.innerHTML = '';
    
    options.forEach(option => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'product-option';
        optionDiv.innerHTML = `
            <span>${option}</span>
            <button class="buy-button" onclick="purchaseProduct('${productName}', '${option}')">Buy</button>
        `;
        modalOptions.appendChild(optionDiv);
    });
    
    modal.style.display = 'block';
}

// Close product modal
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Close payment modal
function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

// Purchase product
function purchaseProduct(productName, option) {
    alert(`Thank you for purchasing ${productName} - ${option}!\n\nPayment details will be shown next.`);
    closeProductModal();
    addLiveActivity(`${productName} purchased with ${option}`);
}

// Banner carousel
function startCarousel() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.offer-slide');
    
    setInterval(() => {
        slides.forEach(slide => slide.classList.remove('active'));
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}

// Live activity tracker
function generateLiveActivity() {
    const activities = [
        'User purchased Premium Pack',
        'New order received',
        'Payment processed successfully',
        'User subscribed to newsletter',
        'Elite Bundle sold out soon',
    ];
    
    const list = document.getElementById('liveActivityList');
    list.innerHTML = '';
    
    activities.forEach(activity => {
        const li = document.createElement('li');
        li.textContent = activity;
        list.appendChild(li);
    });
}

// Add new activity to live feed
function addLiveActivity(activity) {
    const list = document.getElementById('liveActivityList');
    const li = document.createElement('li');
    li.textContent = activity + ' - ' + new Date().toLocaleTimeString();
    list.insertBefore(li, list.firstChild);
    
    // Keep only last 10 activities
    while (list.children.length > 10) {
        list.removeChild(list.lastChild);
    }
}

// Newsletter subscription
function subscribeNewsletter() {
    const email = document.getElementById('emailInput').value;
    const message = document.getElementById('subscribeMessage');
    
    if (email && email.includes('@')) {
        message.textContent = '✅ Successfully subscribed!';
        message.style.color = '#00ff00';
        document.getElementById('emailInput').value = '';
        addLiveActivity(`User ${email} subscribed`);
        
        setTimeout(() => {
            message.textContent = '';
        }, 3000);
    } else {
        message.textContent = '❌ Please enter a valid email';
        message.style.color = '#ff0000';
    }
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchBox = document.getElementById('searchBox');
    if (searchBox) {
        searchBox.addEventListener('keyup', function() {
            const query = this.value.toLowerCase();
            const filtered = products.filter(p => p.name.toLowerCase().includes(query));
            displayProducts(filtered.length > 0 ? filtered : products);
        });
    }
});

// Close modals when clicking outside
window.onclick = function(event) {
    const productModal = document.getElementById('productModal');
    const paymentModal = document.getElementById('paymentModal');
    
    if (event.target == productModal) {
        productModal.style.display = 'none';
    }
    if (event.target == paymentModal) {
        paymentModal.style.display = 'none';
    }
}