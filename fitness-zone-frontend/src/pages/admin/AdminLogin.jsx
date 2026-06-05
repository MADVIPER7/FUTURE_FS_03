import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in as admin
  useEffect(() => {
    if (user?.role === 'admin') {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err || 'Invalid admin credentials');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gymGray-900 px-4 relative">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gymRed/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gymRed/5 rounded-full blur-3xl -z-10"></div>

      <div className="glass-card w-full max-w-md p-8 border border-gymGray-700/60 shadow-2xl relative">
        <div className="text-center mb-8">
          <div className="mx-auto h-12 w-12 rounded-lg bg-gymRed/10 text-gymRed flex items-center justify-center mb-4">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Admin Portal</h2>
          <p className="text-gray-400 text-xs mt-1">Access the Fitness Zone Gym management console</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-gymRed/10 border border-gymRed/20 text-gymRed rounded-lg flex items-center gap-2.5 text-sm">
            <AlertTriangle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-xs font-semibold uppercase text-gray-400 mb-1.5 tracking-wider">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-500" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@fitnesszone.com"
                className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gymRed text-sm transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold uppercase text-gray-400 mb-1.5 tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-500" />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gymGray-900 border border-gymGray-750 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-gymRed text-sm transition-colors"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
          >
            {submitting ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gymGray-800 pt-6">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">
            Default credentials: admin@fitnesszone.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
// 
