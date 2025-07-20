import { Children, createContext, useEffect, useReducer } from "react";
import Reducer from "./reducer";

const INITIAL_STATE = {
  user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null,
  isFetching: false,
  errors: false,
};

export const context = createContext(INITIAL_STATE);

export const ContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(Reducer, INITIAL_STATE);
 
 useEffect(()=>{
 localStorage.setItem("user",JSON.stringify(state.user))
 },[state.user])
 
  return (
    <context.Provider
      value={{
        user: state.user,
        isFetching: state.isfetching,
        errors: state.errors,
        dispatch,
      }}
    >
      {children}
    </context.Provider>
  );
};
