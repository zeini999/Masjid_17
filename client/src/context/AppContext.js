import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [programs, setPrograms] = useState([]);

  return (
    <AppContext.Provider value={{ programs, setPrograms }}>
      {children}
    </AppContext.Provider>
  );
};