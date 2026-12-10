import { addDoc, collection, doc, getDoc, getDocs, serverTimestamp, setDoc } from "firebase/firestore"
import { db } from "./firebase"
import axios from "axios"

const BACKEND_BASE_URL = "http://localhost:3000/api/"

export const getCategories = async () => {
    try {
        const result = await getDocs(collection(db, "categories"))
        if (!result.empty) {
            const categList = result.docs.map(doc => ({ id: doc.id, ...doc.data() }))
            return categList
        }
    } catch (error) {
        console.log(error)
    }
}

export const getConditions = async () => {
    try {
        const result = await getDocs(collection(db, "conditions"))
        if (!result.empty) {
            const conditionList = result.docs.map(doc => ({ id: doc.id, ...doc.data() }))
            return conditionList
        }
    } catch (error) {
        console.log(error)
    }
}

export const saveUser = async (user) => {
    try {
        const userRef = doc(db, "users", user.uid)
        const userDoc = await getDoc(userRef)
        if (!userDoc.exists()) {
            await setDoc(doc(db, "users", user.uid), {
                name: user.displayName,
                email: user.email,
                photoURL: user.photoURL,
                role: "user",
                createdAt: serverTimestamp()
            })
        }
        return true
    } catch (error) {
        console.log(error.message)
    }
}

export const addProduct = async (product) => {
    try {
        const docRef = await addDoc(collection(db, "products"), { ...product, createdAt: serverTimestamp() })
        return docRef
    } catch (error) {
        console.log(error)
    }
}

export const uploadFiles = async (images) => {
    const formData = new FormData()
    images.map(img => formData.append("images", img))
    try {
        return (await axios.post(BACKEND_BASE_URL + "upload", formData)).data
    } catch (error) {
        console.log(error)
    }
}

