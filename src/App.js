import React, { useState } from 'react';
import './App.css';
import PizzaMenu from './components/PizzaMenu';
import Cart from './components/Cart';
import PizzaBot from './components/PizzaBot';

function App() {
  const [cart, setCart] = useState([]);
  const [showBot, setShowBot] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (pizza) => {
    const existingItem = cart.find(item => item.id === pizza.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...pizza, quantity: 1 }]);
    }
  };

  const removeFromCart = (pizzaId) => {
    setCart(cart.filter(item => item.id !== pizzaId));
  };

  const updateQuantity = (pizzaId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(pizzaId);
    } else {
      setCart(cart.map(item =>
        item.id === pizzaId ? { ...item, quantity } : item
      ));
    }
  };

  const placeOrder = () => {
    if (cart.length > 0) {
      setOrderPlaced(true);
      setCart([]);
      setTimeout(() => setOrderPlaced(false), 3000);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🍕 Pizza Bot</h1>
        <p>Your favorite pizza ordering assistant</p>
      </header>

      <div className="app-container">
        <div className="main-content">
          {showBot && (
            <div className="bot-section">
              <PizzaBot cart={cart} />
            </div>
          )}
          <div className="menu-section">
            <PizzaMenu onAddToCart={addToCart} />
          </div>
        </div>

        <aside className="cart-section">
          <Cart
            cartItems={cart}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onPlaceOrder={placeOrder}
            onClearCart={clearCart}
            orderPlaced={orderPlaced}
          />
        </aside>
      </div>

      <button
        className="bot-toggle"
        onClick={() => setShowBot(!showBot)}
        title={showBot ? 'Hide Bot' : 'Show Bot'}
      >
        💬
      </button>
    </div>
  );
}

export default App;
