import { useEffect } from "react"
import { getCategories } from "../api"
import { useState } from "react"
import { CategoryCard } from "../components/CategoryCard"

export function Home() {
    const [categories, setCategories] = useState(null)


    useEffect(()=> {
        getCategories().then(setCategories)
    }, [])

    return (
        <div className="p-4 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4 mx-auto xl:max-w-10/12">
            {categories && categories.map(data => 
                <CategoryCard key={data.id} data={data}/>
            )}
        </div>
    )
}