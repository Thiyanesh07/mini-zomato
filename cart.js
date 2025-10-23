// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    displayCart();
    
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

// Display cart items
function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsDiv = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');
    
    if (cart.length === 0) {
        cartItemsDiv.style.display = 'none';
        cartSummary.style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }
    
    cartItemsDiv.style.display = 'flex';
    cartSummary.style.display = 'block';
    emptyCart.style.display = 'none';
    
    // Display cart items
    cartItemsDiv.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h3>${item.itemName}</h3>
                <p class="cart-item-restaurant">${item.restaurantName}</p>
                <p class="cart-item-price">₹${item.price} each</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${index})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity(${index})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="remove-btn" onclick="removeItem(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    // Calculate and display summary
    updateSummary(cart);
}

// Update cart summary
function updateSummary(cart) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 40;
    const taxRate = 0.05; // 5% tax
    const taxes = Math.round(subtotal * taxRate);
    const total = subtotal + deliveryFee + taxes;
    
    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('deliveryFee').textContent = `₹${deliveryFee}`;
    document.getElementById('taxes').textContent = `₹${taxes}`;
    document.getElementById('total').textContent = `₹${total}`;
}

// Increase item quantity
function increaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

// Decrease item quantity
function decreaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
        localStorage.setItem('cart', JSON.stringify(cart));
    } else {
        // Remove item if quantity becomes 0
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        showToast('Item removed from cart!');
    }
    
    displayCart();
    updateCartCount();
}

// Remove item from cart
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
    showToast('Item removed from cart!');
}

// Checkout function
function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Calculate total
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 40;
    const taxes = Math.round(subtotal * 0.05);
    const total = subtotal + deliveryFee + taxes;
    
    // Show order confirmation
    alert(`Order placed successfully!\n\nTotal Amount: ₹${total}\n\nThank you for your order! 🎉`);
    
    // Clear cart
    localStorage.removeItem('cart');
    displayCart();
    updateCartCount();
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
