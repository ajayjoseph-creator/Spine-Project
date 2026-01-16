import { Routes, Route } from "react-router-dom";
import Splash from "./components/Splash";
import Home from "./components/Home";
import Category from "./components/Category";
import ProductDetails from "./components/ProductDetails";
import Navbar from "./components/Navbar";
import Order from "./components/Order";
import OrderSuccess from "./components/OrderSuccess";
import AddProduct from "./components/AddProduct";
import Admin from "./components/admin";
import { ToastContainer } from 'react-toastify';

function App() {
  
  return (
    <>
  <ToastContainer/>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Splash/>} />
     <Route path='/home' element={<Home/>}/>
      <Route path="/product/:id" element={<Category />} />
      <Route path="/productDetails/:id" element={<ProductDetails />} />
      <Route path="/order/:id" element={<Order />} />
      <Route path="/paymentSuccess" element={<OrderSuccess />} />

      <Route path="/addProduct" element={<AddProduct />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
    </>
  );
}

export default App;
