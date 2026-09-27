import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthFlow = () => {
  const [view, setView] = useState('login'); // 'login' or 'register'
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    agreeTerms: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/products';

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginForm.username || !loginForm.password) {
      setError('Please provide operative identifier and security key.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await login(loginForm.username, loginForm.password);
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Login failed', err);
      setError(
        err.response?.data?.message ||
        'Authentication rejected: Invalid operative credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!registerForm.username || !registerForm.password) {
      setError('Communication vector (email) and encryption key required.');
      return;
    }
    if (registerForm.password.length < 6) {
      setError('Encryption key must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await register(registerForm.username, registerForm.password);
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Registration failed', err);
      const backendErrors = err.response?.data?.errors;
      if (backendErrors) {
        setError(Object.values(backendErrors).join(', '));
      } else {
        setError(err.response?.data?.message || 'Failed to construct operative identity.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleOAuth = () => {
    // Standard Spring Security Google OAuth2 authorization endpoint
    window.location.href = `${import.meta.env.VITE_API_URL || '/backend'}/oauth2/authorization/google`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 antialiased selection:bg-primary-fixed-dim selection:text-surface-charcoal relative overflow-hidden bg-[#0a0a0a]">
      {/* Background Radial Glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, #29a378 0%, transparent 50%)',
        }}
      ></div>

      <div className="w-full max-w-md z-10 my-12">
        {/* Toggle between views */}
        <div className="mb-6 flex justify-center space-x-4">
          <button
            type="button"
            onClick={() => {
              setView('login');
              setError(null);
            }}
            className={`font-label-caps text-xs tracking-widest uppercase transition-colors ${
              view === 'login'
                ? 'text-primary-fixed-dim border-b border-primary-fixed-dim pb-1 font-bold'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Access Session
          </button>
          <span className="text-outline-variant font-mono">|</span>
          <button
            type="button"
            onClick={() => {
              setView('register');
              setError(null);
            }}
            className={`font-label-caps text-xs tracking-widest uppercase transition-colors ${
              view === 'register'
                ? 'text-primary-fixed-dim border-b border-primary-fixed-dim pb-1 font-bold'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Construct Identity
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3.5 bg-error/15 border border-error rounded-sm flex items-center gap-2.5 text-error text-xs font-mono animate-fadeIn">
            <span className="material-symbols-outlined text-sm">error</span>
            <span>{error}</span>
          </div>
        )}

        {/* LOGIN SCREEN */}
        {view === 'login' ? (
          <div className="glass-panel p-8 sm:p-10 rounded-DEFAULT shadow-2xl relative">
            <div className="flex justify-center mb-6">
              <img
                alt="Enigma Logo"
                className="h-14 w-14 object-contain"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3YsZfjx9vNU4e_8EVPAJ5Qby2I6cUn48Cs4cokdl5hpihMYH11f42SbP9wPNl-pzR8--lwY8SbLtct9FhQbkSY5Giso5HDISHYnQ0AU5Py8K0q30T0cnQ44RCGCgnOsFx87BdjNxT8ApBBamJzWorKI9dWwHMKyN0TwpxLL5MjATphnb8m0kqHRa0S0Z1tAtvM0nUyWmneAyFflZ0o2SzedxTKt9rk59LK8IWRvDbYh7hXzXfSFOE"
              />
            </div>
            <h1 className="font-headline-md text-2xl text-primary mb-1 text-center uppercase tracking-wider">
              Access Systems
            </h1>
            <p className="font-body-md text-xs text-text-muted text-center mb-6">
              Authenticate to manage your hardware arsenal.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-on-surface-variant mb-1.5" htmlFor="username">
                  OPERATIVE IDENTIFIER (EMAIL)
                </label>
                <input
                  id="username"
                  type="text"
                  required
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  placeholder="operative@enigma.sys"
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm p-3 text-primary text-xs font-mono input-glow transition-all"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block font-mono text-xs text-on-surface-variant" htmlFor="password">
                    SECURITY KEY
                  </label>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full bg-surface-charcoal border border-border-subtle rounded-sm p-3 text-primary text-xs font-mono input-glow transition-all pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary font-label-caps text-xs uppercase py-3.5 rounded-sm flex items-center justify-center space-x-2 mt-4 shadow-[0_0_20px_rgba(144,255,0,0.25)] disabled:opacity-50"
              >
                {loading ? (
                  <span>AUTHENTICATING...</span>
                ) : (
                  <>
                    <span>Initialize Session</span>
                    <span className="material-symbols-outlined text-[16px]">login</span>
                  </>
                )}
              </button>
            </form>

            {import.meta.env.VITE_GOOGLE_OAUTH_ENABLED === 'true' && (
              <>
                <div className="mt-6 relative flex items-center justify-center">
                  <div className="absolute inset-x-0 border-t border-border-subtle"></div>
                  <span className="relative bg-[#121212] px-3 font-mono text-text-muted uppercase text-[10px]">
                    Or bypass with
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleGoogleOAuth}
                  className="w-full mt-4 bg-surface-charcoal border border-border-subtle hover:bg-surface-variant text-text-primary text-xs font-mono py-3 rounded-sm flex items-center justify-center space-x-3 transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    ></path>
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    ></path>
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    ></path>
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    ></path>
                  </svg>
                  <span>Google Protocol</span>
                </button>
              </>
            )}
          </div>
        ) : (
          /* REGISTER SCREEN */
          <div className="glass-panel p-8 sm:p-10 rounded-DEFAULT shadow-2xl relative">
            <div className="flex justify-center mb-6">
              <img
                alt="Enigma Logo"
                className="h-12 w-12 object-contain opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3YsZfjx9vNU4e_8EVPAJ5Qby2I6cUn48Cs4cokdl5hpihMYH11f42SbP9wPNl-pzR8--lwY8SbLtct9FhQbkSY5Giso5HDISHYnQ0AU5Py8K0q30T0cnQ44RCGCgnOsFx87BdjNxT8ApBBamJzWorKI9dWwHMKyN0TwpxLL5MjATphnb8m0kqHRa0S0Z1tAtvM0nUyWmneAyFflZ0o2SzedxTKt9rk59LK8IWRvDbYh7hXzXfSFOE"
              />
            </div>
            <h2 className="font-headline-md text-2xl text-primary mb-1 text-center uppercase tracking-wider">
              New Operative
            </h2>
            <p className="font-body-md text-xs text-text-muted text-center mb-6">
              Establish your verified Enigma credentials.
            </p>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block font-mono text-xs text-on-surface-variant mb-1.5" htmlFor="reg-email">
                  COMMUNICATION VECTOR (EMAIL)
                </label>
                <input
                  id="reg-email"
                  type="text"
                  required
                  value={registerForm.username}
                  onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
                  placeholder="operative@enigma.sys"
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm p-3 text-primary text-xs font-mono input-glow transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-on-surface-variant mb-1.5" htmlFor="reg-password">
                  ENCRYPTION KEY (MIN 6 CHARS)
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-surface-charcoal border border-border-subtle rounded-sm p-3 text-primary text-xs font-mono input-glow transition-all"
                />
              </div>

              <div className="flex items-start space-x-3 pt-2">
                <input
                  id="terms"
                  type="checkbox"
                  checked={registerForm.agreeTerms}
                  onChange={(e) => setRegisterForm({ ...registerForm, agreeTerms: e.target.checked })}
                  className="mt-1 bg-surface-charcoal border-border-subtle rounded-sm text-primary-fixed-dim focus:ring-0 cursor-pointer"
                />
                <label htmlFor="terms" className="font-body-md text-xs text-text-muted cursor-pointer leading-tight">
                  I acknowledge the <span className="text-primary-fixed-dim">Systems Directive</span> and <span className="text-primary-fixed-dim">Privacy Protocol</span>.
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-secondary font-label-caps text-xs uppercase py-3.5 rounded-sm flex items-center justify-center space-x-2 mt-4 disabled:opacity-50"
              >
                {loading ? (
                  <span>CONSTRUCTING...</span>
                ) : (
                  <>
                    <span>Construct Identity</span>
                    <span className="material-symbols-outlined text-[16px]">person_add</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthFlow;
