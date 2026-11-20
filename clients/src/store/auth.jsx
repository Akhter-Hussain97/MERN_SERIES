import {useState, createContext, useContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken]=useState(localStorage.getItem('token'));
  const storeTokenInLS = (serverToken) => {
    return localStorage.setItem("token", serverToken);
  };
  let isLoggedIn=!!token;
  console.log(isLoggedIn);
 const LogoutUser=()=>{
     setToken("");
     return localStorage.removeItem('token');
 }
  return (
    <AuthContext.Provider value={{ storeTokenInLS, LogoutUser, isLoggedIn}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  if (!authContextValue) {
    throw new Error("useAuth used outside of the AuthProvider");
  }
  return authContextValue;
};



