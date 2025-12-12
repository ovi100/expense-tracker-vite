import { createContext } from "react";

export const AppContext = createContext({});

const AppProvider = ({ children }) => {
  //const authInfo = useAuth();
  //const challanInfo = useChallan();
  const contextValues = {};
  return (
    <AppContext.Provider value={contextValues}>{children}</AppContext.Provider>
  );
};

export default AppProvider;