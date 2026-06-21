import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  
  // Get cart items from Redux store
  const cartItems = useSelector((state) => state.cart.items);
  
  // Calculate total items in the cart
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          name: "Snake Plant",
          image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
          description: "Produces oxygen at night, purifying air inside your bedroom.",
          cost: 15
        },
        {
          name: "Spider Plant",
          image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
          description: "Effectively filters formaldehyde and other toxins from the air.",
          cost: 12
        },
        {
          name: "Peace Lily",
          image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lily-4269365_1280.jpg",
          description: "A beautiful bloomer that helps remove mold spores from air.",
          cost: 18
        },
        {
          name: "Boston Fern",
          image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
          description: "Restores moisture naturally, ideal for dry indoor environments.",
          cost: 22
        },
        {
          name: "Aloe Vera",
          image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/aloe-vera-3283234_1280.jpg",
          description: "Cleans the air of benzene and contains healing medicinal gel.",
          cost: 14
        },
        {
          name: "English Ivy",
          image: "https://cdn.pixabay.com/photo/2020/03/08/17/02/ivy-4913075_1280.jpg",
          description: "Excellent climber that reduces airborne mold particles.",
          cost: 16
        }
      ]
    },
    {
      category: "Aromatic Herbs",
      plants: [
        {
          name: "Lavender",
          image: "https://images.unsplash.com/photo-1527324688151-0e627063f2b1?q=80&w=500&auto=format&fit=crop",
          description: "Features a calming floral aroma that reduces stress and anxiety.",
          cost: 20
        },
        {
          name: "Rosemary",
          image: "https://cdn.pixabay.com/photo/2017/06/09/16/47/rosemary-2387532_1280.jpg",
          description: "A fragrant culinary herb believed to boost memory and focus.",
          cost: 15
        },
        {
          name: "Mint",
          image: "https://cdn.pixabay.com/photo/2016/01/29/18/31/mint-1168436_1280.jpg",
          description: "Provides a refreshing cool scent, perfect for herbal drinks.",
          cost: 12
        },
        {
          name: "Basil",
          image: "https://cdn.pixabay.com/photo/2016/07/11/17/47/basil-1510202_1280.jpg",
          description: "Sweet peppery aroma, widely used in classic Italian cuisine.",
          cost: 10
        },
        {
          name: "Thyme",
          image: "https://cdn.pixabay.com/photo/2016/11/19/21/28/thyme-1841285_1280.jpg",
          description: "Earthy, subtle clove-like fragrance that enhances any space.",
          cost: 12
        },
        {
          name: "Jasmine",
          image: "https://cdn.pixabay.com/photo/2017/07/19/07/04/jasmine-2518174_1280.jpg",
          description: "Intense, sweet aroma that promotes deep relaxation.",
          cost: 22
        }
      ]
    },
    {
      category: "Easy Care Plants",
      plants: [
        {
          name: "Golden Pothos",
          image: "https://cdn.pixabay.com/photo/2018/11/15/10/32/pothos-3816940_1280.jpg",
          description: "Extremely resilient vine that thrives even in low light.",
          cost: 14
        },
        {
          name: "ZZ Plant",
          image: "https://images.unsplash.com/photo-1632203171982-cc0df6e9ceb4?q=80&w=500&auto=format&fit=crop",
          description: "Wax-like leaves that store water, requiring rare watering.",
          cost: 25
        },
        {
          name: "Cast Iron Plant",
          image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=500&auto=format&fit=crop",
          description: "Virtually indestructible, survives neglect and low light.",
          cost: 28
        },
        {
          name: "Jade Plant",
          image: "https://cdn.pixabay.com/photo/2020/07/06/07/49/jade-plant-5375932_1280.jpg",
          description: "Charming succulent with round leaves, symbol of good luck.",
          cost: 15
        },
        {
          name: "Succulent Collection",
          image: "https://cdn.pixabay.com/photo/2018/06/29/01/47/echeveria-3505193_1280.jpg",
          description: "Assortment of mini desert gems that need minimal care.",
          cost: 10
        },
        {
          name: "Chinese Evergreen",
          image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=500&auto=format&fit=crop",
          description: "Tolerates dry air and low lighting conditions with ease.",
          cost: 24
        }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div className="product-list-page">
      {/* Sticky Navigation Bar */}
      <nav className="navbar">
        <div className="nav-brand" onClick={onHomeClick}>
          <div className="nav-logo">🌿</div>
          <div>Paradise Nursery</div>
        </div>
        <div className="nav-links">
          <span 
            className={`nav-link ${!showCart ? 'active' : ''}`} 
            onClick={handlePlantsClick}
          >
            Plants
          </span>
          <div className="cart-icon-container" onClick={handleCartClick}>
            <a href="#" className="nav-link">
              <svg className="cart-svg" viewBox="0 0 24 24">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <div className="categories-container">
          {plantsArray.map((categoryObj, idx) => (
            <div key={idx} className="category-section">
              <h2 className="category-title">{categoryObj.category}</h2>
              <div className="plants-grid">
                {categoryObj.plants.map((plant, pIdx) => {
                  const isInCart = cartItems.some((item) => item.name === plant.name);
                  return (
                    <div key={pIdx} className="plant-card">
                      <div className="plant-img-container">
                        <img 
                          className="plant-image" 
                          src={plant.image} 
                          alt={plant.name} 
                        />
                      </div>
                      <div className="plant-info">
                        <h3 className="plant-name">{plant.name}</h3>
                        <p className="plant-price">${plant.cost}</p>
                        <p className="plant-desc">{plant.description}</p>
                        <button 
                          className="add-to-cart-btn"
                          onClick={() => handleAddToCart(plant)}
                          disabled={isInCart}
                        >
                          {isInCart ? 'Added to Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
