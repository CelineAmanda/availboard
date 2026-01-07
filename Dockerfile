ARG NODE_VERSION=24.12.0
ARG NGINX_VERSION=alpine3.22

FROM node:${NODE_VERSION} AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---------- runtime stage ----------
FROM node:20-alpine AS run
WORKDIR /app
ENV NODE_ENV=production

# install only prod deps needed by the SSR server
COPY package*.json ./
RUN npm ci --omit=dev

# copy the built SSR output
COPY --from=build /app/dist ./dist

# Angular SSR commonly listens on 4000
EXPOSE 4000

CMD ["npm","run","serve:ssr:availboard"]
