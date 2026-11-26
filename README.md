# PRW2 — Avaliação 3

API RESTful para gerenciamento de alunos, desenvolvida em **Node.js** com **Express** e autenticação via **JWT** (JSON Web Token). Os dados são armazenados em **arrays em memória**, conforme especificação da atividade.

---

## 📋 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Tecnologias](#-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como executar](#-como-executar)
- [Autenticação](#-autenticação)
- [Endpoints](#-endpoints)
- [Exemplos de uso](#-exemplos-de-uso)
- [Regras de negócio](#-regras-de-negócio)
- [Observações](#-observações)

---

## 📖 Sobre o projeto

Servidor back-end que expõe uma API REST para gerenciar informações de alunos. A API possui:

- **Autenticação JWT** — usuários devem estar logados para acessar rotas de alunos.
- **CRUD completo de alunos** — criação, leitura, atualização e exclusão.
- **Endpoints especiais** — cálculo de médias e classificação de aprovação/reprovação.
- **Armazenamento em memória** — os dados são mantidos em arrays locais (sem banco de dados).

> ⚠️ **Importante:** por usar arrays em memória, os dados são perdidos quando o servidor é reiniciado. Isso é intencional, conforme a especificação da avaliação.

---

## 🛠 Tecnologias

- [Node.js](https://nodejs.org/) (v18+)
- [Express](https://expressjs.com/) — framework web
- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken) — geração e validação de JWT
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) — hash de senhas
- [dotenv](https://www.npmjs.com/package/dotenv) — gerenciamento de variáveis de ambiente
- [nodemon](https://www.npmjs.com/package/nodemon) — reinício automático em desenvolvimento

---

## 📁 Estrutura do projeto

    prw2_avaliacao3/
    ├── .env
    ├── .gitignore
    ├── package.json
    ├── README.md
    ├── server.js
    └── src/
        ├── app.js
        ├── controllers/
        │   ├── alunoController.js
        │   └── authController.js
        ├── middlewares/
        │   └── authMiddleware.js
        └── routes/
            ├── alunoRoutes.js
            ├── authRoutes.js
            └── index.js

---

## 🚀 Como executar

### Pré-requisitos

- Node.js v18 ou superior
- npm

### Passo a passo

    # 1. Clonar o repositório
    git clone https://github.com/matheusqrm-ifsp/prw2_avaliacao3.git

    # 2. Entrar na pasta
    cd prw2_avaliacao3

    # 3. Instalar dependências
    npm install

    # 4. Rodar o servidor (modo desenvolvimento, com nodemon)
    npm run dev

    # OU rodar em modo produção
    npm start

O servidor estará disponível em: **http://localhost:3000**

---

## 🔐 Autenticação

A API usa **JWT** (JSON Web Token) para proteger as rotas de alunos.

### Fluxo

1. O cliente faz `POST /register` para criar uma conta.
2. O cliente faz `POST /login` com email e senha.
3. O servidor retorna um **token JWT**.
4. O cliente envia o token no header `Authorization` de todas as requisições protegidas:

        Authorization: Bearer <token>

### Variáveis de ambiente (`.env`)

    JWT_SECRET=chave_super_secreta_para_avaliacao_3
    PORT=3000

> ⚠️ Conforme orientação do professor, o `.env` está versionado no repositório. Em projetos reais, esse arquivo **nunca** deve ser commitado.

---

## 🌐 Endpoints

### 🔑 Autenticação

#### POST /register

Cria um novo usuário no sistema.

**Body:**

    {
      "nome": "Matheus",
      "email": "matheus@email.com",
      "senha": "123456"
    }

**Respostas:**

- `201` — `{ "message": "Usuário cadastrado com sucesso." }`
- `400` — `{ "message": "Nome, email e senha são obrigatórios." }`
- `400` — `{ "message": "Email já cadastrado." }`

---

#### POST /login

Autentica o usuário e retorna um token JWT.

**Body:**

    {
      "email": "matheus@email.com",
      "senha": "123456"
    }

**Respostas:**

- `200` — `{ "message": "Login realizado com sucesso.", "token": "eyJhbGciOi..." }`
- `400` — `{ "message": "Email e senha são obrigatórios." }`
- `401` — `{ "message": "Credenciais inválidas." }`

---

### 🎓 Alunos

> **Todas as rotas abaixo exigem o header `Authorization: Bearer <token>`.**

#### GET /alunos

Retorna todos os alunos cadastrados.

**Resposta 200:**

    [
      { "id": 1, "nome": "Maria Silva", "ra": "2024001", "nota1": 7.5, "nota2": 8.0 },
      { "id": 2, "nome": "João Santos", "ra": "2024002", "nota1": 4.0, "nota2": 5.0 }
    ]

---

#### GET /alunos/:id

Retorna os dados de um aluno específico.

**Resposta 200:**

    { "id": 1, "nome": "Maria Silva", "ra": "2024001", "nota1": 7.5, "nota2": 8.0 }

**Resposta 404:**

    { "message": "Aluno não encontrado!" }

---

#### GET /alunos/medias

Retorna o nome e a média das notas de todos os alunos.

**Resposta 200:**

    [
      { "nome": "Maria Silva", "media": 7.75 },
      { "nome": "João Santos", "media": 4.5 }
    ]

---

#### GET /alunos/aprovados

Retorna o nome e o status de aprovação de cada aluno.

**Regra:** média ≥ 6 → `"aprovado"` | média < 6 → `"reprovado"`.

**Resposta 200:**

    [
      { "nome": "Maria Silva", "status": "aprovado" },
      { "nome": "João Santos", "status": "reprovado" }
    ]

---

#### POST /alunos

Cadastra um novo aluno.

**Body:**

    {
      "id": 1,
      "nome": "Maria Silva",
      "ra": "2024001",
      "nota1": 7.5,
      "nota2": 8.0
    }

> 📌 O `id` é fornecido manualmente, conforme especificação da avaliação.

**Respostas:**

- `201` — `{ "message": "Aluno cadastrado com sucesso.", "aluno": { ... } }`
- `400` — `{ "message": "Todos os campos são obrigatórios: id, nome, ra, nota1, nota2." }`
- `400` — `{ "message": "Já existe um aluno com este ID." }`

---

#### PUT /alunos/:id

Atualiza os dados de um aluno existente. Aceita atualização parcial.

**Body (exemplo — atualiza só as notas):**

    {
      "nota1": 8.0,
      "nota2": 7.0
    }

**Respostas:**

- `200` — `{ "message": "Aluno atualizado com sucesso.", "aluno": { ... } }`
- `404` — `{ "message": "Aluno não encontrado!" }`

---

#### DELETE /alunos/:id

Remove um aluno do sistema.

**Respostas:**

- `200` — `{ "message": "Aluno excluído com sucesso!" }`
- `404` — `{ "message": "Aluno não encontrado!" }`

---

## 💡 Exemplos de uso (cURL)

### 1. Registrar usuário

    curl -X POST http://localhost:3000/register \
      -H "Content-Type: application/json" \
      -d '{"nome":"Matheus","email":"matheus@email.com","senha":"123456"}'

### 2. Login e captura do token

    TOKEN=$(curl -s -X POST http://localhost:3000/login \
      -H "Content-Type: application/json" \
      -d '{"email":"matheus@email.com","senha":"123456"}' \
      | sed -E 's/.*"token":"([^"]+)".*/\1/')

### 3. Cadastrar aluno

    curl -X POST http://localhost:3000/alunos \
      -H "Content-Type: application/json" \
      -H "Authorization: Bearer $TOKEN" \
      -d '{"id":1,"nome":"Maria Silva","ra":"2024001","nota1":7.5,"nota2":8.0}'

### 4. Consultar médias

    curl http://localhost:3000/alunos/medias \
      -H "Authorization: Bearer $TOKEN"

### 5. Consultar aprovados

    curl http://localhost:3000/alunos/aprovados \
      -H "Authorization: Bearer $TOKEN"

---

## 📐 Regras de negócio

| Regra | Descrição |
|-------|-----------|
| **Autenticação obrigatória** | Todas as rotas de `/alunos` exigem token JWT válido. |
| **ID manual** | O `id` do aluno é fornecido pelo cliente no `POST`. Não é gerado automaticamente. |
| **Média** | Calculada como `(nota1 + nota2) / 2`. Não é arredondada. |
| **Aprovação** | `média >= 6` → aprovado. `média < 6` → reprovado. |
| **Senhas** | Armazenadas com hash bcrypt (10 rounds). |
| **Mensagens** | Todas as respostas (sucesso ou erro) são em **JSON**. |

---

## 📌 Observações

- **Armazenamento em memória:** os dados são mantidos em arrays locais e são **perdidos ao reiniciar o servidor**. Isso é intencional e está de acordo com a especificação.
- **`.env` versionado:** conforme exigência da avaliação, o `.env` foi incluído no repositório. Em projetos reais, isso é **uma má prática**.
- **Ordem das rotas:** em `src/routes/alunoRoutes.js`, as rotas `/alunos/medias` e `/alunos/aprovados` são declaradas **antes** de `/alunos/:id` para evitar conflito de rotas no Express.

---

## 👨‍💻 Autor

**Matheus Queiroz Ribeiro Moraes**  
Instituto Federal de São Paulo — Câmpus São Carlos  
Curso: Análise e Desenvolvimento de Sistemas  
Disciplina: PRW2 — Programação para a Web II  
Professor: Carlos (Carlão)
