# CopilotKit Runtime Gateway (Fastify)

Servidor de **Gateway de Runtime** construído com **Fastify** para atuar como a **2ª Camada (Intermediária)** em arquiteturas de produção do CopilotKit v2 (100% MIT Open Source).

## 🎯 Função deste Serviço
1. **Ocultar Credenciais:** Impede o vazamento de chaves de API para o frontend.
2. **Autenticação:** Permite validar tokens JWT/Cookies antes de repassar requisições aos agentes.
3. **100% MIT:** Elimina dependências de licenças Enterprise e permite Self-Hosting gratuito.

## 🚀 Como Rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento (com reload automático)
npm run dev
```

O servidor escutará na porta `4000` em `http://localhost:4000/copilotkit`.
