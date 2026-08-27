FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
RUN mkdir -p uploads/resumes uploads/projects
EXPOSE 5000
CMD ["npm", "start"]
