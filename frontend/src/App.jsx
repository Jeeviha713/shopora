import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';

// Owner pages
import AddProduct from './pages/owner/AddProduct';
import MyProducts from './pages/owner/MyProducts';
import OwnerOrders from './pages/owner/Orders';

// Client pages
import ClientProducts from './pages/client/Products';
import MyOrders from './pages/client/MyOrders';
import Cart from './pages/client/Cart';

// Admin pages
import AdminUsers from './pages/admin/Users';
import AdminProducts from './pages/admin/Products';
import AdminOrders from './pages/admin/Orders';
import AdminCarts from './pages/admin/Carts';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            {/* Public */}
            <Route path="/" element={<Landing />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* Owner routes */}
            <Route path="/owner/add-product" element={
              <ProtectedRoute roles={['owner']}><AddProduct /></ProtectedRoute>
            } />
            <Route path="/owner/products" element={
              <ProtectedRoute roles={['owner']}><MyProducts /></ProtectedRoute>
            } />
            <Route path="/owner/orders" element={
              <ProtectedRoute roles={['owner']}><OwnerOrders /></ProtectedRoute>
            } />

            {/* Client routes */}
            <Route path="/client/products" element={
              <ProtectedRoute roles={['client']}><ClientProducts /></ProtectedRoute>
            } />
            <Route path="/client/orders" element={
              <ProtectedRoute roles={['client']}><MyOrders /></ProtectedRoute>
            } />
            <Route path="/client/cart" element={
              <ProtectedRoute roles={['client']}><Cart /></ProtectedRoute>
            } />

            {/* Admin routes */}
            <Route path="/admin/users" element={
              <ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>
            } />
            <Route path="/admin/products" element={
              <ProtectedRoute roles={['admin']}><AdminProducts /></ProtectedRoute>
            } />
            <Route path="/admin/orders" element={
              <ProtectedRoute roles={['admin']}><AdminOrders /></ProtectedRoute>
            } />
            <Route path="/admin/carts" element={
              <ProtectedRoute roles={['admin']}><AdminCarts /></ProtectedRoute>
            } />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
