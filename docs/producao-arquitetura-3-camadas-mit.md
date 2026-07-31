# Arquitetura de Produção 3-Tier (100% MIT Open Source)

Este documento descreve a arquitetura recomendada de **3 Camadas (3-Tier)** para implantação de aplicações CopilotKit + LangGraph em **produção**, operando **100% sob a Licença MIT (Open Source / Self-Hosted)**, sem a necessidade de chaves de licença pagas (`publicLicenseKey`) ou serviços de nuvem proprietários.

---

## 🏛️ Visão Geral da Arquitetura

Em ambiente de desenvolvimento local, é comum conectar o aplicativo React diretamente ao backend Python do agente. No entanto, para **produção**, a documentação oficial do CopilotKit orienta o uso de uma camada intermediária de **Gateway de Runtime (`CopilotRuntime`)**.

```mermaid
graph LR
    subgraph Cliente [1. Cliente / Frontend]
        A[React SPA / Next.js]
    end

    subgraph Gateway [2. Gateway de Runtime (Node.js/Fastify)]
        B[CopilotRuntime Gateway]
        B1[Autenticação / JWT]
        B2[Validação de Sessão]
        B3[CORS & Segredos]
    end

    subgraph AgentBackend [3. Backend de Agentes (Python)]
        C[FastAPI + LangGraph]
        C1[LLM / Ferramentas / A2UI]
    end

    A -->|1. runtimeUrl='/copilotkit'| B
    B -->|2. Conexão AG-UI SSE interna| C
```

---

## 🤔 Por que precisamos do 3º Serviço (`CopilotRuntime` Gateway)?

### 1. 🔒 Segurança de Chaves e Credenciais
Se o frontend React tentasse gerenciar ou se conectar diretamente aos agentes no cliente em produção, chaves de API (OpenAI, Anthropic, Google), dados sensíveis ou conexões diretas ficariam expostas no código do navegador do usuário. O gateway intermediário garante que **nenhuma chave de API é enviada para o cliente**.

### 2. 🔑 Autenticação e Autorização da Sessão
O endpoint do agente em Python não deve ser exposto publicamente sem proteção. Com o Gateway em Fastify/Node.js, você pode aplicar validações de autenticação (Cookies, Tokens JWT, OAuth) na rota `/copilotkit` **antes** que a requisição chegue ao agente.

### 3. 🆓 100% MIT Open Source (Sem Licença Pago / Sem avisos)
No CopilotKit v2:
- O uso de `selfManagedAgents` direto no frontend é considerado um recurso dev-only/Enterprise para SPAs.
- Ao rotear através da `CopilotRuntime` (`@copilotkit/runtime`), toda a biblioteca é **100% MIT Open Source**. Você pode hospedar em qualquer servidor (Docker, AWS, GCP, Vercel, Railway, Render) sem depender de licenças da CopilotKit Cloud.

### 4. 🔀 Desacoplamento e Escalabilidade
- **Frontend (React):** Cuida exclusivamente da interface de usuário e renderização Generativa (A2UI).
- **Gateway (Fastify):** Cuida do controle de rotas, sessão do usuário, CORS, controle de taxa (rate limiting) e gerenciamento de streaming SSE do CopilotKit.
- **Agent Server (Python FastAPI):** Cuida exclusivamente da lógica do agente, grafos do LangGraph, modelos de linguagem e ferramentas de negócio.

---

## 📂 Estrutura das 3 Camadas no Projeto

| Camada | Tecnologia | Diretório no Projeto | Função Principal |
| :--- | :--- | :--- | :--- |
| **1. Frontend** | React + Vite | `frontend/` | Interface visual do usuário, chat e renderização Generativa A2UI |
| **2. Gateway** | Node.js + Fastify | `gateway/` | Servidor `CopilotRuntime` (MIT), autenticação e controle de rotas |
| **3. Agente** | Python + FastAPI | `agent/` | Execução dos grafos do LangGraph e ferramentas de dados |

---

## 🚀 Como Executar as Camadas

1. **Backend do Agente (Python):**
   ```bash
   cd agent
   uv run main.py
   # Roda em http://localhost:8002
   ```

2. **Gateway de Runtime (Fastify):**
   ```bash
   cd gateway
   npm run dev
   # Roda em http://localhost:4000
   ```

3. **Frontend (React):**
   ```bash
   cd frontend
   npm run dev
   # Aponta runtimeUrl para http://localhost:4000/copilotkit
   ```
