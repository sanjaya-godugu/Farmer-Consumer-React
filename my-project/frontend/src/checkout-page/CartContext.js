import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.name === product.name);
    if (existing) {
      setCart(prevCart =>
        prevCart.map(item =>
          item.name === product.name
            ? {
                ...item,
                quantity: item.quantity + 1,
                price: (item.quantity + 1) * (item.basePrice || item.price)
              }
            : item
        )
      );
    } else {
      setCart(prevCart => [
        ...prevCart,
        {
          ...product,
          quantity: 1,
          basePrice: product.price,
          price: product.price
        }
      ]);
    }
  };

  const removeFromCart = (name) => {
    setCart(prevCart => prevCart.filter(item => item.name !== name));
  };

  const updateQuantity = (name, delta) => {
  setCart(prevCart => {
    return prevCart
      .map(item => {
        if (item.name === name) {
          const newQty = item.quantity + delta;

          if (newQty <= 0) return null;

          return {
            ...item,
            quantity: newQty,
            price: newQty * item.basePrice
          };
        }
        return item;
      })
      .filter(item => item !== null);
  });
};


  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

