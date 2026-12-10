// Configuracion para desarrollo
// Las peticiones a /api las redirige proxy.conf.json al backend en http://localhost:8081
export const environment = {
  production: false,
  apiUrl: '/api',
};
