import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black bg-[length:200%_200%] animate-move-gradient flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-gray-900 to-gray-700 p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white p-3 rounded-full">
                <ShoppingBag className="w-8 h-8 text-gray-900" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white">{title}</h1>
            <p className="text-gray-300 mt-2">Sua loja de confiança</p>
          </div>
          <div className="p-8">{children}</div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthLayout;
