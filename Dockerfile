# Punto de partida: Linux con Node 24
FROM node:24-bookworm

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Instalar Playwright y los navegadores
COPY package.json package-lock.json ./
RUN npm ci
RUN npx playwright install --with-deps

# Copiar los tests
COPY . .

# Qué hacer al encenderlo
ENV CI=true
CMD ["npx", "playwright", "test"]