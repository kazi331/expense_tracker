import { Mail, User } from "lucide-react";

export default function CreateTransaction() {
    return (
        <div>
            <form>
                <div className="relative border-b border-b-gray-500">
                    <label htmlFor="name" className="absolute top-1/2 left-0 -translate-y-1/2 pr-1 border-r-2 border-r-gray-500 leading-4.5">Customer Name</label>
                    <input id="name" type="text" placeholder="Enter Customer Name" className="py-2 px-4 w-full focus:outline-0 pl-34 pr-8" />
                    <span className="absolute top-1/2 right-0 -translate-y-1/2"><User className="text-gray-500" /></span>
                </div>
                <div className="relative border-b border-b-gray-500">
                    <label htmlFor="email" className="absolute top-1/2 left-0 -translate-y-1/2 pr-1 border-r-2 border-r-gray-500 leading-4.5">Customer Email</label>
                    <input id="email" type="text" placeholder="Enter Customer Email" className="py-2 px-4 w-full focus:outline-0 pl-34 pr-8" />
                    <span className="absolute top-1/2 right-0 -translate-y-1/2"><Mail className="text-gray-500" /></span>
                </div>
                <div className="relative border-b border-b-gray-500">
                    <label htmlFor="item" className="absolute top-1/2 left-0 -translate-y-1/2 pr-1 border-r-2 border-r-gray-500 leading-4.5">Item Name</label>
                    <input id="item" type="text" placeholder="Enter Customer Name" className="py-2 px-4 w-full focus:outline-0 pl-34 pr-8" />
                    <span className="absolute top-1/2 right-0 -translate-y-1/2"><User className="text-gray-500" /></span>
                </div>
            </form>
        </div>
    )
}
