"use client"
import { Mail, User } from "lucide-react";
import { ChangeEvent, useState } from "react";

export default function CreateTransaction() {
    const [values, setValues] = useState({
        name: '',
        email: '',
        item: {
            name: '',
            amount: 0
        }
    });

    const handleSubmit = () => {
        console.log(values);
    }

    return (
        <div className="border-t-2 border-t-gray-200 pt-2">
            <form >
                <div className="relative border-b border-b-gray-500">
                    <label htmlFor="name" className="w-32 absolute top-1/2 left-0 -translate-y-1/2 pr-1 border-r-2 border-r-gray-500 leading-4.5">Customer Name</label>
                    <input value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} id="name" type="text" placeholder="Enter Customer Name" className="py-2 px-4 w-full focus:outline-0 pl-34 pr-8" />
                    <span className="absolute top-1/2 right-0 -translate-y-1/2"><User className="text-gray-500" /></span>
                </div>
                <div className="relative border-b border-b-gray-500">
                    <label htmlFor="email" className="w-32 absolute top-1/2 left-0 -translate-y-1/2 pr-1 border-r-2 border-r-gray-500 leading-4.5">Customer Email</label>
                    <input value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} id="email" type="text" placeholder="Enter Customer Email" className="py-2 px-4 w-full focus:outline-0 pl-34 pr-8" />
                    <span className="absolute top-1/2 right-0 -translate-y-1/2"><Mail className="text-gray-500" /></span>
                </div>
                <div className="flex">
                    <div className="relative border-b border-b-gray-500">
                        <label htmlFor="item-name" className="w-32 absolute top-1/2 left-0 -translate-y-1/2 pr-1 border-r-2 border-r-gray-500 leading-4.5">Item Name</label>
                        <input value={values.item.name} onChange={(e) => setValues({ ...values, item: { ...values.item, name: e.target.value } })} id="item-name" type="text" placeholder="Item Name" className="py-2 px-4 w-full focus:outline-0 pl-34 pr-4" />
                    </div>
                    <div className="relative border-b border-b-gray-500">
                        <label htmlFor="item-amount" className="w-28 absolute top-1/2 left-0 -translate-y-1/2 pr-1 border-r-2 border-r-gray-500 leading-4.5">Item Amount</label>
                        <input value={values.item.amount} onChange={(e) => setValues({ ...values, item: { ...values.item, amount: Number(e.target.value) } })} id="item-amount" type="number" placeholder="Amount" className="py-2 px-4 w-full focus:outline-0 pl-30 pr-4" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                    <button type="button" className="rounded-lg bg-gray-300 p-4">Add More Details</button>
                    <button onClick={handleSubmit} type="button" className="rounded-lg bg-black text-white p-4">Send Money</button>
                </div>
            </form>
        </div>
    )
}
