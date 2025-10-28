import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';
import { Link } from 'react-router-dom';

const StorePage: React.FC = () => {
  const { addToCart, products } = useProducts();
  const categories = ['Todos', 'Calçados', 'Roupas', 'Acessórios', 'Bolsas'];
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredProducts = activeCategory === 'Todos'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-8 md:p-12 mb-8 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          As Melhores Ofertas
        </h1>
        <p className="text-gray-300 text-lg mb-6">
          Confira nossas novidades e promoções especiais para você.
        </p>
        <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Ver Ofertas
        </button>
      </section>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">Categorias</h2>
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeCategory === category
                  ? 'bg-white text-black border-2 border-white'
                  : 'bg-gray-800 border-2 border-gray-700 text-gray-300 hover:border-white hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-6">
          Produtos em Destaque
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Link
              to={`/produto/${product.id}`}
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group flex flex-col"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors">
                  <Heart className="w-5 h-5 text-gray-700" />
                </button>
                <span className="absolute top-3 left-3 px-3 py-1 bg-black text-white text-xs font-semibold rounded-full">
                  {product.category}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex-grow">
                  {product.name}
                </h3>
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm text-gray-600">
                      {product.rating}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-bold text-gray-900">
                    R$ {product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product);
                    }}
                    className="px-4 py-2 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors relative z-10"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StorePage;
