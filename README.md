# Serviço de envio de e-mail

**Node.js · Express · TypeScript**

A rota de envio delega a requisição ao controlador. O repositório de e-mail separa a integração do código HTTP.

## Por onde começar

- [src/routes.ts](./src/routes.ts)
- [src/controller/sendEmailController.ts](./src/controller/sendEmailController.ts)
- [src/repositories/EmailRepositories.ts](./src/repositories/EmailRepositories.ts)

## Execução local

```bash
npm install
npm run dev
```

## Como conferir

Configure as dependências de Firebase e e-mail em ambiente de teste. Verifique `GET /` antes de exercitar `POST /sendemail`. Use uma caixa de captura local para evitar entregas reais.
