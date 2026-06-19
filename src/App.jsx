import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BookShipment from './pages/BookShipment';
import TrackPackage from './pages/TrackPackage';
import ShipmentDetail from './pages/ShipmentDetail';
import History from './pages/History';
import CourierView from './pages/CourierView';
import AdminPanel from './pages/AdminPanel';
import B2BPortal from './pages/B2BPortal';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

function PrivateRoute({ children }) {
  const { token } = useAuthStore();
  return token ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { user } = useAuthStore();
  return user?.role === 'admin' ? children : <Navigate to="/dashboard" replace />;
}

function CourierRoute({ children }) {
  const { user } = useAuthStore();
  return user?.role === 'courier' ? children : <Navigate to="/dashboard" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#112040',
            color: '#ffffff',
            border: '1px solid rgba(26,111,212,0.4)',
            borderRadius: '10px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
          },
          success: {
            iconTheme: {
              primary: '#00C853',
              secondary: '#060F1E',
            },
          },
          error: {
            iconTheme: {
              primary: '#FF3B30',
              secondary: '#060F1E',
            },
          },
        }}
      />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/track" element={<TrackPackage />} />
        <Route path="/track/:code" element={<TrackPackage />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/book"
          element={
            <PrivateRoute>
              <BookShipment />
            </PrivateRoute>
          }
        />

        <Route
          path="/history"
          element={
            <PrivateRoute>
              <History />
            </PrivateRoute>
          }
        />

        <Route
          path="/shipment/:id"
          element={
            <PrivateRoute>
              <ShipmentDetail />
            </PrivateRoute>
          }
        />

        <Route
          path="/b2b"
          element={
            <PrivateRoute>
              <B2BPortal />
            </PrivateRoute>
          }
        />

        {/* Courier Routes */}
        <Route
          path="/courier"
          element={
            <CourierRoute>
              <CourierView />
            </CourierRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPanel />
            </AdminRoute>
          }
        />

        {/* 404 Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}