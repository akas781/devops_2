FROM node:18
WORKDIR /app
COPY package-lock.json .
COPY . .
EXPOSE 3000
CMD [ "node", "app.js" ]