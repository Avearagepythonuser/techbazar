import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { getCategories, getConditions } from "../api";

export const CategContext = createContext()

export function CategProvider({ children }) {
    const [categories, setCategories] = useState(null)
    const [conditions, setConditions] = useState(null)

    useEffect(() => {
        getCategories().then(setCategories)
        getConditions().then(setConditions)
    }, [])

    return (
        <CategContext.Provider value={{ categories, conditions }}>
            {children}
        </CategContext.Provider>
    )
}