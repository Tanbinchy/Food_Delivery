import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import CartTable from "./pages/CartTable";
import CartProvider from "./context/contextReducer";
import MyOrders from "./pages/MyOrders";

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signout" element={<Signin />} />
          <Route path="/cart" element={<CartTable />} />
          <Route path="/myorders" element={<MyOrders />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;
