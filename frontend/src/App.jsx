import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import ChatWidget from './components/ChatWidget';
import { GlobalAuthPrompt } from './components/LoginPromptModal';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import MyProducts from './pages/MyProducts';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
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
              <Route
                path="/my-products"
                element={
                  <ProtectedRoute featureName="Quầy của tôi (đăng bài bán & nhu cầu mua)">
                    <MyProducts />
                  </ProtectedRoute>
                }
              />
              <Route path="/demands" element={<Navigate to="/my-products?tab=demands&action=create" replace />} />
              <Route
                path="/messages"
                element={
                  <ProtectedRoute featureName="Tin nhắn & Hẹn gặp">
                    <Messages />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute featureName="xem hồ sơ cá nhân & lịch rảnh">
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notifications"
                element={
                  <ProtectedRoute featureName="xem thông báo của bạn">
                    <Notifications />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/guide" element={<Guide />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        )}
      </main>
      <Footer />
      {pathname !== '/messages' && <ChatWidget />}
      <GlobalAuthPrompt />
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
