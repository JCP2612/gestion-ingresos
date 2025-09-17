import { Card, CardTitle } from "@/components/ui/card";
import { FileChartColumn, Users, Wallet } from "lucide-react";
import { useRouter } from "next/router";

export default function Dashboard() {
    const router = useRouter();
    const cards = [
        { title: 'Ingresos y Gastos', icon: Wallet, href: '/transactions' },
        { title: 'Usuarios', icon: Users, href: '/users' },
        { title: 'Reportes', icon: FileChartColumn, href: '/reports' },
    ]

    const handleClickCard = (href: string) => {
        router.push(href);
    }

    return (
        <div className="h-full w-full flex items-center justify-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mx-auto">
                {cards.map((card, index) => (
                    <Card key={index}
                        className="flex flex-col items-center justify-center p-8 text-center shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                        onClick={() => handleClickCard(card.href)}>
                        <card.icon className="h-10 w-10 mb-2" />
                        <CardTitle className="text=lg font-semibold">{card.title}</CardTitle>
                    </Card>
                ))}
            </div>
        </div>
    )
}