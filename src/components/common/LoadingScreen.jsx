import React from 'react';

const LoadingScreen = ({ message = "Loading System..." }) => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
      <div className="text-xl font-semibold text-gray-700">{message}</div>
    </div>
  </div>
);

export default LoadingScreen;