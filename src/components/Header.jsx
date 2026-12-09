import { NavLink, useNavigate } from "react-router";
import { FiLogIn } from "react-icons/fi";
import { GrTechnology } from "react-icons/gr";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { FiLogOut } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";

export function Header() {
    const navLinkClass = ({ isActive }) => `${isActive ? "text-amber-500" : ""} flex items-center hover:text-amber-200`
    const { user, logoutUser, isLoggedIn } = useContext(UserContext)
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logoutUser()
        navigate("/")
    }

    return (
        <header className="flex bg-slate-800 p-4 items-center justify-between text-white">
            <GrTechnology />
            <div className="flex gap-4 mr-2">
                <NavLink className={navLinkClass} to="/" >Kezdőlap</NavLink>
                <NavLink className={navLinkClass} to="/products">Termékek</NavLink>

                {isLoggedIn ?
                    <>
                        <NavLink to="/addProduct" className={navLinkClass}>Hírdetés feladása</NavLink>
                        <div className="w-10 rounded-full">
                            <img className="rounded-full" alt="user" src={user.photoURL.trim()} />
                        </div>
                        <button onClick={handleLogout}>
                            <FiLogOut />
                        </button>
                    </>
                    :
                    <NavLink className={navLinkClass} to="/login">
                        <FiLogIn />
                    </NavLink>
                }

            </div>
        </header>
    )
}