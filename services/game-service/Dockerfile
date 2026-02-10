FROM node:20-slim

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --ignore-scripts

COPY . .

CMD ["yarn", "start:dev"]


