import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, X, Star, Filter, Search } from 'lucide-react';
import Navbar from '../components/Navbar'
import Footer from './Footer';

// Pizza Card Component
const PizzaCard = ({ pizza, onAddToCart }) => (
    
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
    <div className="relative overflow-hidden">
      <img 
        src={pizza.image} 
        alt={pizza.title}
        className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
        L.E.{pizza.price}
      </div>
      <div className="absolute top-4 left-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded-lg text-xs">
        {pizza.category}
      </div>
    </div>
    <div className="p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-bold text-gray-900">{pizza.title}</h3>
        <div className="flex items-center">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="ml-1 text-sm text-gray-600">{pizza.rating}</span>
        </div>
      </div>
      <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">{pizza.description}</p>
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-wrap gap-1">
          {pizza.ingredients.slice(0, 3).map((ingredient, index) => (
            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
              {ingredient}
            </span>
          ))}
          {pizza.ingredients.length > 3 && (
            <span className="text-gray-500 text-xs">+{pizza.ingredients.length - 3} more</span>
          )}
        </div>
      </div>
      <button
        onClick={() => onAddToCart(pizza)}
        className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-200 flex items-center justify-center space-x-2 transform hover:scale-105"
      >
        <ShoppingCart className="w-5 h-5" />
        <span>Add to Cart</span>
      </button>
    </div>
  </div>
);


// Cart Item Component
const CartItem = ({ item, onUpdateQuantity, onRemove }) => (
  <div className="flex items-center space-x-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <img 
      src={item.image} 
      alt={item.title}
      className="w-16 h-16 object-cover rounded-lg"
    />
    <div className="flex-1">
      <h4 className="font-semibold text-gray-900">{item.title}</h4>
      <p className="text-sm text-gray-500">${item.price} each</p>
    </div>
    <div className="flex items-center space-x-2">
      <button
        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
        disabled={item.quantity <= 1}
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-8 text-center font-semibold">{item.quantity}</span>
      <button
        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
        className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
    <div className="text-right">
      <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-500 hover:text-red-700 transition-colors mt-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  </div>
);

// Cart Component
const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemove }) => {
  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-gray-50 shadow-xl">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 bg-white shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Your Cart ({totalItems})</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Your cart is empty</p>
                <p className="text-gray-400 text-sm">Add some delicious pizzas to get started!</p>
              </div>
            ) : (
              cartItems.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemove={onRemove}
                />
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="p-6 bg-white border-t border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900">Total:</span>
                <span className="text-2xl font-bold text-red-600">${totalPrice.toFixed(2)}</span>
              </div>
              <button className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 transform hover:scale-105">
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main Menu Component
const Menu = () => {
  const [pizzas, setPizzas] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  // Mock pizza data (simulating API call)
  useEffect(() => {
    const mockPizzas = [
      {
        id: 1,
        title: "Margherita Classic",
        description: "Fresh mozzarella, San Marzano tomatoes, fresh basil, extra virgin olive oil on our signature thin crust",
        price: 150,
        rating: 4.8,
        category: "Classic",
        image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400",
        ingredients: ["Mozzarella", "Tomatoes", "Basil", "Olive Oil"]
      },
      {
        id: 2,
        title: "Pepperoni Supreme",
        description: "Premium pepperoni, mozzarella cheese, rich tomato sauce with our special blend of Italian herbs",
        price: 200,
        rating: 4.9,
        category: "Meat",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400",
        ingredients: ["Pepperoni", "Mozzarella", "Tomato Sauce", "Italian Herbs"]
      },
      {
        id: 3,
        title: "BBQ Chicken Delight",
        description: "https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?w=400",
        price: 160,
        rating: 4.7,
        category: "Meat",
        image: " https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?w=400 ",
        ingredients: ["Chicken", "BBQ Sauce", "Red Onions", "Bell Peppers", "Cheddar"]
      },
      {
        id: 4,
        title: "Veggie Garden",
        description: "Fresh mushrooms, bell peppers, red onions, black olives, tomatoes, and mozzarella cheese",
        price: 180,
        rating: 4.6,
        category: "Vegetarian",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400",
        ingredients: ["Mushrooms", "Bell Peppers", "Red Onions", "Black Olives", "Tomatoes"]
      },
      {
        id: 5,
        title: "Hawaiian Paradise",
        description: "Ham, pineapple chunks, mozzarella cheese with a hint of sweet and savory flavor",
        price: 170,
        rating: 4.4,
        category: "Specialty",
        image: "https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?w=400",
        ingredients: ["Ham", "Pineapple", "Mozzarella", "Sweet Sauce"]
      },
      {
        id: 6,
        title: "Meat Lovers Paradise",
        description: "Pepperoni, Italian sausage, ham, bacon, and ground beef with extra mozzarella cheese",
        price: 200,
        rating: 4.9,
        category: "Meat",
        image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400",
        ingredients: ["Pepperoni", "Italian Sausage", "Ham", "Bacon", "Ground Beef"]
      },
      {
        id: 7,
        title: "White Sauce Special",
        description: "Creamy white sauce base with grilled chicken, spinach, sun-dried tomatoes, and feta cheese",
        price: 180,
        rating: 4.7,
        category: "Specialty",
        image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400",
        ingredients: ["White Sauce", "Grilled Chicken", "Spinach", "Sun-dried Tomatoes", "Feta"]
      },
      {
        id: 8,
        title: "Spicy Buffalo",
        description: "Buffalo chicken, red onions, celery, ranch drizzle, and mozzarella cheese on spicy sauce base",
        price: 200,
        rating: 4.8,
        category: "Spicy",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400",
        ingredients: ["Buffalo Chicken", "Red Onions", "Celery", "Ranch", "Mozzarella"]
      }
    ];

    setTimeout(() => {
      setPizzas(mockPizzas);
      setLoading(false);
    }, 1000);
  }, []);

  const categories = ['All', 'Classic', 'Meat', 'Vegetarian', 'Specialty', 'Spicy'];

  const filteredPizzas = pizzas.filter(pizza => {
    const matchesSearch = pizza.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pizza.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || pizza.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (pizza) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === pizza.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...pizza, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-orange-50">
     <Navbar/>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search pizzas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-red-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center space-x-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
            {totalCartItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-red-500 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                <div className="w-full h-64 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pizza Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPizzas.map(pizza => (
              <PizzaCard
                key={pizza.id}
                pizza={pizza}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && filteredPizzas.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🍕</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No pizzas found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* Cart */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
      <Footer/>
    </div>
  );
};

export default Menu;