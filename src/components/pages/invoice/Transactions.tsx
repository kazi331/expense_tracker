import { recentTransactions } from "@/_data";
import { TransactionType } from "@/lib/types";
import { Plus } from "lucide-react";
import Image from "next/image";

export default function Transactions() {
    return (
        <div className="mt-4 mb-2">
            <div className="flex items-center justify-between">
                <p className="text-lg font-semibold">Create invoice</p>
                <button className="bg-gray-100 rounded-lg p-3 cursor-pointer">
                    <Plus className="size-4" />
                </button>
            </div>
            <p className="text-gray-500">Latest Transactions</p>
            <div className="grid grid-cols-3 gap-2">
                {
                    recentTransactions.map(item => <TransactionItem transaction={item} key={item.id} />)
                }
            </div>
        </div>
    )
}

const TransactionItem = ({ transaction }: { transaction: TransactionType }) => {
    return (<div className="my-4 flex items-center justify-start gap-x-3 p-1.5 rounded-lg bg-gray-100">
        <div className="size-8 border border-gray-300 rounded-full bg-gray-300">
            <Image src={transaction.avatar} alt="avatar" width={48} height={48} className="rounded-full" />
        </div>
        <div>
            <h3 className="text-sm font-semibold text-primary">{transaction.name}</h3>
            <p className="text-xs text-gray-500">{transaction.email}</p>
        </div>
    </div>)
}