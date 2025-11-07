import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem('adminAuthenticated');
    const loginTime = sessionStorage.getItem('adminLoginTime');
    
    // Check if authenticated
    if (!isAuthenticated) {
      navigate('/admin/login');
      return;
    }

    // Check if session has expired (24 hours)
    if (loginTime) {
      const currentTime = new Date().getTime();
      const timeDiff = currentTime - parseInt(loginTime);
      const hoursDiff = timeDiff / (1000 * 60 * 60);
      
      if (hoursDiff > 24) {
        // Session expired
        sessionStorage.removeItem('adminAuthenticated');
        sessionStorage.removeItem('adminLoginTime');
        navigate('/admin/login');
        return;
      }
    }
  }, [navigate]);

  const isAuthenticated = sessionStorage.getItem('adminAuthenticated');
  
  if (!isAuthenticated) {
    return null;
  }

  return children;
}

export default ProtectedRoute;
