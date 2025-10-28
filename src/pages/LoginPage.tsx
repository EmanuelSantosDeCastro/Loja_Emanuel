import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';

interface LoginPageProps {
  onLogin: (userData: { name: string; email: string }) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Em um app real, você validaria o login aqui
    onLogin({ name: 'Usuário', email: formData.email });
  };

  return (
    <AuthLayout title="Fazer Login">
      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField
          label="E-mail"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="seu@email.com"
          icon={<Mail className="w-5 h-5" />}
        />
        <InputField
          label="Senha"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
          placeholder="••••••••"
          icon={<Lock className="w-5 h-5" />}
        />
        <div className="text-right">
          <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">
            Esqueceu sua senha?
          </a>
        </div>
        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          Entrar
        </button>
        <p className="text-center text-sm text-gray-600">
          Não tem uma conta?{' '}
          <Link to="/register" className="font-semibold text-black hover:underline">
            Registre-se
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
