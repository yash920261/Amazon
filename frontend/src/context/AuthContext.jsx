import { useState } from "react";
import { useContext } from "react";
import { createContext } from "react";
import apiHelper from "../utils/api.js";

const authContext = createContext();

export function AuthProvider({ children }){

  let [user, setUser] = useState(()=>{
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function login(userData, token){
    localStorage.setItem('user',JSON.stringify(userData));
    localStorage.setItem('token', token);

    setUser(userData);
  }

  function logout(){
    fetch('/api/auth/logout',{
      method:'POST',
      headers: apiHelper()
    }).then(()=>{
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    })

    setUser(null);

  }

  return (
    <authContext.Provider value={{
      user,
      login,
      logout,
      isLoggedIn : !! user
    }}>
      {children}
    </authContext.Provider>
  );
}

export function useAuth(){
  return useContext(authContext);
}