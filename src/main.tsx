import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register official UTEC typography from public/fonts respecting Vite BASE_URL
const baseUrl = import.meta.env.BASE_URL || '/';
const fontStyle = document.createElement('style');
fontStyle.textContent = `
  @font-face {
    font-family: 'UTECtxt';
    src: url('${baseUrl}fonts/UTECtxt_Light.ttf') format('truetype');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'UTECtxt';
    src: url('${baseUrl}fonts/UTECtxt_Roman.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'UTECtxt';
    src: url('${baseUrl}fonts/UTECtxt_Heavy.ttf') format('truetype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'UTECtxt';
    src: url('${baseUrl}fonts/UTECtxt_Black.ttf') format('truetype');
    font-weight: 900;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'UTECBrand';
    src: url('${baseUrl}fonts/utec_liviana_3.0.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'UTECBrand';
    src: url('${baseUrl}fonts/utec_gruesa_3.0.ttf') format('truetype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
`;
document.head.appendChild(fontStyle);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
