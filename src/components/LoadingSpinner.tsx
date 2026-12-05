import React from 'react';
import { RefreshCw } from 'lucide-react';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-4">
    <RefreshCw className="w-6 h-6 animate-spin text-brand-600" />
    <span className="ml-2 text-sm text-slate-600">Loading...</span>
  </div>
);

export default LoadingSpinner;
