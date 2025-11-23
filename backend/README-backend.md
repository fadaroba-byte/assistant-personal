# Backend — Assistant Personal

## Requisitos
- Node 18+
- npm
- (opcional) SQLite o Postgres (configurable en DATABASE_URL)

## Inicializar local (SQLite demo)
1. Copia variables:
   cp .env.example .env
2. Instala dependencias:
   npm install
3. Genera cliente Prisma:
   npx prisma generate
4. Ejecuta migración (crea dev.db y tablas):
   npx prisma migrate dev --name init
5. Inicia en modo desarrollo:
   npm run dev

En producción recomendamos usar Postgres y definir DATABASE_URL con una DB gestionada (Supabase, Railway, Render).
