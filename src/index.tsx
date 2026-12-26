import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import { routeTable } from './routes';

const container = document.getElementById('root') as HTMLElement;
const app = (
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routeTable)} />
  </StrictMode>
);

// Built pages already contain their content; the development server starts empty.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
