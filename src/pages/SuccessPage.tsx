import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const SuccessPage: React.FC = () => {
  const location = useLocation();
  const name = location.state?.name || 'Usuário';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black bg-[length:200%_200%] animate-move-gradient flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-6 text-center"
      >
        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Sucesso!</h2>
        <p className="text-gray-600 text-lg">Conta registrada com sucesso!</p>
        <p className="text-gray-500">
          Bem-vindo(a), <span className="font-semibold">{name}</span>!
        </p>
        <Link to="/login">
          <button className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200">
            Fazer Login
          </button>
        </Link>
      </motion.div>
    </div>
  );
};

export default SuccessPage;
