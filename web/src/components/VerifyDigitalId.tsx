import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface VerificationResult {
  valid: boolean;
  user?: {
    id: string;
    name: string;
    kyc: {
      nationality: string;
      passportNumber?: string;
      aadhaar?: string;
    };
  };
  tx?: string;
  expiresAt?: string;
  reason?: string;
}

export default function VerifyDigitalId() {
  const { token } = useAuth();
  const [qrPayload, setQrPayload] = useState('');
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!qrPayload.trim()) {
      alert('Please enter QR payload');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/authority/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ qrPayload }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Verification error:', error);
      setResult({ valid: false, reason: 'Network error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Verify Digital ID</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            QR Payload (JSON string)
          </label>
          <textarea
            value={qrPayload}
            onChange={(e) => setQrPayload(e.target.value)}
            placeholder='{"userId":"...","tx":"0x...","exp":1234567890}'
            className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
          />
        </div>

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Verifying...' : 'Verify ID'}
        </button>

        {result && (
          <div className={`p-4 rounded-md ${result.valid ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <div className={`font-semibold ${result.valid ? 'text-green-800' : 'text-red-800'}`}>
              {result.valid ? '✓ Valid ID' : '✗ Invalid ID'}
            </div>
            {result.reason && (
              <div className="text-sm text-red-600 mt-1">Reason: {result.reason}</div>
            )}
            {result.user && (
              <div className="mt-2 text-sm text-slate-700">
                <div><strong>Name:</strong> {result.user.name}</div>
                <div><strong>Nationality:</strong> {result.user.kyc.nationality}</div>
                {result.user.kyc.passportNumber && (
                  <div><strong>Passport:</strong> {result.user.kyc.passportNumber}</div>
                )}
                {result.user.kyc.aadhaar && (
                  <div><strong>Aadhaar:</strong> {result.user.kyc.aadhaar}</div>
                )}
              </div>
            )}
            {result.tx && (
              <div className="mt-2 text-xs text-slate-500">
                <strong>Transaction:</strong> {result.tx}
              </div>
            )}
            {result.expiresAt && (
              <div className="mt-1 text-xs text-slate-500">
                <strong>Expires:</strong> {new Date(result.expiresAt).toLocaleString()}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
