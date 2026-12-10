import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useLocation, useNavigate } from "react-router";
import { auth } from "../firebase";
import { saveUser } from "../api";

const provider = new GoogleAuthProvider()

export function Login() {

    const navigate = useNavigate()
    const location = useLocation()

    const handleLogin = async ()=> {
        try {
            const result = await signInWithPopup(auth, provider)
            const success = await saveUser(result.user)
            if (success) navigate(location.state?.from ?? "/", { replace: true });
            else console.log("Nem sikerült az user mentése")
        } catch (error) {
            console.log("Bejelentkezési hiba: ", error);
        }
    }

    return (
        <div className="m-4 mx-auto flex justify-center">
            <button className="btn btn-primary" onClick={handleLogin}>Bejelentkezés Google fiókkal</button>
        </div>
    )
}