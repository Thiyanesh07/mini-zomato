# 🍕 Mini Zomato - Food Delivery Clone

A responsive, frontend-only food delivery application built with **HTML**, **CSS**, and **JavaScript**. No backend or database required - all data is stored locally!

## ✨ Features

- **🏠 Home Page** - Browse restaurants with beautiful cards showing images, ratings, and cuisine types
- **🔍 Search Bar** - Real-time search functionality to filter restaurants by name or cuisine
- **🏷️ Cuisine Filters** - Quick filter buttons for Indian, Italian, American, Japanese, Mexican, and Chinese cuisines
- **🍽️ Restaurant Pages** - Detailed view of each restaurant with full menu
- **🛒 Shopping Cart** - Add/remove items, adjust quantities with localStorage persistence
- **📱 Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **🎨 Clean UI** - Zomato-inspired design with modern aesthetics

### App Link : mini-zomato.vercel.app

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- No server or installation required!

### Installation

1. **Clone or download** this repository to your computer

2. **Open the project folder** in VS Code or your preferred editor

3. **Launch the application:**
   - Simply open `index.html` in your web browser
   - Or use VS Code's Live Server extension for the best experience

### Using Live Server (Recommended)

1. Install the **Live Server** extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The app will open at `http://localhost:5500`

## 📁 Project Structure

```
Zomato clone/
│
├── index.html          # Home page with restaurant listings
├── restaurant.html     # Individual restaurant page with menu
├── cart.html          # Shopping cart page
│
├── styles.css         # All CSS styles (responsive design)
│
├── main.js            # Home page functionality (search, filters)
├── restaurant.js      # Restaurant page logic (menu display, add to cart)
├── cart.js           # Cart page logic (localStorage management)
├── data.js           # Restaurant data (mock database)
│
├── images/           # Restaurant images folder
│   └── README.md     # Instructions for adding images
│
└── README.md         # Project documentation (this file)
```

## 🎯 How to Use

### Browse Restaurants
1. Open `index.html` in your browser
2. View all available restaurants on the home page
3. Use the search bar to find specific restaurants or cuisines
4. Click cuisine filter buttons to filter by category

### Order Food
1. Click on any restaurant card to view its menu
2. Browse the menu items with prices
3. Click "Add" button to add items to your cart
4. Cart icon shows the number of items added

### Manage Cart
1. Click the cart icon in the navigation bar
2. View all items in your cart
3. Increase/decrease quantities using +/- buttons
4. Remove items using the trash icon
5. See real-time price calculations
6. Click "Proceed to Checkout" to place order

### Cart Persistence
- Your cart items are saved in **localStorage**
- Items remain in cart even after closing the browser
- Cart count updates automatically across all pages

## 🎨 Customization

### Adding More Restaurants

Edit `data.js` and add new restaurant objects:

```javascript
{
  id: 7,  // Unique ID
  name: "Your Restaurant Name",
  cuisine: "Cuisine Type",
  rating: 4.5,
  image: "images/yourimage.jpg",
  deliveryTime: "30-40 min",
  description: "Restaurant description",
  menu: [
    { 
      id: 701, 
      name: "Dish Name", 
      price: 250, 
      category: "Main Course" 
    },
    // Add more menu items...
  ]
}
```

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #e23744;      /* Main brand color */
    --secondary-color: #1c1c1c;    /* Dark text */
    --success-color: #48c479;      /* Success messages */
    --rating-color: #ffa700;       /* Rating stars */
}
```

### Adding Images

1. Add restaurant images to the `images/` folder
2. Use these filenames (or update in `data.js`):
   - spicevilla.jpg
   - pizzaparadise.jpg
   - burgerhub.jpg
   - sushistation.jpg
   - tacofiesta.jpg
   - dragonwok.jpg

**Note:** The app works with gradient fallbacks if images aren't available!

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, Grid, Custom Properties, Animations
- **JavaScript (ES6+)** - DOM manipulation, localStorage API
- **Font Awesome** - Icons (via CDN)
- **LocalStorage** - Client-side data persistence

## 📱 Responsive Breakpoints

- **Desktop:** 1200px and above
- **Tablet:** 768px - 1199px
- **Mobile:** Below 768px

## ✅ Features Checklist

- ✅ Restaurant listings with images and ratings
- ✅ Search functionality
- ✅ Cuisine-based filtering
- ✅ Restaurant detail pages
- ✅ Menu display with categories
- ✅ Add to cart functionality
- ✅ Cart with quantity management
- ✅ Remove items from cart
- ✅ LocalStorage persistence
- ✅ Order total calculation
- ✅ Responsive design
- ✅ Toast notifications
- ✅ Clean, modern UI

## 🎓 Learning Points

This project demonstrates:
- **DOM Manipulation** - Dynamic content rendering
- **Event Handling** - Search, filters, buttons
- **LocalStorage API** - Data persistence
- **Responsive Design** - Mobile-first approach
- **CSS Grid & Flexbox** - Modern layout techniques
- **State Management** - Cart functionality
- **URL Parameters** - Restaurant page routing

## 🚧 Future Enhancements

Some ideas to extend this project:
- [ ] User authentication
- [ ] Order history
- [ ] Restaurant reviews and ratings
- [ ] Favorites/wishlist feature
- [ ] Advanced filtering (price range, rating)
- [ ] Sorting options
- [ ] Dark mode toggle
- [ ] Multiple language support
- [ ] Payment integration
- [ ] Order tracking

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and add your own features! Some suggestions:
- Add more restaurants and cuisines
- Improve the UI/UX
- Add animations and transitions
- Implement new features from the enhancement list

## 📞 Support

If you encounter any issues or have questions:
1. Check that all files are in the correct locations
2. Ensure JavaScript is enabled in your browser
3. Try clearing localStorage: Open browser console and run `localStorage.clear()`
4. Check browser console for any errors

## 🎉 Enjoy!

Happy coding! Feel free to customize this project and make it your own. This is a great starting point for learning web development fundamentals.

---

**Made with ❤️ for learning purposes**
