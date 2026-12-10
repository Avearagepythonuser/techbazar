import { useContext } from "react"
import { CategContext } from "../context/CategContext"
import { useForm } from 'react-hook-form';
import { UserContext } from "../context/UserContext";
import { addProduct, uploadFiles } from "../api";
import Swal from "sweetalert2";
import axios from "axios";


export function AddProduct() {
    const { user } = useContext(UserContext)
    const { categories, conditions } = useContext(CategContext)
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const addNewProduct = async (data) => {
        const images = Array.from(data.images)
        try {
            const urls = await uploadFiles(images)
            const newProduct = { ...data, uid: user.uid, images: [...urls.map(url => url.url)] }
            await addProduct(newProduct)
            Swal.fire("Sikeres hozzáadás")
        } catch (error) {
            console.log(error)
            Swal.fire("Sikertelen hozzáadás!")
        }
    }


    return (
        <div className="text-black flex flex-col items-center gap-2">
            <h1 className="text-2xl mt-4">Hirdetés feladása</h1>
            <form onSubmit={handleSubmit(addNewProduct)}>
                <fieldset className="fieldset">
                    <label className="label text-black" htmlFor="name">Termék neve *</label>
                    <input type="text" id="name" {...register("title", { required: "A termék neve kötelező" })} className="input" />
                    {errors.title && <p className="text-sm text-error">{errors.title.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <label className="label">Kategória *</label>
                    <select className="select" {...register("categoryId", { required: "Válassz kategóriát!" })}>
                        {categories && categories.map(obj => <option key={obj.id} value={obj.id}>{obj.name}</option>)}
                    </select>
                    {errors.categoryId && <p className="text-sm text-error">{errors.categoryId.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <label className="label">Állapot *</label>
                    <select className="select" {...register("contidionId", { required: "Válassz kategóriát!" })}>
                        {conditions && conditions.map(obj => <option key={obj.id} value={obj.id}>{obj.type}</option>)}
                    </select>
                    {errors.contidionId && <p className="text-sm text-error">{errors.contidionId.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <label className="label" htmlFor="price">Termék ára *</label>
                    <input type="price" id="price" {...register("price", { required: "A termék ára kötelező", min: { value: 1, message: "Az ár legalább 1 Ft!" } })} className="input" />
                    {errors.price && <p className="text-sm text-error">{errors.price.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <label className="label" htmlFor="price">Termék leírása *</label>
                    <textarea {...register("description", { required: "A termék leírása kötelező", minLength: { value: 10, message: "Legalább 10 karaktert meg kell adjál!" } })} className="textarea" />
                    {errors.description && <p className="text-sm text-error">{errors.description.message}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <label className="label" htmlFor="price">Képek *</label>
                    <input type="file" multiple className="file-input" {...register("images", { required: "Kép megadása kötelező" })} />
                </fieldset>

                <button type="submit" className="btn btn-primary">Hírdetés közzététele</button>
                <button type="button" className="btn bg-red-600 text-white" onClick={() => reset()}>Törlés</button>
            </form>
        </div>
    )
}