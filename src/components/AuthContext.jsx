import React, { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()
export function useAuth(){return useContext(AuthContext)}

export function AuthProvider({children}){
  const [user, setUser] = useState(()=>{
    try{ const u = localStorage.getItem('user'); return u? JSON.parse(u): null }catch(e){return null}
  })
  const navigate = useNavigate()

  function signup({name,email,password}){
    // store simple user list
    const users = JSON.parse(localStorage.getItem('users')||'[]')
    if(users.find(u=>u.email===email)){
      throw new Error('User exists')
    }
    const newUser = {id:Date.now(), name, email, password}
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))
    localStorage.setItem('user', JSON.stringify(newUser))
    setUser(newUser)
    navigate('/')
  }

  function login({email,password}){
    const users = JSON.parse(localStorage.getItem('users')||'[]')
    const found = users.find(u=>u.email===email && u.password===password)
    if(!found) throw new Error('Invalid credentials')
    localStorage.setItem('user', JSON.stringify(found))
    setUser(found)
    navigate('/')
  }

  function logout(){
    localStorage.removeItem('user')
    setUser(null)
    navigate('/')
  }

  return (
    <AuthContext.Provider value={{user, signup, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}
