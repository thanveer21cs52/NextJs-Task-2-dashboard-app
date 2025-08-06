"use client"
import { useQuery } from '@tanstack/react-query';
import React, { useContext, useEffect } from 'react'
import { UserContext } from './Usercontext';
async function fetchusers() {
  const res = await fetch("https://dummyjson.com/users");
  const result = await res.json();
  return result.users;
}

export default function Fetchusersdata() {

    const { userData, setUserData } = useContext(UserContext);
    const { data = [], isLoading } = useQuery({
        queryKey: ["users"],
        queryFn: fetchusers,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
      });
      useEffect(()=>{
        if(data.length > 0 && !isLoading && userData.length === 0){
           setUserData(data)}

        
       
    
        
  

      },[data])
     
    
  return null
}
