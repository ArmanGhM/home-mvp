import '@fontsource-variable/geist';
import '@fontsource-variable/vazirmatn';
import { StrictMode, startTransition } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import './shared/styles/index.css';

startTransition(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
