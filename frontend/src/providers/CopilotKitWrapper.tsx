import { CopilotKit } from "@copilotkit/react-core/v2";
import React, { useEffect, useState } from "react";
import { demonstrationCatalog } from "../catalog/Renderers";
import { ServerStatusContext } from "./ServerStatusContext";

interface CopilotKitWrapperProps {
  children: React.ReactNode;
}

export function CopilotKitWrapper({ children }: CopilotKitWrapperProps) {
  const [isConnected, setIsConnected] = useState(true);

  // Ping Fastify Gateway server status on port 4000
  useEffect(() => {
    const checkConnection = () => {
      fetch("http://localhost:4000/copilotkit/info")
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

  return (
    <CopilotKit
      runtimeUrl="http://localhost:4000/copilotkit"
      useSingleEndpoint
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
