# ========================================
# Dockerfile — Frontend (React + Create React App)
# SCRUM-92: Les Pet Services Frontend Container
# ========================================

FROM node:20-alpine

WORKDIR /app

# Copiar package.json primeiro (aproveitar cache do Docker)
COPY package*.json ./

# Instalar dependências
RUN npm install

# Copiar o resto do código
COPY . .

# Porta do React dev server
EXPOSE 3000

# Comando para arrancar o dev server
CMD ["npm", "start"]
