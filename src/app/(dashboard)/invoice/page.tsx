import Cards from "@/components/pages/invoice/Cards";
import CreateTransaction from "@/components/pages/invoice/CreateTransaction";
import Stats from "@/components/pages/invoice/Stats";
import TransactionHistory from "@/components/pages/invoice/TransactionHistory";
import Transactions from "@/components/pages/invoice/Transactions";

export default function Invoice() {
    return (
        <div className="flex gap-6">
            <div className="w-8/12">
                <Stats />
                <Transactions />
                <CreateTransaction />
            </div>
            <div className="w-4/12">
                <Cards />
                <TransactionHistory />
            </div>
        </div>
    )
}
