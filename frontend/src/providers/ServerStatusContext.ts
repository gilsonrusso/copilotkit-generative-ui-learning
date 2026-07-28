import { createContext, useContext } from 'react';

// Context for server connection status
export const ServerStatusContext = createContext<boolean>(true);

// Custom hook to consume the connection status
export const useServerStatus = () => useContext(ServerStatusContext);
