import { onAuthStateChanged, signOut } from 'firebase/auth'
import { useEffect } from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'

export const UserContext = createContext()

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setIsLoading(false)
        })
        return () => unsubscribe()
    }, [])

    const logoutUser = async () => {
        await signOut(auth)
    }

    return (
        <UserContext.Provider value={{ user, logoutUser, isLoggedIn: !!user, isLoading }}>
            {children}
        </UserContext.Provider>
    )
}

