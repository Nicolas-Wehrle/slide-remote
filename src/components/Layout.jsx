import { Outlet } from "react-router";
import AppHeader from "./AppHeader";

function Layout() {
    return (
        <>
            <AppHeader />
            <main>
                <Outlet />
            </main>
        </>
    );
}

export default Layout;