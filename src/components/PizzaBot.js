import React, { useState, useEffect } from 'react';
import './PizzaBot.css';

const PizzaBot = ({ cart }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! 👋 Welcome to Pizza Bot! How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes('hello') || message.includes('hi')) {
      return 'Hello! 😊 What would you like to order today?';
    }
    if (message.includes('menu') || message.includes('pizza')) {
      return 'We have 6 delicious pizzas! Check the menu on the left. Popular ones: Pepperoni, Margherita, and Meat Lovers! 🍕';
    }
    if (message.includes('price') || message.includes('cost')) {
      return 'Our pizzas range from $11.99 to $16.99. What\'s your favorite? 💰';
    }
    if (message.includes('recommend') || message.includes('suggest')) {
      return 'I recommend the Supreme or Meat Lovers! Both are absolutely delicious! 🤤';
    }
    if (message.includes('thank') || message.includes('thanks')) {
      return 'You\'re welcome! Enjoy your pizza! 😄';
    }
    if (message.includes('delivery') || message.includes('deliver')) {
      return 'We deliver in 30-45 minutes! Fresh pizza guaranteed. 🚗💨';
    }
    if (message.includes('size') || message.includes('small') || message.includes('large')) {
      return 'We offer Small, Medium, and Large sizes. Pick what suits your appetite! 📏';
    }
    if (message.includes('vegetarian') || message.includes('vegan')) {
      return 'Our Vegetarian pizza is packed with fresh veggies! Perfect choice! 🥬';
    }
    if (cart.length > 0) {
      const cartItems = cart.map(item => `${item.quantity}x ${item.name}`).join(', ');
      return `Great! You have ${cart.length} pizza(s) in your cart: ${cartItems}. Ready to checkout? 🛒`;
    }
    if (message.includes('order')) {
      return 'Perfect! Click "Place Order" in your cart to complete your purchase! 🎉';
    }

    return 'I\'m here to help! Feel free to ask about our pizzas, prices, delivery, or anything else! 🤖';
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = {
      id: messages.length + 1,
      type: 'user',
      text: input,
      timestamp: new Date()
    };
    setMessages([...messages, userMsg]);
    setInput('');

    // Add bot response after a short delay
    setTimeout(() => {
      const botMsg = {
        id: messages.length + 2,
        type: 'bot',
        text: getBotResponse(input),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    }, 500);
  };

  useEffect(() => {
    // Auto-scroll to bottom of messages
    const messagesContainer = document.querySelector('.bot-messages');
    if (messagesContainer) {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="pizza-bot">
      <div className="bot-header">
        <h3>🤖 Pizza Bot Assistant</h3>
        <p>Ask me anything!</p>
      </div>
      <div className="bot-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`message ${msg.type}`}>
            <div className="message-content">
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="bot-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me about pizzas..."
          className="bot-input"
        />
        <button type="submit" className="send-btn">Send</button>
      </form>
    </div>
  );
};

export default PizzaBot;
