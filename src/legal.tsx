import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LegalPage from './components/LegalPage.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LegalPage />
  </StrictMode>
);
