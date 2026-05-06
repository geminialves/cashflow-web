import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, ArrowRight, TrendingUp, CheckCircle2, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';

type AuthMode = 'login' | 'signup' | 'forgot-password' | 'success';

interface AuthPageProps {
  onLogin: (user: any) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      if (mode === 'forgot-password') {
        setMode('success');
      } else {
        onLogin({ email, name: 'Gemini Alves' });
      }
    }, 1500);
  };

  const renderLoginForm = () => (
    <motion.div
      key="login"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-black text-brand-primary tracking-tighter uppercase">Bem-vindo de volta</h2>
        <p className="text-brand-secondary font-medium text-sm">Acesse sua conta para gerenciar suas finanças.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary ml-1">E-mail</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-brand-accent/20"
              placeholder="exemplo@email.com"
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center px-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary">Senha</label>
            <button 
              type="button"
              onClick={() => setMode('forgot-password')}
              className="text-[10px] font-black uppercase tracking-widest text-brand-accent hover:underline"
            >
              Esqueceu?
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
            <input 
              required
              type="password" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-brand-accent/20"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button 
          disabled={isLoading}
          type="submit"
          className="w-full bg-brand-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-black/10 hover:shadow-black/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              Entrar <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      <div className="text-center pt-4">
        <p className="text-sm text-brand-secondary font-medium">
          Não tem uma conta?{' '}
          <button 
            onClick={() => setMode('signup')}
            className="text-brand-primary font-black uppercase tracking-widest text-[10px] hover:underline"
          >
            Cadastre-se grátis
          </button>
        </p>
      </div>
    </motion.div>
  );

  const renderSignupForm = () => (
    <motion.div
      key="signup"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-black text-brand-primary tracking-tighter uppercase">Criar conta</h2>
        <p className="text-brand-secondary font-medium text-sm">Junte-se a milhares de pessoas que controlam seu futuro.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary ml-1">Nome Completo</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
            <input 
              required
              type="text" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-brand-accent/20"
              placeholder="Seu Nome"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary ml-1">E-mail</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
            <input 
              required
              type="email" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-brand-accent/20"
              placeholder="exemplo@email.com"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary ml-1">Senha</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
            <input 
              required
              type="password" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-brand-accent/20"
              placeholder="Crie uma senha forte"
            />
          </div>
        </div>

        <button 
          disabled={isLoading}
          type="submit"
          className="w-full bg-brand-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-black/10 hover:shadow-black/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            'Começar agora'
          )}
        </button>
      </form>

      <div className="text-center pt-4">
        <p className="text-sm text-brand-secondary font-medium">
          Já tem uma conta?{' '}
          <button 
            onClick={() => setMode('login')}
            className="text-brand-primary font-black uppercase tracking-widest text-[10px] hover:underline"
          >
            Fazer Login
          </button>
        </p>
      </div>
    </motion.div>
  );

  const renderForgotPassword = () => (
    <motion.div
      key="forgot"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <button 
        onClick={() => setMode('login')}
        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary hover:text-brand-primary transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Voltar ao Login
      </button>

      <div className="space-y-2">
        <h2 className="text-3xl font-black text-brand-primary tracking-tighter uppercase">Recuperar Senha</h2>
        <p className="text-brand-secondary font-medium text-sm">Enviaremos um link de recuperação para o seu e-mail.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase tracking-widest text-brand-secondary ml-1">E-mail Cadastrado</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-secondary" />
            <input 
              required
              type="email" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-brand-accent/20"
              placeholder="exemplo@email.com"
            />
          </div>
        </div>

        <button 
          disabled={isLoading}
          type="submit"
          className="w-full bg-brand-primary text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-black/10 hover:shadow-black/20 hover:-translate-y-0.5 transition-all"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            'Enviar link'
          )}
        </button>
      </form>
    </motion.div>
  );

  const renderSuccess = () => (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-6 py-8"
    >
      <div className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle2 className="w-10 h-10 text-brand-accent" />
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-black text-brand-primary uppercase tracking-tight">E-mail Enviado!</h2>
        <p className="text-brand-secondary font-medium text-sm px-4">Verifique sua pasta de entrada para redefinir sua senha.</p>
      </div>
      <button 
        onClick={() => setMode('login')}
        className="text-brand-primary font-black uppercase tracking-widest text-[10px] hover:underline"
      >
        Voltar para Login
      </button>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      {/* Visual Section */}
      <div className="hidden lg:flex w-1/2 bg-brand-primary relative overflow-hidden items-center justify-center">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/10 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/5 rounded-full -ml-16 -mb-16 blur-2xl" />
        
        <div className="relative z-10 p-20 space-y-8 max-w-xl text-center">
          <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-md">
            <TrendingUp className="w-10 h-10 text-brand-accent" />
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl font-black text-white tracking-tighter uppercase leading-[0.9]">
              Domine seu <br/> <span className="text-brand-accent">Futuro</span> Financeiro
            </h1>
            <p className="text-white/40 font-medium text-lg italic">"A melhor forma de prever o futuro é planejando-o hoje."</p>
          </div>
          <div className="flex justify-center gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-2 h-2 rounded-full bg-white/20" />
            ))}
          </div>
        </div>
      </div>

      {/* Auth Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 relative">
        <div className="w-full max-w-md">
          <div className="mb-12 flex items-center gap-3 lg:hidden">
            <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center">
              <TrendingUp className="text-brand-accent w-6 h-6" />
            </div>
            <span className="text-xl font-black tracking-tight text-brand-primary">Cashflow</span>
          </div>

          <AnimatePresence mode="wait">
            {mode === 'login' && renderLoginForm()}
            {mode === 'signup' && renderSignupForm()}
            {mode === 'forgot-password' && renderForgotPassword()}
            {mode === 'success' && renderSuccess()}
          </AnimatePresence>
        </div>
        
        <div className="absolute bottom-8 left-0 right-0 text-center px-4">
          <p className="text-[9px] font-black uppercase tracking-[0.5em] text-gray-300">© 2025 Cashflow • Sua inteligência financeira</p>
        </div>
      </div>
    </div>
  );
};
