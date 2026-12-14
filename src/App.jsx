import './App.css';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/home';
import Auth from './pages/auth';
import Admindash from './pages/admin-dashboard';
import Userdash from './pages/users-dashboard';
import {
  getDashboardPathForUser,
  getStoredToken,
  getStoredUser,
  isAdminUser
} from './utils/authStorage';

function ProtectedRoute({ children, adminOnly = false }) {
  const location = useLocation();
  const token = getStoredToken();
  const user = getStoredUser();

  if (!token || !user) {
    return (
      <Navigate
        to={adminOnly ? "/admin-login" : "/login"}
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  if (adminOnly && !isAdminUser(user)) {
    return <Navigate to="/user-dashboard" replace />;
  }

  return children;
}

function PublicAuthRoute({ children }) {
  const token = getStoredToken();
  const user = getStoredUser();

  if (token && user) {
    return <Navigate to={getDashboardPathForUser(user)} replace />;
  }

  return children;
}

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            <PublicAuthRoute>
              <Auth />
            </PublicAuthRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicAuthRoute>
              <Auth register />
            </PublicAuthRoute>
          }
        />
        <Route
          path="/admin-login"
          element={
            <PublicAuthRoute>
              <Auth adminMode />
            </PublicAuthRoute>
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute adminOnly>
              <Admindash />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute>
              <Userdash />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
