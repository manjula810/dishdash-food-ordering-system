import { useEffect, useState } from "react";
import supabase from "../supabaseClient";
import { useNavigate } from "react-router-dom"; 
import { useFoodCart } from "./useFoodCart";
import { Toast } from "./Toast";

export default function Home() {
  useEffect(() => {
    const test = async () => {
      const { data, error } = await supabase
        .from("food_items")
        .select("name")
        .limit(1);
      if (error) console.error("Supabase error:", error);
      else console.log("✅ Success! Data:", data);
    };
    test();
  }, []);
  return (
    <>
      <Poster />
      <MostPopularDishes />
    </>
  );
}

function Poster() {
  const images = [
    "/images/poster4.png",
    "/images/poster2.png",
    "/images/poster1.png",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change every 4 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="poster-container">
      <div className="poster-image-container">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Poster ${index + 1}`}
            className={`poster-image ${index === currentIndex ? "active" : ""}`}
          />
        ))}
      </div>

      <div className="poster-dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></span>
        ))}
      </div>
    </div>
  );
}


function MostPopularDishes() {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toastVisible, setToastVisible] = useState(false);
  const { addToCart } = useFoodCart();
  const navigate = useNavigate(); // 👈 Initialize navigate

  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        const { data, error } = await supabase
          .from("food_items")
          .select(
            "id, item_name, description, price, image_url, preparation_time, is_available, category"
          )
          .limit(6);

        if (error) throw error;
        setFoodItems(data || []);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load popular dishes.");
      } finally {
        setLoading(false);
      }
    };

    fetchFoodItems();
  }, []);

  const handleAddToCart = (item) => {
    addToCart(item);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2000);
  };

  // 👇 Handle click on food item (not just add to cart)
  const handleFoodClick = (item) => {
    navigate(`/menu/${item.id}`); // 👈 Navigate to FoodDetail
  };

  if (loading) {
    return (
      <div className="pop-sec">
        <p className="sec-name">Most Popular</p>
        <div className="pop-dishes-cont">
          <p>Loading popular dishes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pop-sec">
        <p className="sec-name">Most Popular</p>
        <div className="pop-dishes-cont">
          <p className="error">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="pop-sec">
        <p className="sec-name">Most Popular</p>
        <div className="pop-dishes-cont">
          {foodItems.length === 0 ? (
            <p>No popular dishes found.</p>
          ) : (
            foodItems.map((item) => (
              <div 
                className="pop-food-cont" 
                key={item.id}
                onClick={() => handleFoodClick(item)} // 👈 Make entire card clickable
                style={{ cursor: 'pointer' }}
              >
                <div className="img-holder">
                  <img
                    src={item.image_url || "./images/pizza2.jpg"}
                    alt={item.item_name || "Popular dish"}
                    onError={(e) => {
                      e.target.src = "./images/pizza2.jpg";
                    }}
                  />
                </div>
                <div className="food-details-cont">
                  <p className="name-likebtn d-cont">
                    <span className="food-name">{item.item_name}</span>
                    <span className="heart-cont">
                      <i className="fa-regular fa-heart"></i>
                    </span>
                  </p>
                  <p className="rating-cont d-cont">
                    <span className="rating">
                      {4.6} <i className="fa-solid fa-star"></i>
                    </span>
                  </p>
                  <div className="d-cont price-cont">
                    <p className="price">₹{item.price || 0}</p>
                    {/* 👇 Stop propagation so Add button doesn't trigger navigation */}
                    <button
                      className="btn-add"
                      onClick={(e) => {
                        e.stopPropagation(); // 👈 Prevents card click
                        handleAddToCart(item);
                      }}
                      aria-label={`Add ${item.item_name} to cart`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Toast
        message="✅ Added to Cart!"
        isVisible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </>
  );
}