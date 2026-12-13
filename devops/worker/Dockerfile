FROM nikolaik/python-nodejs:python3.14-nodejs22

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src

RUN chown -R node:node /app

USER node

CMD ["npm", "start"]