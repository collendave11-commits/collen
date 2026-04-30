import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './store/CartContext';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import TrackPage from './pages/TrackPage';
import DeliveredPage from './pages/DeliveredPage';
import SellerPage from './pages/SellerPage';

const NO_NAV = ['/login', '/seller'];

function Layout({ children }) {
  const location = useLocation();
  const showNav = !NO_NAV.includes(location.pathname);
  return (
    <>
      {showNav && <Navbar />}
      {children}
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/shop" />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success/:orderNum" element={<OrderSuccessPage />} />
            <Route path="/track" element={<TrackPage />} />
            <Route path="/delivered" element={<DeliveredPage />} />
            <Route path="/seller" element={<SellerPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </CartProvider>
  );
}