// Restaurant data for Mini Zomato
const restaurants = [
  {
    id: 1,
    name: "Spice Villa",
    cuisine: "Indian",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&h=400&fit=crop",
    deliveryTime: "30-40 min",
    description: "Authentic Indian cuisine with a modern twist",
    menu: [
      { id: 101, name: "Paneer Butter Masala", price: 180, category: "Main Course" },
      { id: 102, name: "Garlic Naan", price: 40, category: "Breads" },
      { id: 103, name: "Chicken Biryani", price: 220, category: "Main Course" },
      { id: 104, name: "Dal Makhani", price: 150, category: "Main Course" },
      { id: 105, name: "Masala Chai", price: 30, category: "Beverages" }
    ]
  },
  {
    id: 2,
    name: "Pizza Paradise",
    cuisine: "Italian",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop",
    deliveryTime: "25-35 min",
    description: "Wood-fired pizzas and Italian delicacies",
    menu: [
      { id: 201, name: "Margherita Pizza", price: 250, category: "Pizza" },
      { id: 202, name: "Pepperoni Pizza", price: 320, category: "Pizza" },
      { id: 203, name: "Pasta Carbonara", price: 280, category: "Pasta" },
      { id: 204, name: "Garlic Bread", price: 120, category: "Starters" },
      { id: 205, name: "Tiramisu", price: 150, category: "Desserts" }
    ]
  },
  {
    id: 3,
    name: "Burger Hub",
    cuisine: "American",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    deliveryTime: "20-30 min",
    description: "Juicy burgers and crispy fries",
    menu: [
      { id: 301, name: "Classic Burger", price: 180, category: "Burgers" },
      { id: 302, name: "Cheese Burger", price: 220, category: "Burgers" },
      { id: 303, name: "French Fries", price: 100, category: "Sides" },
      { id: 304, name: "Chicken Wings", price: 250, category: "Starters" },
      { id: 305, name: "Chocolate Shake", price: 120, category: "Beverages" }
    ]
  },
  {
    id: 4,
    name: "Sushi Station",
    cuisine: "Japanese",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&h=400&fit=crop",
    deliveryTime: "35-45 min",
    description: "Fresh sushi and traditional Japanese dishes",
    menu: [
      { id: 401, name: "California Roll", price: 280, category: "Sushi" },
      { id: 402, name: "Salmon Sashimi", price: 350, category: "Sushi" },
      { id: 403, name: "Ramen Bowl", price: 300, category: "Main Course" },
      { id: 404, name: "Tempura Prawns", price: 320, category: "Starters" },
      { id: 405, name: "Green Tea", price: 50, category: "Beverages" }
    ]
  },
  {
    id: 5,
    name: "Taco Fiesta",
    cuisine: "Mexican",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=400&fit=crop",
    deliveryTime: "25-35 min",
    description: "Spicy and flavorful Mexican street food",
    menu: [
      { id: 501, name: "Chicken Tacos", price: 200, category: "Tacos" },
      { id: 502, name: "Beef Burrito", price: 250, category: "Burritos" },
      { id: 503, name: "Nachos Supreme", price: 180, category: "Starters" },
      { id: 504, name: "Quesadilla", price: 220, category: "Main Course" },
      { id: 505, name: "Margarita", price: 150, category: "Beverages" }
    ]
  },
  {
    id: 6,
    name: "Dragon Wok",
    cuisine: "Chinese",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=500&h=400&fit=crop",
    deliveryTime: "30-40 min",
    description: "Authentic Chinese cuisine with bold flavors",
    menu: [
      { id: 601, name: "Hakka Noodles", price: 180, category: "Noodles" },
      { id: 602, name: "Manchurian", price: 200, category: "Main Course" },
      { id: 603, name: "Spring Rolls", price: 150, category: "Starters" },
      { id: 604, name: "Fried Rice", price: 170, category: "Rice" },
      { id: 605, name: "Hot & Sour Soup", price: 120, category: "Soups" }
    ]
  }
];
