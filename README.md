# WePet4You (Les Pet Services)

Uma aplicação web full-stack abrangente para gerir serviços de cuidados de animais de estimação. Este projeto é construído com React (Frontend) e Node.js/Express (Backend) com Prisma ORM, tudo orquestrado por Docker. Serve como uma plataforma onde os donos de animais podem marcar vários serviços, e os prestadores podem oferecer os seus cuidados.

---

## Índice

- [Visão Geral do Projeto](#visão-geral-do-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Primeiros Passos](#primeiros-passos)
- [Executar a Aplicação](#executar-a-aplicação)
- [Gerir a Base de Dados (Prisma)](#gerir-a-base-de-dados-prisma)
- [Estratégia de Branching (Git)](#estratégia-de-branching-git)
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
- **React** (v18.2.0) — Biblioteca para interfaces de utilizador interativas.
- **React Router** (v6.17.0) — Para navegação nas páginas do site.
- **Axios** (v1.6.2) — Cliente HTTP para fazer pedidos à API do backend.

### Backend
- **Node.js** — Ambiente de execução JavaScript do lado do servidor.
- **Express.js** (v4.18.2) — Framework ultra-rápido usado para criar as rotas da API.
- **JWT (jsonwebtoken)** — Para manter as contas de utilizador seguras (autenticação).
- **bcryptjs** — Encriptação das palavras-passe na base de dados.

### Base de Dados
- **PostgreSQL** — Sistema robusto e relacional para guardar todas as informações e contas do sistema.
- **Prisma ORM** — Ferramenta moderna para Node.js que conecta e gera tabelas na base de dados automaticamente, permitindo gerir os dados de forma segura sem usar código SQL complicado.

### DevOps / Infraestrutura
- **Docker & Docker Compose** — Contém toda a aplicação (frontend, backend e base de dados) em containers isolados. Um único comando lança o ambiente completo.
- **Git & GitHub** — Controlo de versões com estratégia de branching `main` → `develop` → `feature/`.
- **Jira** — Gestão de sprints e user stories (projeto `SCRUM`).

---

## Pré-requisitos

Antes de começar, certifique-se de que tem o seguinte instalado no seu computador:

1. **Editor de Código**: Recomendamos o [Visual Studio Code](https://code.visualstudio.com/).
2. **Git**: Para transferir e trabalhar com o projeto ([Download](https://git-scm.com/)).
3. **Node.js**: É obrigatório instalar a versão "LTS" ([Instalar Node.js](https://nodejs.org/)).
4. **Docker Desktop**: Para correr a aplicação com containers ([Download](https://www.docker.com/products/docker-desktop/)).

> **Nota**: Com Docker, **não é necessário** instalar PostgreSQL no seu computador — a base de dados corre automaticamente dentro de um container.

---

## Estrutura do Projeto

```text
les-pet-services/
├── .dockerignore                # Ficheiros excluídos do Docker build
├── docker-compose.yml           # Orquestração dos 3 containers
├── test-docker.sh               # Script de verificação do ambiente
│
├── frontend/                    # Site criado em React
│   ├── Dockerfile               # Imagem Docker do frontend
│   ├── public/                  # Ficheiros e imagens estáticas
│   ├── src/                     # Código e ecrãs do frontend
│   └── package.json             # Dependências do frontend
│
├── backend/                     # API Servidor em Node.js
│   ├── Dockerfile               # Imagem Docker do backend
│   ├── prisma/                  # Definições das Tabelas da Base de Dados
│   │   └── schema.prisma        # Ficheiro principal com todas as tabelas
│   ├── src/                     # Rotas e controladores da API
│   ├── package.json             # Dependências do backend
│   └── .env.example             # Modelo das variáveis de ambiente
│
├── README.md                    # Este ficheiro
└── AI-README.md                 # Contexto técnico avançado
```

---

## Primeiros Passos

### Opção 1 — Com Docker (Recomendado)

Esta é a forma mais rápida e simples. Um único comando lança o PostgreSQL, o backend e o frontend, tudo junto.

**1. Transferir o projeto:**
```bash
git clone https://github.com/rotiv95/les-pet-services.git
cd les-pet-services
```

**2. Configurar variáveis de ambiente:**
```bash
cd backend
cp .env.example .env
```
Abra o ficheiro `.env` e confirme que a `DATABASE_URL` aponta para o serviço Docker do PostgreSQL:
```env
DATABASE_URL="postgresql://adminmarti:les_pet_services@db:5432/les_pet_services"
```

**3. Lançar tudo com Docker Compose:**
```bash
cd ..
docker compose up --build
```

> **Nota macOS**: A porta 5000 pode estar ocupada pelo AirPlay Receiver. O `docker-compose.yml` já remapeia o backend para a porta **5001** externamente. Se tiver problemas, pode desativar o AirPlay Receiver em *Definições do Sistema → AirDrop & Handoff*.

Após o build, os serviços ficam disponíveis em:

| Serviço    | URL                         | Container        |
|------------|-----------------------------|------------------|
| Frontend   | http://localhost:3000       | `lps-frontend`   |
| Backend    | http://localhost:5001       | `lps-backend`    |
| PostgreSQL | localhost:5432              | `lps-database`   |

**4. Verificar que tudo está a correr:**
```bash
chmod +x test-docker.sh
./test-docker.sh
```

**5. Para parar tudo:**
```bash
docker compose down
```
> Para parar e **apagar os dados** da base de dados: `docker compose down -v`

---

### Opção 2 — Sem Docker (Instalação Manual)

Se preferir não usar Docker, precisa de ter **PostgreSQL** instalado e a correr localmente na porta `5432`.

**1. Transferir o projeto:**
```bash
git clone https://github.com/rotiv95/les-pet-services.git
cd les-pet-services
```

**2. Instalar e ligar o Backend:**
```bash
cd backend
npm install
cp .env.example .env
```
Abra o `.env` e altere a `DATABASE_URL` para apontar ao seu PostgreSQL local:
```env
DATABASE_URL="postgresql://SEU_USER:SUA_PASSWORD@localhost:5432/les_pet_services"
```

Depois:
```bash
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

**3. Ligar o Frontend (num terminal separado):**
```bash
cd frontend
npm install
npm start
```

O site abre automaticamente em `http://localhost:3000`.

---

## Executar a Aplicação (Uso Diário)

### Com Docker
```bash
cd les-pet-services
docker compose up
```
> Use `docker compose up --build` se tiver alterado dependências no `package.json` ou os Dockerfiles.

### Sem Docker (2 terminais)

**Terminal 1 — Backend:**
```bash
cd les-pet-services/backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd les-pet-services/frontend
npm start
```

---

## Gerir a Base de Dados (O Poder do Prisma)

Certifique-se de que está dentro da pasta `backend/` antes de executar estes comandos.

### Visualizar e Gerir Dados (`prisma:studio`)
```bash
npm run prisma:studio
```
> Abre um painel web em `http://localhost:5555` onde pode visualizar, adicionar, editar e apagar registos de qualquer tabela — como um mini-Excel para a base de dados.

### Criar ou Alterar Tabelas (`prisma:migrate`)
```bash
npm run prisma:migrate
```
> Sempre que alterar o ficheiro `schema.prisma` (por exemplo, criar a tabela `Reservas`), corra este comando. O Prisma compara as alterações com o estado actual do PostgreSQL e aplica-as automaticamente.

### Re-atualizar o Cliente Prisma (`prisma:generate`)
```bash
npm run prisma:generate
```
> Atualiza o cliente interno de Node.js para que reconheça as tabelas novas ou alteradas, com autocompletar no VS Code.

---

## Arquitetura Docker

O `docker-compose.yml` define três serviços que comunicam entre si numa rede Docker interna (`lps-network`):

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ lps-frontend │────▶│ lps-backend  │────▶│ lps-database │
│  React :3000 │     │ Express :5000│     │ Postgres:5432│
└──────────────┘     └──────────────┘     └──────────────┘
       ↑                    ↑                    ↑
   porta 3000          porta 5001            porta 5432
   (externo)           (externo)             (externo)
```

**Volumes**: O volume `pgdata` garante que os dados do PostgreSQL persistem entre restarts dos containers.

**Hot-reload**: Em modo de desenvolvimento, as alterações ao código do backend e frontend são refletidas automaticamente nos containers sem necessidade de rebuild.

---

## Estratégia de Branching (Git)

O projeto segue uma estratégia com três níveis de branches:

**`main`** → Código estável / produção. Só recebe merges do `develop` no final de cada sprint.

**`develop`** → Branch de integração. Todo o trabalho novo parte daqui e volta para aqui via Pull Request.

**`feature/SCRUM-XX-descricao`** → Uma branch por User Story do Jira. Criada a partir de `develop`.

### Fluxo de Trabalho

```bash
# 1. Atualizar develop
git checkout develop
git pull origin develop

# 2. Criar feature branch
git checkout -b feature/SCRUM-XX-descricao-curta

# 3. Trabalhar e fazer commits (sempre com ID do Jira)
git add .
git commit -m "SCRUM-XX: descrição clara do que foi feito"

# 4. Push e abrir Pull Request para develop
git push origin feature/SCRUM-XX-descricao-curta
```

### Regras de Commits

Todos os commits devem incluir o **ID do Jira** no início da mensagem para a integração automática GitHub ↔ Jira funcionar:

```
SCRUM-10: criar modelo Sequelize para Users
SCRUM-15: implementar formulário de login com validação
SCRUM-22: adicionar endpoints CRUD para Animals
```

> Para mais detalhes, consultar o **Guia de Branching** distribuído à equipa.

---

## Documentação da API

Principais endpoints RESTful que a aplicação serve:

| Recurso               | Caminho Base       |
|-----------------------|--------------------|
| Autenticação (Login)  | `/api/auth`        |
| Utilizadores          | `/api/users`       |
| Animais               | `/api/animals`     |
| Reservas e Serviços   | `/api/bookings`    |

---

## Resolução de Problemas Comuns

| Problema | Solução |
|----------|---------|
| `port 5000 already in use` (macOS) | AirPlay Receiver ocupa a porta 5000. O docker-compose já remapeia para 5001, ou desative o AirPlay nas Definições do Sistema. |
| `port 5432 already in use` | PostgreSQL local a correr. Pare-o com `brew services stop postgresql` (macOS) ou `sudo systemctl stop postgresql` (Linux). |
| `ECONNREFUSED` no backend | O container da BD pode não estar pronto. Verifique com `docker compose logs db` e aguarde o healthcheck. |
| Alterações ao código não aparecem | Com Docker: os volumes de hot-reload devem estar ativos. Sem Docker: verifique que o `nodemon` e o React dev server estão a correr. |
| `Module not found` após pull | Corra `npm install` nas pastas `backend/` e `frontend/`, ou `docker compose up --build`. |

---

**Última Atualização**: Março 2026
**Versão**: 2.0.0
**Licença**: MIT — Código Aberto