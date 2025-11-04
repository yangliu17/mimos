import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/home/Home";
import Account from "./components/account/Account";
import Cart from "./components/cart/Cart";
import Products from "./components/products/Products";

function App() {
  return (
    <div>
      <Router>
        <nav></nav>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/products" element={<Products />}></Route>
          <Route path="/account" element={<Account />}></Route>
          <Route path="/account/cart" element={<Cart />}></Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
