# Paradise Nursery Shopping Application

This is a dynamic e-commerce web application for **Paradise Nursery**, an online plant shop. The application allows users to browse various houseplants grouped by categories, add plants to a shopping cart, view item details, adjust quantities, delete items, and see the total cost calculated dynamically.

## Key Features

1. **Elegant Landing Page**: Features the company name, a beautiful background, a brief description of the nursery's mission, and a "Get Started" button to enter the nursery.
2. **Product Listing Page**:
   - Displays houseplants grouped into three distinct categories (Aromatic, Air Purifying, and Easy Care).
   - Shows plant details including a thumbnail image, name, and price.
   - Includes "Add to Cart" buttons which add products to the cart, dynamically increment the cart item counter in the navigation bar, and disable themselves to prevent duplicate additions.
3. **Redux State Management**: Uses Redux Toolkit to manage cart states efficiently.
4. **Interactive Shopping Cart**:
   - Displays all added plants with thumbnail images, names, unit prices, and quantities.
   - Includes controls to increase/decrease item quantities and delete items entirely.
   - Dynamically calculates the per-item subtotal and overall cart total.
   - Provides a "Checkout" button with a "Coming Soon" prompt and a "Continue Shopping" button to return to the product catalog.

## Tech Stack
- **Core**: HTML5, CSS3, JavaScript (ES6+)
- **Framework**: React (Vite-powered)
- **State Management**: Redux Toolkit & React-Redux

## File Organization
- `AboutUs.jsx`: Contains the nursery's history, mission, and background.
- `App.jsx`: Renders either the Landing Page or the Product List view depending on user interactions.
- `App.css`: Defines the global custom stylesheet, including the landing page background image.
- `store.js`: Configures the Redux store.
- `CartSlice.jsx`: Defines the Redux store state and reducers (`addItem`, `removeItem`, `updateQuantity`).
- `ProductList.jsx`: Renders the plant list, category sections, and navigation bar.
- `CartItem.jsx`: Renders the detailed shopping cart page.
