import { createBrowserRouter } from 'react-router-dom';
import { LandingPage } from '@/features/landing';
import { PrivacyPage, TermsPage } from '@/features/legal';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/termos',
    element: <TermsPage />,
  },
  {
    path: '/termos.html',
    element: <TermsPage />,
  },
  {
    path: '/privacidade',
    element: <PrivacyPage />,
  },
  {
    path: '/privacidade.html',
    element: <PrivacyPage />,
  },
  {
    path: '*',
    element: <LandingPage />,
  },
]);
