import { createContext } from "react";

const StateContext = createContext();

const initialState = {
  menu: false,
};

export const ContextProvider = ({ childern }) => {
  return (
    <StateContext.Provider value={{ test: "test" }}></StateContext.Provider>
  );
};
