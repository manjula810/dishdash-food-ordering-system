// src/components/FoodDetail.js
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import supabase from "../supabaseClient";
import { useFoodCart } from "./useFoodCart";
import { Toast } from "./Toast";

export default function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [toastVisible, setToastVisible] = useState(false);
  const { addToCart } = useFoodCart();

  useEffect(() => {
    const fetchItem = async () => {
      if (!id) {
        navigate("/menu");
        return;
      }

      try {
        const { data, error } = await supabase
          .from("food_items")
          .select(
            "id, item_name, description, price, image_url, preparation_time, category"
          )
          .eq("id", id)
          .single();

        if (error) throw error;
        setItem(data);
      } catch (err) {
        console.error("Error:", err);
        alert("Could not load food item.");
        navigate("/menu");
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (item) {
      addToCart(item, quantity);
      setToastVisible(true);
      // Auto-hide after 2 seconds
      setTimeout(() => setToastVisible(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="food-detail-page">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <i className="fa-solid fa-circle-arrow-left"></i>
        </button>
        <p className="loading-text">Loading food details...</p>
      </div>
    );
  }

  if (!item) return null;

  return (
    <div className="food-detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <i className="fa-solid fa-circle-arrow-left"></i>
      </button>

      <div className="food-detail-content">
        <img
          src={item.image_url || "./images/pizza2.jpg"}
          alt={item.item_name}
          className="detail-img"
          onError={(e) => {
            e.target.src = "./images/pizza2.jpg";
          }}
        />
        <div className="detail-info">
          <span className="category-tag">{item.category}</span>
          <h1>{item.item_name}</h1>
          <p className="detail-desc">
            {item.description || "Freshly prepared and delicious!"}
          </p>

          <div className="detail-meta">
            <span className="prep-time">
              ⏱️ {item.preparation_time || "15-20"} min
            </span>
          </div>

          <div className="detail-actions">
            <p className="detail-price">₹{item.price}</p>
            <div className="quantity-control">
              <button
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="qty-value">{quantity}</span>
              <button
                className="qty-btn"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            aria-label={`Add ${item.item_name} to cart`}
          >
           
            Add to Cart <i className="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      <Toast
        message="✅ Added to Cart!"
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </div>
  );
}
