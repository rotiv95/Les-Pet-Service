# WePet4You (Les Pet Services)

Uma aplicação web full-stack abrangente para gerir serviços de cuidados de animais de estimação. Este projeto é construído com React (Frontend) e Node.js/Express (Backend) com Prisma ORM. Serve como uma plataforma onde os donos de animais podem marcar vários serviços, e os prestadores podem oferecer os seus cuidados.

---

## Índice

- [Visão Geral do Projeto](#visão-geral-do-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Primeiros Passos](#primeiros-passos)
- [Executar a Aplicação](#executar-a-aplicação)
- [Gerir a Base de Dados (Prisma)](#gerir-a-base-de-dados-prisma)
- [Documentação da API](#documentação-da-api)

---

## Visão Geral do Projeto

Les Pet Services (ou WePet4You) é uma plataforma web desenvolvida para gerir e providenciar serviços de bem-estar animal. A plataforma liga os donos dos animais a prestadores de serviços profissionais, oferecendo:

- **Passeios (Pet Walking)**: Serviços profissionais de passeios para cães.
- **Pet Sitting**: Cuidados e supervisão do animal na sua casa.
- **Pet Taxi**: Transporte seguro e qualificado para os animais.
- **Banhos e Tosquias (Pet Grooming)**: Serviços profissionais de higiene e estética.
- **Consultas Veterinárias**: Sistema para marcação de consultas online com veterinários.
- **Treino de Animais**: Treino comportamental e de obediência profissional.

---

## Tecnologias Utilizadas

### Frontend
- **React** (v18.2.0) - Biblioteca para interfaces de utilizador interativas.
- **React Router** (v6.17.0) - Para navegação nas páginas do site.
- **Axios** (v1.6.2) - Cliente HTTP para fazer pedidos à API do backend.

### Backend
- **Node.js** - Ambiente de execução JavaScript do lado do servidor.
- **Express.js** (v4.18.2) - Estrutura ultra-rápida (framework) usada para criar as portas da API.
- **JWT (jsonwebtoken)** - Para manter as contas de utilizador seguras (autenticação).
- **bcryptjs** - Encriptação das palavras-passe (passwords) na base de dados.

### Base de Dados
- **PostgreSQL** - Sistema robusto e relacional para guardar todas as informações e contas do sistema.
- **Prisma ORM** - Uma ferramenta moderna e avançada para o Node.js que conecta e gera tabelas na base de dados automaticamente, permitindo-nos gerir os dados de maneira 100% segura sem usar código SQL complicado.

---

## Pré-requisitos

Antes de começar, certifique-se de que tem o seguinte instalado no seu computador:

1. **Editor de Código**: Recomendamos o [Visual Studio Code](https://code.visualstudio.com/).
2. **Git**: Para transferir e trabalhar com o projeto ([Download](https://git-scm.com/)).
3. **Node.js**: É obrigatório instalar a versão "LTS" ([Instalar Node.js](https://nodejs.org/)).
4. **PostgreSQL**: Precisa de estar a correr localmente na porta normal (`5432`) no seu PC.

---

## Estrutura do Projeto

```text
les-pet-services/
├── frontend/                    # Navegador/Site criado em React
│   ├── public/                  # Ficheiros e imagens estáticas
│   ├── src/                     # Código e ecrãs do frontend
│   └── package.json             # Dependências de pacotes do frontend
│
├── backend/                     # API Servidor em Node.js
│   ├── prisma/                  # Definições das Tabelas da Base de Dados
│   │   └── schema.prisma        # Ficheiro principal onde definimos todas as tabelas!
│   ├── src/                     # Rotas e controladores que respondem ao site
│   ├── package.json             # Dependências do backend
│   └── .env.example             # Exemplo/Modelo das chaves secretas do servidor
│
├── README.md                    # O ficheiro que está a ler agora
└── AI-README.md                 # Manual de diretrizes avançadas e contexto técnico
```

---

## Primeiros Passos

**1. Transferir o projeto para a sua máquina:**
```bash
git clone <url-do-seu-repositorio>
cd les-pet-services
```

**2. Instalar e Ligar o Servidor (Backend):**
```bash
cd backend
npm install
cp .env.example .env
```
*(Abra o ficheiro `.env` não-oculto na nova cópia e altere a `DATABASE_URL` do Prisma para coincidir com o username e senha do seu próprio PostgreSQL local).*

Depois de ajustar a Base de Dados no `.env`:
```bash
npm run prisma:generate    # Essencial na primeira vez para criar o leitor Prisma
npm run dev                # Liga o servidor de desenvolvimento
```

**3. Ligar o Site (Frontend) (Num terminal SEPARADO):**
```bash
cd frontend
npm install
npm start
```
Após isso, o site deverá abrir automaticamente em `http://localhost:3000`.

---

## Gerir a Base de Dados (O poder do Prisma)

Na nossa aplicação usamos os comandos automáticos do **Prisma ORM** para comandar o nosso PostgreSQL.
Certifique-se de que está sempre dentro da pasta `backend/` antes de executar qualquer destes comandos.

### Visão e Gestão de Dados Fáceis (`prisma:studio`)
```bash
npm run prisma:studio
```
> 🖥️ **O que faz?** Este é o seu melhor amigo. Vai abrir instantaneamente um site de gestão (`http://localhost:5555`) feito pelo Prisma. Pode usá-lo para visualizar rapidamente quem já está registado na sua base de dados, apagar contas banidas temporariamente, ver tabelas de animais de estimação, ou testar novas inserções manuais nas colunas, tal e qual como funcionaria no Excel.

### Alterar e Criar Tabelas (`prisma:migrate`)
```bash
npm run prisma:migrate
```
> 🏗️ **O que faz?** Sempre que abrir o ficheiro `schema.prisma` e adicionar um modelo novo (exemplo: criar a tabela `Reservas`), tem de rodar este comando a seguir. Ele automaticamente compara as mudanças que escreveu no Prisma com o estado atual do Postgres e cria a tabela nova na sua Base de Dados permanentemente.

### Re-atualizar o Leitor (`prisma:generate`)
```bash
npm run prisma:generate
```
> 🔄 **O que faz?** Atualiza o cliente interno de NodeJS sempre que mudou a arquitetura do banco de dados na migração em cima, para que o Node.js compreenda e saiba preencher automagicamente as propriedades das tabelas antigas e novas com 100% de previsão visual no VS Code.

---

## Executar a Aplicação (Uso Diário)

Para correr a app todos os dias (abra sempre 2 guias de terminal no VS Code):

**Terminal 1 (A "Casa de Máquinas/Backend"):**
```bash
cd les-pet-services/backend
npm run dev
```

**Terminal 2 (O "Palco/Frontend"):**
```bash
cd les-pet-services/frontend
npm start
```

---

## Documentação da API

Principais endpoints RESTful que a aplicação serve neste momento:

| Recurso               | Caminho Base      |
|-----------------------|-------------------|
| Autenticação (Login)  | `/api/auth`       |
| Utilizadores          | `/api/users`      |
| Cuidadores e Pets     | `/api/animals`    |
| Reservas e Serviços   | `/api/bookings`   |

---
**Última Atualização**: 18 de Março de 2026  
**Versão**: 1.0.0  
**Licença**: Uso MIT e Código Aberto
