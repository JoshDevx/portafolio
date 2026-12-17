import { useEffect } from 'react';
import { usePath } from './lib/router.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

const HOME_TITLE = document.title;

/** Rutas de la aplicación y título de cada página. */
const ROUTES = {
  '/': { page: HomePage, title: HOME_TITLE },
  '/login': { page: LoginPage, title: 'Iniciar sesión | Valentino Mendoza' },
  '/registro': { page: RegisterPage, title: 'Crear cuenta | Valentino Mendoza' },
  '/admin': { page: AdminPage, title: 'Panel de proyectos | Valentino Mendoza' },
};

const NOT_FOUND = { page: NotFoundPage, title: 'Página no encontrada | Valentino Mendoza' };

export default function App() {
  // Quita la barra final para que "/admin/" y "/admin" sean la misma ruta
  const path = usePath().replace(/\/+$/, '') || '/';
  const route = ROUTES[path] ?? NOT_FOUND;
  const Page = route.page;

  useEffect(() => {
    document.title = route.title;
  }, [route.title]);

  return <Page />;
}
