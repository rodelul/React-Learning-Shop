import { createContext, useContext, type ReactNode } from "react";

type ShoppingCartContextProps = {
    children: ReactNode
}

const ShoppingCardContext = createContext({})

export function useShoppingCart() {
    return useContext(ShoppingCardContext)
}

export function ShoppingCartProvider({children}: ShoppingCartContextProps) {
    return ( 
    <ShoppingCardContext.Provider value={{}}>
        {children}
    </ShoppingCardContext.Provider>
    )
}