// PrivateRoute.jsx
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthProvider';

const PrivateRoute = () => {
    // Correct hook usage inside component
    const { isAuthenticated, loading } = useAuth();
  
    if (loading) return <div>Loading...</div>;
    return isAuthenticated ? <Outlet/> : <Navigate to="/signin" replace />;
  };
  
  export default PrivateRoute;