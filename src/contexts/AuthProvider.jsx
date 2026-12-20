// AuthContext.js
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import {
  signin as apiSignin,
  signout as apiSignout,
} from "../features/auth/authService";

import api from "../utils/api";

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const authContext = useContext(AuthContext);
  if (!authContext) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return authContext;
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // This will automatically send the httpOnly refresh token cookie
        const response = await api.post("/auth/refresh");
        if (response.data.roles && response.data.roles.includes("ROLE_ADMIN")) {
          setToken(response.data.token);
          setIsAuthenticated(true);
        } else {
          // Remove auth cookies if not admin
          document.cookie = "token=; Max-Age=0; path=/;";
          document.cookie = "accessToken=; Max-Age=0; path=/;";
          document.cookie = "refreshToken=; Max-Age=0; path=/;";
          setToken(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        setToken(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    initializeAuth();
  }, []);

  // Add request interceptor to include the token in headers
  useLayoutEffect(() => {
    const authInterceptor = api.interceptors.request.use((config) => {
      if (token && !config._retry) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Cleanup interceptor on unmount
    return () => {
      api.interceptors.request.eject(authInterceptor);
    };
  }, [token]);

  // Add response interceptor to handle token refresh
  useLayoutEffect(() => {
    const refreshInterceptor = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // Check if the error is due to an expired token
        if (
          error.response?.status === 401 &&
          error.response.data.error === "Unauthorized" &&
          !originalRequest._retry
        ) {
          originalRequest._retry = true;

          try {
            // Attempt to refresh the token
            const response = await api.post("/auth/refresh");
            const newToken = response.data.token;

            // Check for ROLE_ADMIN in roles
            if (
              response.data.roles &&
              response.data.roles.includes("ROLE_ADMIN")
            ) {
              setToken(newToken);
              setIsAuthenticated(true);
              // Retry the original request with the new token
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return api(originalRequest);
            } else {
              // Remove auth cookies if not admin
              document.cookie = "token=; Max-Age=0; path=/;";
              document.cookie = "accessToken=; Max-Age=0; path=/;";
              document.cookie = "refreshToken=; Max-Age=0; path=/;";
              setToken(null);
              setIsAuthenticated(false);
              signout();
              window.location.href = "/signin";
              return Promise.reject(new Error("Unauthorized"));
            }
          } catch (refreshError) {
            signout();
            window.location.href = "/signin";
            return Promise.reject(refreshError);
          }
        }

        // Reject the error if it's not related to token expiration
        return Promise.reject(error);
      }
    );

    // Cleanup interceptor on unmount
    return () => {
      api.interceptors.response.eject(refreshInterceptor);
    };
  }, [token]);
  
  const signin = async (email, password) => {
    try {
      const response = await apiSignin(email, password);
      setToken(response.data.token);
      if (!response.data.roles.includes("ROLE_ADMIN")) {
        setIsAuthenticated(false);
      } else {
        setIsAuthenticated(true);
      }

      return response;
    } catch (err) {
      throw err;
    }
  };

  const signout = async () => {
    try {
      await apiSignout();
    } finally {
      setToken(null);
      setIsAuthenticated(false);
    }
  };
  // Provide the token, setToken, and logout function to the app
  const value = {
    token,
    setToken,
    isAuthenticated,
    signout,
    signin,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
