import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function DemoAuthButtons() {
  const { user, login, logout, isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return (
      <div className="flex items-center gap-3">
        <div className="text-sm text-slate-600">
          Logged in as <span className="font-semibold text-slate-900">{user?.name}</span>
          <span className="ml-1 rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-800">
            {user?.role}
          </span>
        </div>
        <button
          onClick={logout}
          className="rounded-md bg-red-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-600 active:scale-95"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => login('tourist')}
        className="rounded-md bg-blue-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-blue-600 active:scale-95"
      >
        Demo Tourist
      </button>
      <button
        onClick={() => login('authority')}
        className="rounded-md bg-green-500 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-green-600 active:scale-95"
      >
        Demo Authority
      </button>
    </div>
  );
}
