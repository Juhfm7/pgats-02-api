# API de Transferências e Usuários

Esta API permite registrar usuários, realizar login, consultar usuários e efetuar transferências, com regras de negócio básicas para fins de aprendizado de testes e automação de APIs.

## Funcionalidades
- **Registro de usuário**: Não permite usuários duplicados.
- **Login**: Requer usuário e senha.
- **Consulta de usuários**: Lista todos os usuários cadastrados.
- **Transferências**: Só permite transferências acima de R$ 5.000,00 para usuários marcados como "favorecido".
- **Documentação Swagger**: Disponível em `/api-docs`.

## Instalação
1. Clone o repositório ou copie os arquivos para seu ambiente.
2. Instale as dependências:
   ```powershell
   npm install express swagger-ui-express
   ```

## Execução
Para iniciar o servidor:
```powershell
node server.js
```
A API estará disponível em `http://localhost:3000`.

## Endpoints
- `POST /register` — Registro de usuário
- `POST /login` — Login
- `GET /users` — Consulta de usuários
- `POST /transfer` — Realizar transferência
- `GET /transfers` — Consultar transferências
- `GET /api-docs` — Documentação Swagger

## Testes
Para testar a API com Supertest, importe o arquivo `app.js` em seus testes sem executar o método `listen()`.

## Observações
- O banco de dados é em memória, os dados são perdidos ao reiniciar o servidor.
- O campo `favorecido` deve ser informado no registro do usuário para habilitar transferências acima de R$ 5.000,00.

## Exemplo de registro de usuário
```json
{
  "username": "joao",
  "password": "123456",
  "favorecido": true
}
```

## Exemplo de transferência
```json
{
  "from": "joao",
  "to": "maria",
  "amount": 4000
}
```
