# Integração de Agent no Frontend (CopilotKit v2 & FastAPI)

Este documento explica como conectar o frontend React (Vite SPA) diretamente ao backend em Python (FastAPI + LangGraph) usando o protocolo **AG-UI**, resolvendo o erro de validação `422 Unprocessable Content`.

---

## 1. O Problema: Erro 422 (`runtime_info_fetch_failed`)

Ao utilizar a configuração padrão do CopilotKit apontando diretamente para o servidor FastAPI:

```tsx
// Configuração que causa erro
<CopilotKit runtimeUrl="http://localhost:8002">
  <CopilotChat agentId="lesson2_agent" />
</CopilotKit>
```

O console do navegador apresenta o seguinte erro de conexão:
> **Runtime info request failed with status 422**
> **Code:** `runtime_info_fetch_failed`

E o terminal do FastAPI registra:
```text
INFO: 127.0.0.1:xxxxx - "POST / HTTP/1.1" 422 Unprocessable Content
```

### Por que isso ocorre?
* **Protocolo da CopilotRuntime:** A propriedade `runtimeUrl` indica à biblioteca CopilotKit no React que o endpoint fornecido é um servidor de **Runtime** completo do CopilotKit (que responde a chamadas como `GET /info` e `POST /runs`).
* **Endpoint de Agente AG-UI:** O backend FastAPI, configurado com `add_langgraph_fastapi_endpoint(app=app, agent=agent, path="/")`, expõe uma rota direta de agente do **protocolo AG-UI** em `/`. Esse endpoint espera **exclusivamente** uma carga de dados do tipo `RunAgentInput` (que contém `threadId`, `messages`, `state`, etc.).
* **Falha de Validação:** Quando a biblioteca cliente do CopilotKit envia uma requisição para a raiz `/` tentando buscar informações do runtime, o corpo enviado não corresponde à estrutura do Pydantic `RunAgentInput`, fazendo com que o FastAPI retorne `422 Unprocessable Content` (Erro de Validação).

---

## 2. A Solução: `selfManagedAgents`

Dado que a arquitetura do projeto é composta apenas por um **React SPA (Vite)** e um **FastAPI Agent Backend** (sem um servidor intermediário Node.js para rodar a `CopilotRuntime`), a solução recomendada é fazer a conexão cliente-agente diretamente no frontend usando `selfManagedAgents`.

Isso ignora a necessidade de um intermediário e permite ao React consumir diretamente o protocolo AG-UI do FastAPI.

### Implementação Passo a Passo:

#### 1. Instalação das dependências necessárias no Frontend
Certifique-se de que os pacotes do AG-UI e UUID estão instalados:
```bash
npm install @ag-ui/langgraph uuid
```

#### 2. Configurar o Cliente no React ([App.tsx](file:///mnt/c0b6217c-c2f3-4c1f-8ba2-c8d177f718a9/development/personal/generative-ui/copilotkit-learning/frontend/src/App.tsx))
Instancie o agente cliente e passe-o para o provider `<CopilotKit>` usando a propriedade `selfManagedAgents`:

```tsx
import React, { useMemo } from 'react';
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { LangGraphHttpAgent } from "@ag-ui/langgraph";
import { v4 as uuidv4 } from "uuid";
import "@copilotkit/react-core/v2/styles.css";

function App() {
  // 1. Inicializar o agente AG-UI apontando diretamente para o FastAPI (porta 8002)
  const agent = useMemo(() => {
    return new LangGraphHttpAgent({
      url: 'http://localhost:8002',
      threadId: 'session-' + uuidv4(),
    });
  }, []);

  // 2. Mapear o agente dentro de um objeto memoizado estável
  const selfManagedAgents = useMemo(() => ({
    lesson2_agent: agent,
  }), [agent]);

  return (
    // 3. Informar o CopilotKit para usar o agente gerenciado
    <CopilotKit selfManagedAgents={selfManagedAgents}>
      <CopilotChat agentId="lesson2_agent" />
    </CopilotKit>
  );
}
```

> [!IMPORTANT]
> **Estabilidade de Objetos (`useMemo`):** É de extrema importância envelopar tanto o agente quanto o mapeamento `selfManagedAgents` em hooks `useMemo`. Recriar esses objetos em cada renderização causa um loop de atualizações no provedor do CopilotKit e pode quebrar o registro de renderizações.

---

## 3. Fluxo de Comunicação Esperado

Uma vez configurado corretamente com `selfManagedAgents`, o terminal do backend FastAPI deverá registrar requisições bem-sucedidas:

1. **Preflight CORS (`OPTIONS /`):** O navegador envia para testar permissões. Retorna `200 OK`.
2. **Chamada do Agente (`POST /`):** Executa o fluxo e realiza o streaming das respostas de volta para o chat. Retorna `200 OK`.

```text
INFO: 127.0.0.1:xxxxx - "OPTIONS / HTTP/1.1" 200 OK
INFO: 127.0.0.1:xxxxx - "POST / HTTP/1.1" 200 OK
```
