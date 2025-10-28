import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { ArrowRight, UserPlus } from 'lucide-react';

const AuthChoicePage: React.FC = () => {
  return (
    <AuthLayout title="Bem-vindo(a)">
      <div className="space-y-5">
        <p className="text-center text-gray-600">
          Faça login para continuar ou crie uma nova conta.
        </p>
        <Link to="/login">
          <button className="w-full flex items-center justify-center bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 shadow-lg hover:shadow-xl">
            Entrar na minha conta
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </Link>
        <Link to="/register">
          <button className="w-full flex items-center justify-center bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200">
            <UserPlus className="w-5 h-5 mr-2" />
            Criar nova conta
          </button>
        </Link>
      </div>
    </AuthLayout>
  );
};

export default AuthChoicePage;
