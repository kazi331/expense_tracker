import { invoiceStats } from "@/_data";
import { State } from "@/lib/types";
import { currency } from "@/lib/utils";
import { Banknote } from "lucide-react";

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