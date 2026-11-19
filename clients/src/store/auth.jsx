import { createContext } from "react";
export const AuthContext=createContext();
export const AuthProvider({children})=>{
    const storetokenintLS=(serverToken)=>{
        return localStorage.setItem('token', serverToken);
    };
    return (
        <AuthContext.Provider value={{storetokenintLS}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth=()=>{
    const authContextValue=useContext(AuthContext);
    if(!authContextValue){
        throw new Error('AuthContext used outside of the provider');
    }
    return authContextValue;
};