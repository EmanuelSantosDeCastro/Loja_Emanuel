import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ChevronLeft } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, products } = useProducts();
  
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-10">
        <h2 className="text-2xl font-bold text-white">Produto não encontrado</h2>
        <p className="text-gray-300 mt-2">O produto que você está procurando não existe ou foi removido.</p>
        <Link
          to="/loja"
          className="mt-6 inline-flex items-center px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 mr-2" />
          Voltar para a Loja
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link to="/loja" className="inline-flex items-center text-gray-300 hover:text-white font-medium transition-colors">
            <ChevronLeft className="w-5 h-5 mr-1" />
            Voltar para a loja
        </Link>
      </div>
      <div className="bg-white p-8 rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="w-full">
            <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-auto object-cover rounded-xl"
            />
        </div>
        <div className="flex flex-col justify-center">
          <span className="px-3 py-1 bg-gray-100 text-gray-800 text-xs font-semibold rounded-full self-start mb-3">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">{product.rating.toFixed(1)} de 5 estrelas</span>
          </div>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <div className="mb-6">
            <span className="text-4xl font-bold text-gray-900">R$ {product.price.toFixed(2)}</span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
