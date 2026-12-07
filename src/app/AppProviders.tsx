import React from 'react';

interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Provedores globais da aplicação.
 * Preparado para receber QueryClientProvider, AuthProvider e demais contextos.
 */
export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return <>{children}</>;
};
