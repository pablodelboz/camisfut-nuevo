# CamisFut - Frontend

Tienda online de camisetas de fútbol hecha con Angular 22.
Consume la API REST del backend de CamisFut (Spring Boot + PostgreSQL).

## Requisitos

- Node.js 20 o superior
- Backend de CamisFut arrancado en http://localhost:8081

## Instalación y arranque

1. Instalar las dependencias:

   npm install

2. Arrancar el servidor de desarrollo:

   npm start

3. Abrir http://localhost:4200

Las peticiones a /api se redirigen al backend con proxy.conf.json, así que no hace falta configurar CORS.
La URL de la API está en src/environments.

## Usuarios y roles

- Sin sesión: puede ver el catálogo, buscar, filtrar y añadir al carrito.
- Cliente: además puede hacer pedidos, ver sus pedidos y valorar camisetas.
- Administrador: además puede crear, editar y borrar camisetas y gestionar el estado de los pedidos.

El registro crea usuarios con rol "cliente". Para tener un administrador hay que cambiar el rol en la base de datos:

UPDATE camisfut.usuarios SET rol = 'admin' WHERE email = 'admin@camisfut.com';

## Funcionalidades

- Catálogo con buscador, filtro por categorías, ordenación y paginación
- Ficha de cada camiseta con sus valoraciones
- Carrito guardado en el navegador (localStorage)
- Registro e inicio de sesión con token JWT
- Finalizar pedido y ver mis pedidos
- Panel de administración de camisetas (crear, editar, borrar)
- Tablero de pedidos que se actualiza automáticamente cada 10 segundos

## Estructura

- models: interfaces con los datos de la API y clases (Carrito, UsuarioSesion, Cliente, Administrador)
- services: peticiones a la API y lógica del carrito y la sesión
- pages: páginas de la aplicación
- components: barra de navegación y tarjeta de producto reutilizable
- guards: protegen las rutas según la sesión y el rol
- interceptors: añaden el token a las peticiones y cierran la sesión si caduca
- utils: funciones propias documentadas con JSDoc
- environments: URL de la API para desarrollo y producción
