# Usar una imagen oficial de Node.js como base para construir
FROM node:18-alpine as builder

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar el resto del código fuente
COPY . .

# Copiar el archivo .env específico para producción
COPY .env .env.production

# Establecer las variables de entorno para la compilación
ENV VITE_API_URL=https://api.garage-peru.shop
ENV VITE_API_FACTURACION_URL=https://api.garage-peru.shop/apifactura

# Construir la aplicación
RUN npm run build

# Usar una imagen ligera de nginx para servir los archivos estáticos
FROM nginx:alpine

# Copiar los archivos construidos al directorio de nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar la configuración de nginx personalizada
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponer el puerto 80
EXPOSE 80

# Iniciar nginx
CMD ["nginx", "-g", "daemon off;"]