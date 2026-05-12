FROM node:20-alpine

WORKDIR /app

# package.json系を先にコピー
COPY package*.json ./

# install
RUN npm install

# ソースコピー
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]