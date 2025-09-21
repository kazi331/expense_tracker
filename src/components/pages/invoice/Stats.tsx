import { currency } from "@/lib/utils";
import { Banknote } from "lucide-react";

interface State {
    title: string;
    date: string;
    balance: number;
    bg: string;
    parcentage: number
}

const invoiceStats: State[] = [
    { title: "Balance", date: 'November 2022', balance: 18345, bg: '#C5CBFF', parcentage: 76 },
    { title: "Income", date: 'December 2025', balance: 15634, bg: '#E1E7E9', parcentage: 56 },
    { title: "Expenses", date: 'August 2023', balance: 12654, bg: '#F4D1DD', parcentage: 86 },
]

export default function Stats() {
    return (
        <div className="grid grid-cols-3 gap-2">
            {
                invoiceStats.map((item, index) => <InvoiceItem key={index} state={item} />)
            }
        </div>
    )
}


const InvoiceItem = ({ state }: { state: State }) => {
    return (<div className={`p-4 text-primary rounded-xl aspect-square`} style={{ backgroundColor: state.bg }}>
        <div className="size-10 rounded-full overflow-hidden p-0.5 mb-10"
            style={{
                background: `conic-gradient(#1c1c1c ${state.parcentage}%, #ccc 0%)`,
            }}
        >
            <div className="w-full h-full rounded-full flex items-center justify-center" style={{ backgroundColor: state.bg }}>
                <Banknote className="" />
            </div>
        </div>
        <p className="text-lg font-semibold">{state.title}</p>
        <p className="text-sm my-1">{state.date}</p>
        <code className="text-lg font-bold ">{currency(state.balance)}</code>
    </div>)
}