FROM node:24-alpine AS deps
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:24-alpine
WORKDIR /app
RUN apk add --no-cache libstdc++
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV PORT=8000
EXPOSE 8000
CMD ["node", "server.js"]