import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }
    // Em um app real, você enviaria os dados para a API aqui
    navigate('/register-success', { state: { name: formData.name } });
  };

  return (
    <AuthLayout title="Criar Conta">
      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField
          label="Nome Completo"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Digite seu nome"
          icon={<User className="w-5 h-5" />}
        />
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
        <InputField
          label="Confirmar Senha"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          placeholder="••••••••"
          icon={<Lock className="w-5 h-5" />}
        />
        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 shadow-lg hover:shadow-xl"
        >
          Criar Conta
        </button>
        <p className="text-center text-sm text-gray-600">
          Já tem uma conta?{' '}
          <Link to="/login" className="font-semibold text-black hover:underline">
            Faça login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
