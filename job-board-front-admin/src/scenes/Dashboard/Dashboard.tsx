import Sidebar from "components/Sidebar/Sidebar";
import Navbar from "components/Navbar/Navbar";
import { Outlet } from "react-router";
import { SidebarProvider } from "@/contexts/SidebarContext";

function Dashboard() {
    return (
        <SidebarProvider>
            <Navbar></Navbar>
            <Sidebar></Sidebar>
            <div className="sm:ml-64">
                <div className="mt-16 sm:mt-14">
                    <Outlet />
                </div>
            </div>
        </SidebarProvider>
    );
}

export default Dashboard;