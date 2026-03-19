# ========================================
# Dockerfile — Backend (Node.js + Express + Sequelize)
# SCRUM-92: Les Pet Services Backend Container
# ========================================

FROM node:20-alpine

WORKDIR /app

# Copiar package.json primeiro (aproveitar cache do Docker)
COPY package*.json ./

# Instalar dependências
RUN npm install

# Copiar o resto do código
COPY . .

# Porta do Express (definida no server.js)
EXPOSE 5000

# Comando para arrancar o servidor
CMD ["npm", "run", "dev"]
