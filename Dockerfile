FROM node:24-bookworm-slim

WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0

COPY package.json ./package.json
COPY server/package.json ./server/package.json
COPY server/db.js server/auth.js server/index.js ./server/
COPY gecreativ-os ./gecreativ-os

EXPOSE 3000

CMD ["node", "server/index.js"]
