FROM node:21

WORKDIR /app

COPY package*.json ./

RUN npm install

#COPY . .   not required on local machine but required on docker containerdocker

EXPOSE 5200

# CMD ["npm", "start"]
CMD ["npm","run","dev"]    