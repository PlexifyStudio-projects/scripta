import '@fontsource-variable/mona-sans/wdth.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/App';
import { startMotion } from '@/utils/motion';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import '@/styles/main.scss';

startMotion();

const container = document.getElementById('root');
if (!container) throw new Error('Falta el elemento #root en index.html');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
