import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { createClient } from './services';
import { worker } from './mocks/browser';
import './styles.css';

const root = createRoot(document.getElementById('root'));

// El catálogo se carga cuando MSW ya está listo.
worker.start({
  serviceWorker: { url: new URL('mockServiceWorker.js', document.baseURI).href },
  onUnhandledRequest: 'bypass',
}).then(() => {
  root.render(<HashRouter><App client={createClient()} /></HashRouter>);
}).catch(() => {
  root.render(<main><p role="alert">No se pudo iniciar el servicio de datos. Recarga la página.</p></main>);
});
