import Cards from "@/components/pages/invoice/Cards";
import CreateTransaction from "@/components/pages/invoice/CreateTransaction";
import Stats from "@/components/pages/invoice/Stats";
import TransactionHistory from "@/components/pages/invoice/TransactionHistory";
import Transactions from "@/components/pages/invoice/Transactions";

export default function Invoice() {
    return (
        <div className="flex gap-6">
            <div className="w-3/5">
                <Stats />
                <Transactions />
                <CreateTransaction />
            </div>
            <div className="w-2/5">
                <Cards />
                <TransactionHistory />
            </div>
        </div>
    )
}
