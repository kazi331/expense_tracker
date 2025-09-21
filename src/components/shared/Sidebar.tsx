"use client"
import { ArrowRightLeft, CreditCard, FileText, Globe, Headphones, LayoutDashboard, Mail, MessageSquareDiff, Settings } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

const sidebarItems = {

    main: [
        { name: 'Dashboard', href: '/', icon: <LayoutDashboard /> },
        { name: 'Invoice', href: '/invoice', icon: <FileText /> },
        { name: 'Transaction', href: '/transaction', icon: <ArrowRightLeft /> },
        { name: 'Payment', href: '/payment', icon: <CreditCard /> },
        { name: 'Inbox', href: '/inbox', icon: <Mail /> },
        { name: 'Settings', href: '/settings', icon: <Settings /> },
        { name: 'History', href: '/history', icon: <MessageSquareDiff /> },
    ],
    footer: [
        { name: 'Support', href: '/support', icon: <Headphones /> },
        { name: 'Community', href: '/community', icon: <Globe /> },
    ]

}

export default function Sidebar() {
    const pathname = usePathname();
    return (
        <div className="w-64 h-screen bg-white border-r border-r-gray-100 p-4 flex flex-col">
            {/* logo section */}
            <Link href="/" className="text-2xl font-bold py-3 flex gap-x-2 items-center text-primary">
                <Image src="/images/logo.svg" alt="Logo" width={32} height={32} className="inline-block" /> <span>Sinvoice</span>
            </Link>

            {/* user profile section */}
            <div className="my-4 flex items-center justify-start gap-x-2 p-2 rounded-lg bg-gray-100">
                <div className="size-10 border border-gray-300 rounded-full bg-gray-300">
                    <Image src="/images/avatar.png" alt="avatar" width={48} height={48} className="rounded-full" />
                </div>
                <div>
                    <h3 className="font-semibold text-primary">James Robert</h3>
                    <p className="text-xs text-gray-500">jamesrobert@gmail.com</p>
                </div>
            </div>

            {/* main nav items */}
            <nav className="flex-1">

                {sidebarItems.main.map((item, index) => (

                    <Link href={item.href} key={index} className={`flex items-center gap-x-2 p-2 ${pathname === item.href ? "text-primary" : "text-gray-500"} hover:text-primary`}>
                        {item.icon}
                        <span>{item.name}</span>
                    </Link>
                ))}
            </nav>

            {/* footer nav items */}
            <div className="mt-auto">
                {sidebarItems.footer.map((item, index) => (
                    <Link href={item.href} key={index} className={`flex items-center gap-x-2 p-2 ${pathname === item.href ? "text-primary" : "text-gray-500"} hover:text-primary`}>
                        {item.icon}
                        <span>{item.name}</span>
                    </Link>
                ))}
            </div>



        </div>
    )
}
