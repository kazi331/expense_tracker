import DashboardHeader from "@/components/DashboardHeader";
import Sidebar from "@/components/shared/Sidebar";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div>
            <div className="fixed top-0 left-0 bottom-0"> <Sidebar /></div>
            <main className="ml-64 p-4">
                <DashboardHeader />
                {children}
            </main>
        </div>
    )
}
