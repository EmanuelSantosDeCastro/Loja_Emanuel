import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

const productsData: Product[] = [
    {
      id: 1,
      name: 'Tênis Esportivo Premium',
      price: 299.90,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
      category: 'Calçados',
      rating: 4.5,
      description: 'Conforto e estilo para suas atividades físicas. Material respirável e sola com amortecimento de impacto.'
    },
    {
      id: 2,
      name: 'Relógio Clássico',
      price: 599.90,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      category: 'Acessórios',
      rating: 5.0,
      description: 'Design elegante em aço inoxidável, perfeito para qualquer ocasião. Resistente à água e com vidro de safira.'
    },
    {
      id: 3,
      name: 'Mochila Executiva',
      price: 199.90,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
      category: 'Bolsas',
      rating: 4.8,
      description: 'Espaçosa e durável, com compartimento para notebook e múltiplos bolsos organizadores. Ideal para o dia a dia.'
    },
    {
      id: 4,
      name: 'Óculos de Sol',
      price: 349.90,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop',
      category: 'Acessórios',
      rating: 4.7,
      description: 'Proteção UV400 e design moderno. Lentes polarizadas para uma visão clara e sem reflexos.'
    },
    {
      id: 5,
      name: 'Jaqueta de Couro',
      price: 799.90,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop',
      category: 'Roupas',
      rating: 4.9,
      description: 'Couro legítimo com acabamento premium. Um item essencial e atemporal para o seu guarda-roupa.'
    },
    {
      id: 6,
      name: 'Carteira Premium',
      price: 149.90,
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop',
      category: 'Acessórios',
      rating: 4.6,
      description: 'Compacta e funcional, feita em couro de alta qualidade. Diversos compartimentos para cartões e dinheiro.'
    },
];

interface ProductContextType {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotalItems: number;
  cartTotalPrice: number;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const products = productsData;

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };
  
  const clearCart = () => {
    setCart([]);
  };

  const cartTotalItems = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const cartTotalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [cart]);

  const value = { 
    products, 
    cart, 
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotalItems,
    cartTotalPrice 
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
