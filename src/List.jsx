import { useState } from "react"; 
import { useNavigate } from "react-router-dom"; 
import { fruits, vegetables, otherItems, categories } from "./data.js"; 

function List() {
  // State for the currently selected category (default: Fruits)
  const [selectedCategory, setSelectedCategory] = useState("Fruits");

  // State for items added to the cart
  const [cart, setCart] = useState([]);

  // Hook to navigate programmatically to other pages
  const navigate = useNavigate();

  // Dynamically decide which items to display based on the selected category
  let itemsToRender = [];

  // Matching category and assigning items
  if (selectedCategory === "Fruits") {
    itemsToRender = fruits;
  } else if (selectedCategory === "Vegetables") {
    itemsToRender = vegetables;
  } else if (selectedCategory === "Other Items") {
    itemsToRender = otherItems;
  } else if (selectedCategory === "All") {
    // Merge all arrays into one for "Show All"
    itemsToRender = [...fruits, ...vegetables, ...otherItems];
  } else {
    // Fallback in case the category doesn't match
    itemsToRender = [];
  }

  return (
    <div className="container-fluid px-2">
      {/* ================= HEADER SECTION ================= */}
      <div
        className="text-white py-3 mb-3 mt-3 d-flex justify-content-between align-items-center px-3 position-relative"
        style={{ background: "#973DB8" }}
      >
        {/* Grocery store title */}
        <h1 className="mb-0">Nai Grocery Store</h1>

        {/* Cart Icon with item count */}
        <div
          className="position-relative"
          style={{ right: "80px", top: "6px", cursor: "pointer" }}
          // Navigates to the Cart page with the current cart state
          onClick={() => navigate("/cart", { state: { cart } })}
        >
          {/* Bootstrap cart icon */}
          <i className="bi bi-cart-fill fs-3"></i>
          
          {/* Badge showing number of items in cart */}
          <span className="position-absolute top-0 translate-middle badge rounded-pill">
            <span className="text-white fw-bold me-4"> {cart.length}</span>
            <span className="visually-hidden">cart items</span>
          </span>
        </div>
      </div>

      {/* ================= CATEGORY BUTTONS & ITEMS TABLE ================= */}
      <div className="row">
        
        {/* ====== Left Column: Category Buttons ====== */}
        <div className="col-2 d-flex flex-column">
          {/* Special button to show all categories */}
          <button
            className="btn btn-primary mb-2"
            onClick={() => setSelectedCategory("All")}
          >
            Show All
          </button>

          {/* Generate category buttons dynamically from the categories array */}
          {categories.map((cat) => (
            <button
              type="button"
              className="btn btn-primary mb-2"
              key={cat.title} // Unique key for React list rendering
              onClick={() => setSelectedCategory(cat.title)}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* ====== Right Column: Items Table ====== */}
        <div className="col-10">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Calories</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {/* Loop through filtered items and display them in table rows */}
              {itemsToRender.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.calories}</td>
                  <td className="d-flex justify-content-between align-items-center">
                    <span>${item.price}</span>
                    {/* Add to Cart button - pushes selected item into cart state */}
                    <button
                      type="button"
                      className="btn btn-sm btn-primary me-2"
                      onClick={() => setCart([...cart, item])}
                    >
                      Add To Cart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default List;

