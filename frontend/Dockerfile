FROM node:20-alpine AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM nginx:alpine

COPY index.html styles.css /usr/share/nginx/html/
COPY --from=build /app/dist /usr/share/nginx/html/dist
EXPOSE 80
