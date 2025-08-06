"use client"
import React, { createContext, useContext, useEffect, useState } from 'react'
type profileContextType = {
    profileData:any;
    setprofileData: (value: {}) => void;
}

export const  ProfileContext = createContext<profileContextType>({
     profileData: {},
    setprofileData: (value: {}) => {}
});


function Profilecontextprovider({children}: {children: React.ReactNode}) {
    const [profileData, setprofileData] = useState({});
      useEffect(() => {
    const saved = localStorage.getItem("cachedUserData");
    if (saved) {
      setprofileData(JSON.parse(saved));
    }
  }, []);

  // ⬇ Save to localStorage whenever it changes
  useEffect(() => {
    if (profileData) {
      localStorage.setItem("cachedUserData", JSON.stringify(profileData))
    }
  }, [profileData]);
 

  return (
    <ProfileContext.Provider value={{ profileData, setprofileData }}>
        {children}
    </ProfileContext.Provider>
  )
}

export default Profilecontextprovider