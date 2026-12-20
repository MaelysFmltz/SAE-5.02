# Étape 1 : génération de la documentation Docusaurus (servie ensuite sur /docs)
FROM node:24-bookworm-slim AS docs

WORKDIR /app

COPY src ./src
COPY documentation ./documentation

RUN cd documentation && npm ci && npm run build

# Étape 2 : application
FROM node:24-bookworm-slim

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        python3 \
        make \
        g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./

RUN npm ci --omit=dev

COPY . .

COPY --from=docs /app/documentation/build ./documentation/build

RUN mkdir -p /app/database /app/uploads

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
