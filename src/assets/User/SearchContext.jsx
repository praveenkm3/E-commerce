import { createContext, useCallback, useContext, useMemo, useState } from "react";

const searchContext = createContext({
  searchText: "",
  addSearch: () => {},
  removeSearch: () => {},
});

export function SearchContextProvider({ children }) {
  const [searchText, setSearch] = useState("");
  const addSearch = useCallback((value) => setSearch(value), []);
  const removeSearch = useCallback(() => setSearch(""), []);
  const value = useMemo(
    () => ({ searchText, addSearch, removeSearch }),
    [searchText, addSearch, removeSearch],
  );

  return (
    <searchContext.Provider value={value}>{children}</searchContext.Provider>
  );
}

export default function UseSearch() {
  return useContext(searchContext);
}

