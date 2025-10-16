import Sidebar from "components/Sidebar/Sidebar";
import Navbar from "components/Navbar/Navbar";
import { Outlet } from "react-router";

function Dashboard() {
    return (
        <>
            <Navbar></Navbar>
            <div className="flex flex-row">
                <Sidebar></Sidebar>
                <div className="flex-1">
                    <Outlet />
                </div>
            </div>
        </>
    );
}

export default Dashboard;