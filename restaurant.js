// Get restaurant ID from URL
const urlParams = new URLSearchParams(window.location.search);
const restaurantId = parseInt(urlParams.get('id'));

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    loadRestaurant();
    
    // Logo click - go to home
    document.querySelector('.logo').addEventListener('click', () => {
        window.location.href = 'index.html';
    });
});

// Update cart count badge
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Load restaurant details
function loadRestaurant() {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    
    if (!restaurant) {
        window.location.href = 'index.html';
        return;
    }
    
    // Display restaurant header
    const header = document.getElementById('restaurantHeader');
    header.innerHTML = `
        <div class="container">
            <div class="restaurant-details">
                <div>
                    <h1>${restaurant.name}</h1>
                    <p>${restaurant.description}</p>
                    <div class="meta">
                        <div class="meta-item">
                            <i class="fas fa-star"></i>
                            ${restaurant.rating}
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-clock"></i>
                            ${restaurant.deliveryTime}
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-utensils"></i>
                            ${restaurant.cuisine}
                        </div>
                    </div>
                </div>
                <div class="rating-badge">
                    <i class="fas fa-star"></i>
                    ${restaurant.rating}
                </div>
            </div>
        </div>
    `;
    
    // Display menu
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = restaurant.menu.map(item => `
        <div class="menu-item">
            <div class="menu-item-info">
                <h3>${item.name}</h3>
                <p class="menu-item-category">${item.category}</p>
                <p class="menu-item-price">₹${item.price}</p>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${restaurant.id}, ${item.id})">
                <i class="fas fa-plus"></i>
                Add
            </button>
        </div>
    `).join('');
}

// Add item to cart
function addToCart(restaurantId, itemId) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    const menuItem = restaurant.menu.find(m => m.id === itemId);
    
    // Get current cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.itemId === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            itemId: menuItem.id,
            restaurantId: restaurant.id,
            restaurantName: restaurant.name,
            itemName: menuItem.name,
            price: menuItem.price,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show toast notification
    showToast('Item added to cart!');
}

// Show toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}
