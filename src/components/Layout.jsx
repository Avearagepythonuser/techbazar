import { Outlet } from "react-router";
import { Header } from "./Header";

export function Layout() {

    return (
        <div className="min-h-screen">
            <Header/>
            <main className="min-h-full">
                <Outlet/>
            </main>
        </div>
    )
}