// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    displayRestaurants(restaurants);
    setupEventListeners();
});

// Update cart count badge
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Display restaurants
function displayRestaurants(restaurantsToShow) {
    const grid = document.getElementById('restaurantGrid');
    const noResults = document.getElementById('noResults');
    
    if (restaurantsToShow.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    grid.style.display = 'grid';
    noResults.style.display = 'none';
    
    grid.innerHTML = restaurantsToShow.map(restaurant => `
        <div class="restaurant-card" onclick="goToRestaurant(${restaurant.id})">
            <div class="restaurant-image" style="background-image: linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.3)), url('${restaurant.image}'), linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            </div>
            <div class="restaurant-info">
                <div class="restaurant-header">
                    <h3 class="restaurant-name">${restaurant.name}</h3>
                    <div class="restaurant-rating">
                        <i class="fas fa-star"></i>
                        <span>${restaurant.rating}</span>
                    </div>
                </div>
                <p class="restaurant-cuisine">${restaurant.cuisine}</p>
                <div class="restaurant-meta">
                    <span><i class="fas fa-clock"></i> ${restaurant.deliveryTime}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Navigate to restaurant page
function goToRestaurant(restaurantId) {
    window.location.href = `restaurant.html?id=${restaurantId}`;
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = restaurants.filter(restaurant => 
            restaurant.name.toLowerCase().includes(searchTerm) ||
            restaurant.cuisine.toLowerCase().includes(searchTerm)
        );
        displayRestaurants(filtered);
    });
    
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter restaurants
            const cuisine = button.getAttribute('data-cuisine');
            if (cuisine === 'all') {
                displayRestaurants(restaurants);
            } else {
                const filtered = restaurants.filter(restaurant => 
                    restaurant.cuisine === cuisine
                );
                displayRestaurants(filtered);
            }
            
            // Clear search
            searchInput.value = '';
        });
    });
    
    // Logo click - go to home
    document.querySelector('.logo').addEventListener('click', () => {
        window.location.href = 'index.html';
    });
}
