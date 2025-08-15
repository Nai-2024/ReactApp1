// Import necessary components and hooks from react-router-dom
// - BrowserRouter (aliased as Router): Wraps the app to enable routing
// - Routes: Container for all Route components
// - Route: Defines individual routes and the component to render for each path
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Importing pages/components to be used in routes
import List from "./List";       // Main shopping page showing categories and items
import CartPage from "./CartPage"; // Cart page showing selected items

function App() {
  return (
    // Router enables routing throughout the application
    <Router>
      {/* Routes container holds all Route definitions */}
      <Routes>
        {/* Route for the homepage: renders the List component */}
        <Route path="/" element={<List />} />

        {/* Route for the cart page: renders the CartPage component */}
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Router>
  );
}

// Export App component to be rendered in index.js
export default App;
