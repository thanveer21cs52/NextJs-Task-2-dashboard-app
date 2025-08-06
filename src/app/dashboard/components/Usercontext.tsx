"use client"
import React, { createContext, useContext, useState } from 'react'
type userContextType = {
    userData: [];
    setUserData: (value: []) => void;
}

export const UserContext = createContext<userContextType>({
     userData: [],
    setUserData: (value: []) => {}
});

function Usercontextprovider({children}: {children: React.ReactNode}) {
    const [userData, setUserData] = useState<[]>([]);

  return (
    <UserContext.Provider value={{ userData, setUserData }}>
        {children}

    </UserContext.Provider>
  )
}

export default Usercontextprovider