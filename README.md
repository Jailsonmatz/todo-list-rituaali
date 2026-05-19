# Todo List Project (NestJS + React + Prisma)

Este é um projeto completo de Gerenciador de Tarefas (To-Do List) desenvolvido como um desafio prático.

## 🚀 Tecnologias

### Backend
- **NestJS**: Framework Node.js para aplicações escaláveis.
- **Prisma**: ORM para interação com o banco de dados.
- **SQLite**: Banco de dados relacional leve.
- **Jest**: Testes unitários e E2E.

### Frontend
- **React**: Biblioteca para construção de interfaces.
- **Vite**: Ferramenta de build rápida para o frontend.
- **Tailwind CSS**: Framework de estilização utilitária.
- **Vitest**: Framework de testes para o frontend.

## 🐳 Executando com Docker (Recomendado)

A forma mais simples de rodar o projeto completo é usando o Docker Compose.

1.  Certifique-se de ter o Docker e o Docker Compose instalados.
2.  Na raiz do projeto, execute:
    ```bash
    docker-compose up --build
    ```
3.  Acesse o frontend em: [http://localhost:8080](http://localhost:8080)
4.  O backend estará disponível em: [http://localhost:3000](http://localhost:3000)

## 🛠 Executando Localmente (Sem Docker)

### Backend
1.  Entre na pasta do backend: `cd backend`
2.  Instale as dependências: `npm install`
3.  Execute as migrations do Prisma: `npx prisma migrate dev`
4.  Inicie o servidor: `npm run start:dev`

### Frontend
1.  Entre na pasta do frontend: `cd frontend`
2.  Instale as dependências: `npm install`
3.  Inicie o servidor de desenvolvimento: `npm run dev`

## 🧪 Testes

### Backend
- Unitários: `npm run test`
- E2E: `npm run test:e2e`

### Frontend
- Unitários/Componentes: `npm run test`

## 📄 Requisitos Implementados
- [x] Exibir uma lista de tarefas.
- [x] Permitir adicionar novas tarefas.
- [x] Marcar tarefas como concluídas.
- [x] Persistência em banco de dados SQLite (via Prisma).
- [x] Filtros (Todas, Ativas, Concluídas).
- [x] Deleção de tarefas.
- [x] Containerização com Docker Compose.
