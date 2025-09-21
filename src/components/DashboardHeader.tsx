import { Bell, Search } from "lucide-react";

export default function DashboardHeader() {
    return (
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-primary text-3xl font-bold">Hello, James</h2>
            <div className="flex gap-x-2">
                <div className="relative">
                    <Search className="size-4 absolute top-1/2 left-4 -translate-y-1/2 text-gray-700" />
                    <input placeholder="Search..." className="bg-gray-100 px-4 py-2 rounded pl-10 focus:outline-0 text-gray-800" />
                </div>
                <button className="bg-gray-100 rounded-lg p-3 cursor-pointer">
                    <Bell className="size-4" />
                </button>
            </div>
        </div>
    )
}
