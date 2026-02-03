# Prueba Técnica Frontend

Aplicación web desarrollada con Vue 3, TypeScript, Vite, Pinia y Vue Router para visualizar artículos.

## Requisitos Previos

- Node.js (versión 18 o superior)
- npm o yarn

## Configuración

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Crear el archivo .env

Crea un archivo `.env` en la raíz del proyecto con la siguiente configuración:

```env
VITE_API_URL=https://api.example.com
```

> **Nota:** Seguir la estructura del archivo .env.example.

## Ejecutar el Proyecto

### Modo Desarrollo

```bash
npm run dev
```

El proyecto se ejecutará en `http://localhost:5173`

### Compilar para Producción

```bash
npm run build
```

### Vista Previa de Producción

```bash
npm run preview
```

## Estructura del Proyecto

- `/src/view` - Vistas de la aplicación
- `/src/components` - Componentes reutilizables
- `/src/store` - Estado global con Pinia
- `/src/router` - Configuración de rutas
- `/src/interfaces` - Tipos de TypeScript
