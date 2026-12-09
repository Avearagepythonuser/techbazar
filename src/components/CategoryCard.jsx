import * as Icons from "react-icons/fa6" 
import { FaQuestion } from "react-icons/fa";

export function CategoryCard({ data }) {
    const Icon = Icons[data.icon] || FaQuestion

    return (
        <div className="card card-border bg-slate-600 flex text-white">
            <div className="card-body">
                <Icon size={40}/>
                <h2 className="card-title text-amber-400">{data.name}</h2>
                <p>{data.description}</p>
            </div>
        </div>
    )
}