import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';
import { Product } from '../contexts/ProductContext';
import CartSidebar from './CartSidebar';

interface MainLayoutProps {
  children: React.ReactNode;
  user: { name: string; email: string } | null;
  onLogout: () => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children, user, onLogout }) => {
  const { products, cartTotalItems } = useProducts();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filtered);
  }, [searchQuery, products]);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchNavigation = (id: number) => {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearchFocused(false);
    setMobileMenuOpen(false);
    navigate(`/produto/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black bg-[length:200%_200%] animate-move-gradient flex flex-col">
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <header 
        className={`sticky z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? 'top-4 mx-4 rounded-2xl shadow-xl bg-white/90 backdrop-blur-sm'
            : 'top-0 rounded-none bg-white shadow-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/loja" className="flex items-center space-x-3">
              <div className="bg-black p-2 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Loja Online</span>
            </Link>

            <div className="hidden md:flex flex-1 max-w-md mx-8" ref={searchContainerRef}>
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Buscar produtos..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none bg-transparent"
                />
                {isSearchFocused && searchResults.length > 0 && (
                  <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-80 overflow-y-auto">
                    <ul>
                      {searchResults.map(product => (
                        <li key={product.id}>
                          <button
                            onClick={() => handleSearchNavigation(product.id)}
                            className="w-full text-left flex items-center p-3 hover:bg-gray-100 transition-colors"
                          >
                            <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded-md mr-3" />
                            <div className="flex-1">
                                <p className="font-semibold text-gray-800 text-sm">{product.name}</p>
                                <p className="text-gray-600 text-xs">R$ {product.price.toFixed(2)}</p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-gray-700">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">{user?.name}</span>
              </div>

              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {cartTotalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartTotalItems}
                  </span>
                )}
              </button>

              <button
                onClick={onLogout}
                className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Sair</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4 border-t" ref={searchContainerRef}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  placeholder="Buscar produtos..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 outline-none bg-transparent"
                />
                 {isSearchFocused && searchResults.length > 0 && (
                  <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                    <ul>
                      {searchResults.map(product => (
                        <li key={product.id}>
                          <button
                            onClick={() => handleSearchNavigation(product.id)}
                            className="w-full text-left flex items-center p-3 hover:bg-gray-100 transition-colors"
                          >
                            <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded-md mr-3" />
                            <div className="flex-1">
                                <p className="font-semibold text-gray-800 text-sm">{product.name}</p>
                                <p className="text-gray-600 text-xs">R$ {product.price.toFixed(2)}</p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Olá, <span className="font-semibold">{user?.name}</span></span>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sair</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ShoppingBag className="w-6 h-6" />
                <span className="text-xl font-bold">Loja Online</span>
              </div>
              <p className="text-gray-400 text-sm">Sua loja de confiança com os melhores produtos e preços.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Categorias</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Calçados</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Roupas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Acessórios</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bolsas</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Atendimento</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trocas e Devoluções</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Rastreamento</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Institucional</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            © 2025 Loja Online. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
