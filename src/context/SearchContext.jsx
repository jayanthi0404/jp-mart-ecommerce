// import React, { createContext, useContext, useState } from "react";

// const SearchContext = createContext();

// export const SearchProvider = ({ children }) => {

//     const [searchText, setSearchText] = useState("");

//     return (
//         <SearchContext.Provider
//             value={{ searchText, setSearchText }}
//         >
//             {children}
//         </SearchContext.Provider>
//     );
// };

// export const useSearch = () => {
//     return useContext(SearchContext);
// };

import { createContext, useContext, useState } from "react";

const SearchContext = createContext(null);

export const SearchProvider = ({ children }) => {
  const [searchText, setSearchText] = useState("");

  return (
    <SearchContext.Provider value={{ searchText, setSearchText }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);

  if (context === null) {
    throw new Error("useSearch must be used inside SearchProvider");
  }

  return context;
};