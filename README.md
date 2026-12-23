# 🧪 Automação de Testes de API com Cypress — ServeRest

Projeto de estudos práticos de **automação de testes de API** utilizando Cypress e a API pública [ServeRest](https://serverest.dev/). O objetivo é exercitar validações de regras de negócio, respostas HTTP e cenários positivos e negativos.

> Este é um projeto de aprendizado/portfólio. Os testes dependem da disponibilidade da API externa ServeRest.

## 📌 Cobertura atual

### Usuários
- Cadastro de usuário.
- Tentativa de cadastro com e-mail já utilizado.
- Exclusão de usuário.
- Tentativa de exclusão de usuário inexistente.

### Login
- Login com credenciais válidas.
- Tentativa de login com credenciais inválidas.
- Verificação da mensagem e do token retornados.

### Produtos
- Cadastro de produto com usuário administrador.
- Tentativa de cadastro com nome duplicado.
- Tentativa de cadastro sem token.
- Tentativa de cadastro com usuário comum.
- Exclusão de produto.
- Tentativa de exclusão de produto inexistente, sem token e com usuário comum.

## 🛠️ Tecnologias

- JavaScript
- Node.js / npm
- Cypress
- ServeRest (API utilizada nos testes)
- Git e GitHub

## ▶️ Como executar

**Pré-requisitos:** Node.js e npm instalados e acesso à internet.

1. Clone o repositório:

   ```bash
   git clone https://github.com/AndreiSGomes/estudos_cypress.git
   cd estudos_cypress
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Abra o Cypress em modo interativo:

   ```bash
   npm run cy:open
   ```

4. Execute os testes em modo headless:

   ```bash
   npm test
   ```

   ou:

   ```bash
   npm run cy:run
   ```

### Configurar outra URL de ambiente

A URL padrão é `https://serverest.dev`. Para apontar para outro ambiente compatível, defina `CYPRESS_BASE_URL` antes de executar os testes.

PowerShell:

```powershell
$env:CYPRESS_BASE_URL="https://seu-ambiente.example"
npm test
```

## 📂 Estrutura do projeto

```text
cypress/
├── e2e/
│   └── api/
│       ├── login/
│       │   └── login.api.cy.js
│       ├── produto/
│       │   └── produtos.api.cy.js
│       └── usuarios/
│           └── usuarios.api.cy.js
└── support/
    ├── commandsLogin.js
    ├── commandsProduto.js
    ├── commandsUsuario.js
    └── e2e.js
cypress.config.js
package.json
```

## 🧠 Conceitos praticados

- Requisições HTTP com `cy.request()`.
- Criação e reutilização de comandos customizados.
- Validação de status HTTP e conteúdo do JSON.
- Cenários positivos e negativos.
- Dados dinâmicos para reduzir colisões de e-mail e nome.
- Autenticação por token e validação de autorização por perfil.
- Organização dos testes por domínio funcional.

## 🗺️ Próximas melhorias

- [ ] Refatorar fluxos repetidos de criação de usuário e autenticação.
- [ ] Implementar limpeza dos dados criados pelos testes quando aplicável.
- [ ] Melhorar a separação de dados de teste e configurações por ambiente.
- [ ] Adicionar testes para outros cenários e validações de contrato.
- [ ] Configurar execução automatizada com GitHub Actions.
- [ ] Publicar evidências de execução e resultados.

## 👨‍💻 Autor

**Andrei Gomes** — [GitHub](https://github.com/AndreiSGomes) · [LinkedIn](https://www.linkedin.com/in/andreisgomes/)
