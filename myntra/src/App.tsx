import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import CategorySpecials from './components/CategorySpecials';
import ProductListing from './components/ProductListing';
import ProductDetail from './components/ProductDetail';
import MenPage from './components/Men'; // Import the new component
import Women from "./components/Women";
import Kids from "./components/Kids";
import Cart from './components/Cart';
import Login from './components/Login';
import Orders from './components/Orders';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Banner />
              <CategorySpecials />
            </>
          }
        />

        <Route path="/men" element={<MenPage />} />
        <Route path="/category/:categoryId" element={<ProductListing />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
