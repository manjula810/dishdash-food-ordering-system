// src/components/Menu.js
// src/components/Menu.js
import { useState, useEffect } from "react";
import supabase from "../supabaseClient";
import { useFoodCart } from "./useFoodCart"; // 👈 Import from components folder
import { useNavigate } from "react-router-dom";
import { Toast } from "./Toast";

export default function Menu() {
  const [foodItems, setFoodItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [toastVisible, setToastVisible] = useState(false);
  const { addToCart } = useFoodCart();
  const navigate = useNavigate(); // 👈 Initialize navigate

  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        const { data, error } = await supabase
          .from("food_items")
          .select(
            "id, item_name, description, price, image_url, is_available, category"
          );

        if (error) throw error;
        setFoodItems(data || []);
      } catch (err) {
        console.error("Fetch error:", err);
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

  // 👇 Handle click on food item to navigate to detail page
  const handleFoodClick = (item) => {
    navigate(`/menu/${item.id}`);
  };

  if (loading) {
    return <div className="menu-page">Loading menu...</div>;
  }

  const filteredFood =
    selectedCategory === "All"
      ? foodItems
      : foodItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      <CategoryList
        selectedCategory={selectedCategory}
        setCategory={setSelectedCategory}
        foodItems={foodItems}
      />
      <Food
        foodItems={filteredFood}
        onAddToCart={handleAddToCart}
        onFoodClick={handleFoodClick} // 👈 Pass navigation handler
      />
      
      <Toast 
        message="✅ Added to Cart!" 
        isVisible={toastVisible} 
        onClose={() => setToastVisible(false)} 
      />
    </>
  );
}

// CategoryList component (unchanged)
function CategoryList({ selectedCategory, setCategory, foodItems = [] }) {
  const categoryCounts = foodItems.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const categoryConfig = [
    { name: "All", imgPath: "" },
    { name: "Burger", imgPath: "./images/categoryImg/burgerrr.png" },
    { name: "Pasta", imgPath: "./images/categoryImg/plainPasta.jpg" },
    { name: "Snacks", imgPath: "./images/categoryImg/frenchFries.jpg" },
    { name: "Beverages", imgPath: "./images/categoryImg/icedCoffee.jpg" },
    { name: "Pizza", imgPath: "./images/categoryImg/pizza.png" },
    { name: "Desserts", imgPath: "./images/categoryImg/pancake.jpg" },
  ];

  const [isMobile, setIsMobile] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 800);
      setCurrentPage(0);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  if (isMobile) {
    const groups = [
      [categoryConfig[0], categoryConfig[1], categoryConfig[2]],
      [categoryConfig[2], categoryConfig[3], categoryConfig[4]],
      [categoryConfig[4], categoryConfig[5], categoryConfig[6]],
    ];

    const currentGroup = groups[currentPage] || groups[0];
    const goToPrev = () => currentPage > 0 && setCurrentPage(currentPage - 1);
    const goToNext = () =>
      currentPage < groups.length - 1 && setCurrentPage(currentPage + 1);

    return (
      <div className="food-cate-sec">
        <h1 className="sec-name">Categories</h1>
        <div className="food-category-cont">
          <span className="scroll-btn left" onClick={goToPrev}>
            <i className="fa-solid fa-angle-left"></i>
          </span>

          {currentGroup.map((item) => {
            const count =
              item.name === "All"
                ? foodItems.length
                : categoryCounts[item.name] || 0;

            return (
              <div
                key={`${item.name}-${currentPage}`}
                className={
                  selectedCategory === item.name
                    ? "active2 foodType"
                    : "foodType"
                }
                onClick={() => setCategory(item.name)}
              >
                {item.imgPath && (
                  <span className="food-img-holder">
                    <img src={item.imgPath} alt={item.name} />
                  </span>
                )}
                <p className="food-name">
                  <span>{item.name}</span>
                </p>
              </div>
            );
          })}

          <span className="scroll-btn right" onClick={goToNext}>
            <i className="fa-solid fa-angle-right"></i>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="food-cate-sec">
      <h1 className="sec-name">Categories</h1>
      <div className="food-category-cont">
        {categoryConfig.map((item) => {
          return (
            <div
              key={item.name}
              className={
                selectedCategory === item.name ? "active2 foodType" : "foodType"
              }
              onClick={() => setCategory(item.name)}
            >
              {item.imgPath && (
                <span className="food-img-holder">
                  <img src={item.imgPath} alt={item.name} />
                </span>
              )}
              <p className="food-name">
                <span>{item.name}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Food component - updated with navigation
function Food({ foodItems, onAddToCart, onFoodClick }) {
  if (foodItems.length === 0) {
    return (
      <div className="pop-dishes-cont">
        <p>No dishes found in this category.</p>
      </div>
    );
  }

  return (
    <div className="pop-sec">
      <p className="sec-name">Our Menu</p>
      <div className="pop-dishes-cont">
        {foodItems.map((item) => (
          <div 
            className="pop-food-cont" 
            key={item.id}
            onClick={() => onFoodClick(item)} // 👈 Make card clickable
            style={{ cursor: 'pointer' }}
          >
            <div className="img-holder">
              <img
                src={item.image_url || "./images/pizza2.jpg"}
                alt={item.item_name || "Popular dish"}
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
                  {item.rating || 4.6} <i className="fa-solid fa-star"></i>
                </span>
              </p>
              <div className="d-cont price-cont">
                <p className="price">₹{item.price}</p>
                {/* 👇 Stop propagation so Add button doesn't trigger navigation */}
                <button 
                  className="btn-add" 
                  onClick={(e) => {
                    e.stopPropagation(); // 👈 Critical!
                    onAddToCart(item);
                  }}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}