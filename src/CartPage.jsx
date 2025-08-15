// Import hooks from react-router-dom
// - useLocation: lets us access the current route's state (in this case, the cart data passed from another page)
// - useNavigate: lets us programmatically navigate to a different route
import { useLocation, useNavigate } from "react-router-dom";

function CartPage() {
  // Get state object from the current location (passed from previous page)
  const { state } = useLocation();

  // Extract cart array from state, or default to an empty array if undefined
  const cart = state?.cart || [];

  // Hook to navigate between routes
  const navigate = useNavigate();

  return (
    <div className="container mt-4">
      {/* Page title */}
      <h2>Your Cart</h2>

      {/* If cart is empty, show message; else display table */}
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <table className="table table-striped table-bordered">
          {/* Table header */}
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Calories</th>
              <th>Price</th>
            </tr>
          </thead>

          <tbody>
            {/* Loop through cart items and display each in a table row */}
            {cart.map((item, index) => (
              <tr key={index}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.calories}</td>
                <td>${item.price}</td>
              </tr>
            ))}

            {/* Total row: calculate and display sum of all item prices */}
            <tr className="table-secondary">
              <td colSpan="3" className="text-start fw-bold">
                Total
              </td>
              <td className="fw-bold">
                ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      )}

      {/* Button to go back to shop (homepage) */}
      <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
        Back to Shop
      </button>
    </div>
  );
}

export default CartPage;
