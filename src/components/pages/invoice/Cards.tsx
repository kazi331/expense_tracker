import { Plus } from "lucide-react";
import Image from "next/image";

export default function Cards() {
    return (
        <div className="bg-gray-100 rounded-lg p-3">
            <div className="flex items-center justify-between">
                <p className="text-lg font-semibold text-primary">My Cards</p>
                <button className="bg-white rounded-lg p-3 cursor-pointer">
                    <Plus className="size-4" />
                </button>
            </div>
            <div className="w-full max-w-72 mx-auto py-4">
                <Image src="/images/card.png" alt="card" height={300} width={400} className="rounded-xl" />
            </div>
        </div>
    )
}
