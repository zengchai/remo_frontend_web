import React, { createContext, useContext, useState } from "react";

const StateContext = createContext();

const initialState = {
  menu: false,
};

export const ContextProvider = ({ childern }) => {
  return (
    <StateContext.Provider value={{ test: "test" }}></StateContext.Provider>
  );
};
