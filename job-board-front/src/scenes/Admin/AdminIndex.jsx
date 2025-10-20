import AdminNavbar from "./components/AdminNavbar/AdminNavbar.jsx";
import AdminSidebar from "./components/AdminSidebar/AdminSidebar.jsx";

function AdminIndex() {
    return (
        <>
            <AdminNavbar></AdminNavbar>
            <main className="flex flex-row">
                <AdminSidebar></AdminSidebar>
                <div className="flex-1">

                </div>
            </main>
        </>
    );
}

export default AdminIndex;