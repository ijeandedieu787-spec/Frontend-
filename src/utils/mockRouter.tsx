import React from 'react';

// Temporary mock components to bypass router dependency issues
export const MockRouter: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};

export const MockRoutes: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};

export const MockRoute: React.FC<{ children: React.ReactNode; path?: string }> = ({ children }) => {
  return <>{children}</>;
};

export const MockNavigate: React.FC<{ to: string; replace?: boolean }> = () => {
  return <div>Navigation placeholder</div>;
};

export const MockBrowserRouter: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};
