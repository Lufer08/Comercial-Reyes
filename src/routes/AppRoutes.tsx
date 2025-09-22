import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../features/pages/Home';
import ProductsPage from '../features/pages/ProductsPage';
import AboutPage from '../features/pages/AboutPage';
import ProfilePage from '../features/pages/ProfilePage';
import Login from '../features/authentication/Login';
import Register from '../features/authentication/Register';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/authentication/login" element={<Login />} />
      <Route path="/authentication/signup" element={<Register />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}