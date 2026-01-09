import React from 'react';
import './PizzaMenu.css';

const PizzaMenu = ({ onAddToCart }) => {
  const pizzas = [
    {
      id: 1,
      name: 'Margherita',
      description: 'Fresh mozzarella, basil, tomato sauce',
      price: 199,
      image: '🍅',
      sizes: ['Small', 'Medium', 'Large']
    },
    {
      id: 2,
      name: 'Pepperoni',
      description: 'Classic pepperoni with cheese',
      price: 249,
      image: '🌶️',
      sizes: ['Small', 'Medium', 'Large']
    },
    {
      id: 3,
      name: 'Vegetarian',
      description: 'Bell peppers, olives, mushrooms, onions',
      price: 199,
      image: '🥦',
      sizes: ['Small', 'Medium', 'Large']
    },
    {
      id: 4,
      name: 'Meat Lovers',
      description: 'Pepperoni, sausage, bacon, ham',
      price: 209,
      image: '🍖',
      sizes: ['Small', 'Medium', 'Large']
    },
    {
      id: 5,
      name: 'BBQ Chicken',
      description: 'Grilled chicken, BBQ sauce, red onions',
      price: 299,
      image: '🍗',
      sizes: ['Small', 'Medium', 'Large']
    },
    {
      id: 6,
      name: 'Supreme',
      description: 'Everything including pepperoni and veggies',
      price: 399,
      image: '👑',
      sizes: ['Small', 'Medium', 'Large']
    }
  ];

  return (
    <div className="pizza-menu">
      <h2>Our Pizza Selection</h2>
      <div className="pizza-grid">
        {pizzas.map(pizza => (
          <div key={pizza.id} className="pizza-card">
            <div className="pizza-emoji">{pizza.image}</div>
            <h3>{pizza.name}</h3>
            <p className="description">{pizza.description}</p>
            <div className="pizza-footer">
              <span className="price">₹{pizza.price}</span>
              <button
                className="add-btn"
                onClick={() => onAddToCart(pizza)}
                title={`Add ₹{pizza.name} to cart`}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PizzaMenu;
