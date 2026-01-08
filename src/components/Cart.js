// Cart.js
import { useFoodCart } from "./useFoodCart";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
export default function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart,
  } = useFoodCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  const deliveryFee = 20;
  const subtotal = totalPrice;
  const total = subtotal + deliveryFee;

  const handleOrderNow = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setOrderPlaced(true);
    alert("✅ Order confirmed! Food is being prepared.");
  };

  const handlePayBill = () => {
    localStorage.setItem("currentBill", JSON.stringify({ items: cart, total }));
    navigate("/payment");
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="cart-sec">
        <h1 className="sec-name">Your Cart</h1>

        <button className="add-to-cart-btn" onClick={() => navigate("/menu")}>Browse Menu</button>
      </div>
    );
  }

  return (
    <div className="cart-sec">
      <h1 className="sec-name">{orderPlaced ? "Your Order" : "Your Cart"}</h1>

      <div className="cart-item-cont">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div className="cart-img-wrapper">
              <div className="cart-img-holder">
                <img src={item.image} alt={item.name} />
              </div>
            </div>
            <div className="cart-item-detail">
              <i
                className="fa-solid fa-xmark delete-btn"
                onClick={() => removeFromCart(item.id)}
              ></i>
              <div className="cart-item-name">
                <p className="cart-food-title">{item.name}</p>
                <p className="cart-food-desc">{item.description}</p>
              </div>
              <div className="cart-item-price-qty">
                <p className="price">₹{item.price}</p>
                <div className="quantity-control">
                  <button
                    className="qty-btn1"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    className="qty-btn1"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="order-summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <div className="summary-row delivery">
          <span>Delivery Fee</span>
          <span>₹{deliveryFee}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        {orderPlaced ? (
          <button
            className="order-now-btn pay-bill-btn"
            onClick={handlePayBill}
          >
            Pay Bill
          </button>
        ) : (
          <button className="order-now-btn" onClick={handleOrderNow}>
            Order Now
          </button>
        )}
      </div>
    </div>
  );
}
