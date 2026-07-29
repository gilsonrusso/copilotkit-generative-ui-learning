import { LangGraphHttpAgent } from "@ag-ui/langgraph";
import { CopilotKit } from "@copilotkit/react-core/v2";
import React, { useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { demonstrationCatalog } from "../catalog/Renderers";
import { ServerStatusContext } from "./ServerStatusContext";

interface CopilotKitWrapperProps {
  children: React.ReactNode;
}

export function CopilotKitWrapper({ children }: CopilotKitWrapperProps) {
  const [isConnected, setIsConnected] = useState(true);

  // Ping backend to monitor FastAPI server status (checking /docs route since / is POST-only)
  useEffect(() => {
    const checkConnection = () => {
      fetch("http://localhost:8002/docs")
        .then((res) => {
          if (res.ok) setIsConnected(true);
          else setIsConnected(false);
        })
        .catch(() => setIsConnected(false));
    };

    checkConnection();
    const interval = setInterval(checkConnection, 10000);
    return () => clearInterval(interval);
  }, []);

  // Initialize the LangGraph HTTP Agent pointing directly to the FastAPI backend
  const agent = useMemo(() => {
    return new LangGraphHttpAgent({
      url: "http://localhost:8002",
      threadId: "session-" + uuidv4(),
      // Enable automatic injection of the render_a2ui tool into the agent
      injectA2UITool: true,
    });
  }, []);

  // Wrap the agent in a stable memoized object for selfManagedAgents
  const selfManagedAgents = useMemo(
    () => ({
      lesson2_agent: agent,
    }),
    [agent],
  );

  return (
    <CopilotKit
      selfManagedAgents={selfManagedAgents}
      enableInspector
      a2ui={{
        catalog: demonstrationCatalog,
      }}
    >
      <ServerStatusContext.Provider value={isConnected}>
        {children}
      </ServerStatusContext.Provider>
    </CopilotKit>
  );
}
