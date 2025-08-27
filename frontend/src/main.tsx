import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { Provider } from 'react-redux';
import store from './store/index.ts';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <Suspense fallback={'...loading'}>
            <Provider store={store}>
                <App />
            </Provider>
        </Suspense>
    </StrictMode>
);