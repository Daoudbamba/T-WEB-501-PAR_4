import { Link } from "react-router-dom";
import { useSidebar } from "@/contexts/SidebarContext";
import { LayoutDashboard, Users, ClipboardList, Tag, Building2, Briefcase } from "lucide-react";

function Sidebar() {
    const { isOpen, close } = useSidebar();

    return (
        <>
            {/* Background*/}
            {isOpen && (
                <div
                    className="fixed inset-0 z-30 bg-gray-900/50 sm:hidden"
                    onClick={close}
                ></div>
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                } bg-gray-800 border-r border-gray-700 sm:translate-x-0`}
                aria-label="Sidebar"
            >
                <div className="h-full px-3 pb-4 overflow-y-auto bg-gray-800">
                <ul className="space-y-2 font-medium">
                    <li>
                        <Link
                            to="/"
                            className="flex items-center p-2 text-white rounded-lg hover:bg-gray-700 group"
                        >
                            <LayoutDashboard className="w-5 h-5 text-gray-400 transition duration-75 group-hover:text-white" />
                            <span className="ms-3">Dashboard</span>
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/users"
                            className="flex items-center p-2 text-white rounded-lg hover:bg-gray-700 group"
                        >
                            <Users className="shrink-0 w-5 h-5 text-gray-400 transition duration-75 group-hover:text-white" />
                            <span className="flex-1 ms-3 whitespace-nowrap">Users</span>
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/applications"
                            className="flex items-center p-2 text-white rounded-lg hover:bg-gray-700 group"
                        >
                            <ClipboardList className="shrink-0 w-5 h-5 text-gray-400 transition duration-75 group-hover:text-white" />
                            <span className="flex-1 ms-3 whitespace-nowrap">Applications</span>
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/categories"
                            className="flex items-center p-2 text-white rounded-lg hover:bg-gray-700 group"
                        >
                            <Tag className="shrink-0 w-5 h-5 text-gray-400 transition duration-75 group-hover:text-white" />
                            <span className="flex-1 ms-3 whitespace-nowrap">Categories</span>
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/companies"
                            className="flex items-center p-2 text-white rounded-lg hover:bg-gray-700 group"
                        >
                            <Building2 className="shrink-0 w-5 h-5 text-gray-400 transition duration-75 group-hover:text-white" />
                            <span className="flex-1 ms-3 whitespace-nowrap">Companies</span>
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/job-offers"
                            className="flex items-center p-2 text-white rounded-lg hover:bg-gray-700 group"
                        >
                            <Briefcase className="shrink-0 w-5 h-5 text-gray-400 transition duration-75 group-hover:text-white" />
                            <span className="flex-1 ms-3 whitespace-nowrap">Job Offers</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </aside>
        </>
    );
}

export default Sidebar;