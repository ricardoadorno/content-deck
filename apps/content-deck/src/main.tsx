import { createRoot } from 'react-dom/client';
import { App } from './app/App.tsx';
import '@human-infrastructure/ui/styles.css';
import './app/app.css';
createRoot(document.getElementById('root')!).render(<App/>);
