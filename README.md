# Asistente Personal — Proyecto completo (lista para despliegue)

Este repositorio contiene un **backend** en Node.js (Express + Prisma) y un **frontend** en React (Vite). Está preparado para ejecutar en local con SQLite (demo) y también para desplegar en Producción (usar Postgres).

## Estructura
- backend/  -> API (Express + Prisma)
- frontend/ -> SPA (React + Vite)

## Ejecutar local (rápido)
### Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Visita http://localhost:5173

## Despliegue sugerido
- Backend: Render, Railway, Fly or Heroku. Use Postgres DATABASE_URL in production.
- Frontend: Vercel (apuntar al directorio frontend).

### Notas
- En producción ponga `NODE_ENV=production` y construya el frontend (`npm run build`) y sirva la carpeta `dist` desde el backend o despliegue separado.
- Configure `OPENAI_API_KEY` si quiere habilitar respuestas reales del motor IA.
