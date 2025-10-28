import React from 'react';
import { useProducts } from '../contexts/ProductContext';
import { Link } from 'react-router-dom';
import { Lock, CreditCard } from 'lucide-react';

const CheckoutPage: React.FC = () => {
  const { cart, cartTotalPrice, cartTotalItems } = useProducts();

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Seu carrinho está vazio</h1>
        <p className="text-gray-300 mb-6">Você precisa adicionar itens ao carrinho antes de finalizar a compra.</p>
        <Link to="/loja" className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
          Voltar para a Loja
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Finalizar Compra</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Lado Esquerdo: Formulário de Pagamento */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Informações de Pagamento</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Número do Cartão</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"/>
                <input type="text" placeholder="•••• •••• •••• ••••" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"/>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Validade</label>
                <input type="text" placeholder="MM/AA" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">CVC</label>
                <input type="text" placeholder="•••" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"/>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nome no Cartão</label>
              <input type="text" placeholder="Nome completo" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"/>
            </div>
            <button type="submit" className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg flex items-center justify-center">
              <Lock className="w-4 h-4 mr-2"/>
              Pagar R$ {cartTotalPrice.toFixed(2)}
            </button>
          </form>
        </div>

        {/* Lado Direito: Resumo do Pedido */}
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Resumo do Pedido</h2>
            <div className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
                {cart.map(item => (
                    <div key={item.product.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded-lg"/>
                            <div>
                                <p className="font-semibold text-gray-800">{item.product.name}</p>
                                <p className="text-sm text-gray-500">Qtd: {item.quantity}</p>
                            </div>
                        </div>
                        <p className="font-semibold text-gray-900">R$ {(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                ))}
                <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-gray-600">
                        <span>Subtotal ({cartTotalItems} {cartTotalItems > 1 ? 'itens' : 'item'})</span>
                        <span>R$ {cartTotalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Frete</span>
                        <span className="text-green-600 font-semibold">Grátis</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-gray-900 pt-2">
                        <span>Total</span>
                        <span>R$ {cartTotalPrice.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
