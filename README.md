# Contador React con TypeScript

Aplicación web desarrollada con React, TypeScript y Vite para practicar los conceptos básicos de componentes, props y estado.

## Funcionalidades

- Incrementar y disminuir un contador mediante botones.
- Demostrar el uso de `useState` en un componente funcional.
- Mostrar información recibida desde un componente padre mediante props.
- Mostrar teoría y ejemplos sobre componentes de React.
- Navegación y pie de página básicos.
- Diseño con Bootstrap.

## Tecnologías

- React 19
- TypeScript
- Vite
- Bootstrap 5
- ESLint

## Requisitos previos

- Node.js 20 o superior
- npm o pnpm

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/rollingcodeschool/contadorTS-c29
cd contadorTS-c29
```

2. Instala las dependencias:

Con npm:

```bash
npm install
```

Con pnpm:

```bash
pnpm install
```

## Ejecución

Con npm:

```bash
npm run dev
```

Con pnpm:

```bash
pnpm dev
```

Luego abre la dirección mostrada por Vite, normalmente `http://localhost:5173`.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Compila la aplicación y verifica TypeScript. |
| `npm run lint` | Ejecuta ESLint sobre el proyecto. |
| `npm run preview` | Previsualiza la compilación de producción. |

Si usas pnpm, reemplaza `npm run` por `pnpm`, por ejemplo: `pnpm build`.

## Estructura del proyecto

```text
07-contadorTS/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Contador.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   └── Teoria.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Conceptos practicados

- Creación de componentes funcionales.
- Uso de `useState` para administrar el estado del contador.
- Paso de datos con props desde `App` hacia `Teoria`.
- Manejo de eventos con `onClick`.
- Tipado de componentes y propiedades con interfaces de TypeScript.
- Composición de componentes en `App`.

## Autor

- Emilse Arias