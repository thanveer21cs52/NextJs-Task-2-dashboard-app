"use client"
import React, { createContext, useContext, useState } from 'react'
type searchContextType = {
    searchValue: string;
    setSearchValue: (value: string) => void;
}

export const SearchContext = createContext<searchContextType>({
    searchValue: '',
    setSearchValue: (value: string) => {}
});

function Searchcontextprovider({children}: {children: React.ReactNode}) {
    const [searchValue, setSearchValue] = useState<string>('');

  return (
    <SearchContext.Provider value={{ searchValue, setSearchValue }}>
        {children}

    </SearchContext.Provider>
  )
}

export default Searchcontextprovider