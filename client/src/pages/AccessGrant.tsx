import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { useAccess } from '@/context/AccessContext';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';

export default function AccessGrant() {
  const params = useParams<{ token: string }>();
  const [, setLocation] = useLocation();
  const { grantAccess } = useAccess();
  const [status, setStatus] = useState<'validating' | 'success' | 'error'>('validating');

  useEffect(() => {
    const token = params.token;
    
    if (!token || token.length < 8) {
      setStatus('error');
      return;
    }

    setTimeout(() => {
      grantAccess(token);
      setStatus('success');
      
      setTimeout(() => {
        setLocation('/internal');
      }, 1500);
    }, 1000);
  }, [params.token, grantAccess, setLocation]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {status === 'validating' && (
          <>
            <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">Validating Access</h1>
            <p className="text-white/60">Please wait while we verify your access token...</p>
          </>
        )}
        
        {status === 'success' && (
          <>
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">Access Granted</h1>
            <p className="text-white/60">Redirecting to internal materials...</p>
          </>
        )}
        
        {status === 'error' && (
          <>
            <XCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">Invalid Token</h1>
            <p className="text-white/60 mb-6">The access token provided is invalid or expired.</p>
            <a 
              href="/apply" 
              className="inline-block bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-md"
            >
              Request Access
            </a>
          </>
        )}
      </div>
    </div>
  );
}
