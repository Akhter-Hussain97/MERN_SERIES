import {useState, createContext, useContext } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken]=useState(localStorage.getItem('token'));
  const [user, setUser]=useState("");
  const storeTokenInLS = (serverToken) => {
    setToken(serverToken);
    localStorage.setItem("token", serverToken);
  };
  const isLoggedIn = !!token;
  const LogoutUser = () => {
    setToken("");
    localStorage.removeItem("token");
  };
   const userAuthentication=async()=>{
        try{
          const response=await fetch("http://localhost:5000/api/auth/user",{
          method: "GET",
          headers:{
            Authorization:`Bearer ${token}`,
          },
        });
        if(response.ok){
          const data= await response.json();
          console.log(data);
          setUser(data.userData);
        }
      }
        catch(err){
        console.err("error fetching user data");
        }
   }
   useffect(()=>{
      userAuthentication();

   },[]);
  return (
    <AuthContext.Provider value={{ storeTokenInLS, LogoutUser, isLoggedIn, user}}>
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


