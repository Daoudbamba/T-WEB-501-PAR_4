import { useLogout } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { LogOut, Menu } from "lucide-react"
import { useSidebar } from "@/contexts/SidebarContext"

const Navbar  = () => {
    const logoutMutation = useLogout()
    const { toggle } = useSidebar()

    const handleLogout = () => {
        logoutMutation.mutate()
    }

    return (
        <nav className="fixed top-0 z-50 w-full bg-gray-800 border-b border-gray-700">
            <div className="px-3 py-3 lg:px-5 lg:pl-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center justify-start">
                        <button
                            onClick={toggle}
                            type="button"
                            className="inline-flex items-center p-2 text-sm text-gray-400 rounded-lg sm:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
                        >
                            <span className="sr-only">Open sidebar</span>
                            <Menu className="w-6 h-6" />
                        </button>
                        <a href="/" className="flex ml-2 md:mr-24">
                            <span
                                className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap text-white">
                                JobBoard Admin
                            </span>
                        </a>
                    </div>
                    <div className="flex items-center">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleLogout}
                            disabled={logoutMutation.isPending}
                        >
                            <LogOut className="mr-2 h-4 w-4"/>
                            {logoutMutation.isPending ? "Logging out..." : "Logout"}
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;