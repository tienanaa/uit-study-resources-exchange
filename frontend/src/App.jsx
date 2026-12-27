import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import MyProducts from './pages/MyProducts';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import Guide from './pages/Guide';

function AppLayout() {
  const { pathname } = useLocation();
  const isLanding = pathname === '/';

  return (
    <div className="app-shell">
      <Navbar />
      <main className={isLanding ? 'main-content-landing' : 'main-content'}>
        {isLanding ? (
          <Routes>
            <Route path="/" element={<LandingPage />} />
          </Routes>
        ) : (
          <div className="container">
            <Routes>
              <Route path="/products" element={<Home />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/my-products" element={<MyProducts />} />
              <Route path="/demands" element={<Navigate to="/my-products?tab=demands" replace />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/guide" element={<Guide />} />
            </Routes>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}
