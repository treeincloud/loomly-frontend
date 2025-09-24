# Usa Node.js per buildare l’app
FROM node:18-alpine AS build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Usa un'immagine Nginx leggera per servire i file statici
FROM nginx:1.27-alpine

# Copia il build Vue dentro Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Copia configurazione custom (vedi sotto)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
