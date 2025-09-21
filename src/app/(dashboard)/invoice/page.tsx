import CreateTransaction from "@/components/pages/invoice/CreateTransaction";
import Stats from "@/components/pages/invoice/Stats";
import Transactions from "@/components/pages/invoice/Transactions";

export default function Invoice() {
    return (
        <div>
            <Stats />
            <Transactions />
            <CreateTransaction />
        </div>
    )
}
