import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Register lightweight offline service worker for instant launch & updates on mobile
registerSW({immediate: true});

createRoot(document.getElementById('root')!).render(<App />);
