import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OAuthSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loginWithToken } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      try {
        loginWithToken(token);
        navigate('/products', { replace: true });
      } catch (e) {
        console.error('Failed to parse OAuth token', e);
        navigate('/auth', { replace: true });
      }
    } else {
      navigate('/auth', { replace: true });
    }
  }, [searchParams, loginWithToken, navigate]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-primary-fixed-dim border-t-transparent rounded-full animate-spin"></div>
        <p className="font-mono text-xs text-text-muted uppercase tracking-widest">
          Establishing Google OAuth2 Protocol Session...
        </p>
      </div>
    </div>
  );
};

export default OAuthSuccess;
