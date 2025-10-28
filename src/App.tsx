import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import AuthChoicePage from './pages/AuthChoicePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SuccessPage from './pages/SuccessPage';
import StorePage from './pages/StorePage';
import ProductPage from './pages/ProductPage';
import CheckoutPage from './pages/CheckoutPage';
import MainLayout from './components/MainLayout';
import { ProductProvider } from './contexts/ProductContext';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleLogin = (userData: { name: string; email: string }) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const AuthRedirect: React.FC<{ children: JSX.Element }> = ({ children }) => {
    return isAuthenticated ? <Navigate to="/loja" replace /> : children;
  };

  const ProtectedRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/auth" replace />;
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas de Autenticação */}
        <Route path="/auth" element={<AuthRedirect><AuthChoicePage /></AuthRedirect>} />
        <Route path="/login" element={<AuthRedirect><LoginPage onLogin={handleLogin} /></AuthRedirect>} />
        <Route path="/register" element={<AuthRedirect><RegisterPage /></AuthRedirect>} />
        <Route path="/register-success" element={<AuthRedirect><SuccessPage /></AuthRedirect>} />

        {/* Rotas da Loja (Protegidas) */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <ProductProvider>
                <MainLayout user={user} onLogout={handleLogout}>
                  <Outlet />
                </MainLayout>
              </ProductProvider>
            </ProtectedRoute>
          }
        >
          <Route path="loja" element={<StorePage />} />
          <Route path="produto/:id" element={<ProductPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route index element={<Navigate to="/loja" replace />} />
        </Route>
        
        <Route path="*" element={<Navigate to={isAuthenticated ? "/loja" : "/auth"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
