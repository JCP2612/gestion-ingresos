import { Sidebar, SidebarHeader, SidebarContent, SidebarMenuButton } from "../../ui";
import { useRouter } from "next/router";

export const SidebarNavigation = () => {
    const router = useRouter();
    const menuItems = [
        { label: 'Dashboard', href: '/dashboard', icon: '🏠' },
        { label: 'Ingresos y egresos', href: '/transactions', icon: '💰' },
        { label: 'Usuarios', href: '/users', icon: '👥' },
        { label: 'Reportes', href: '/reports', icon: '📊' }
    ]

    const handleNavigation = (href: string) => {
        router.push(href);
    }

    return (
        <Sidebar>
            <SidebarHeader>
                <h2>Bienvenido:</h2>
            </SidebarHeader>
            <SidebarContent>
                <nav>
                    {menuItems.map((item, index) => (
                        <SidebarMenuButton key={index} onClick={() => handleNavigation(item.href)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-gray-100 cursor-pointer transition-colors ${router.pathname === item.href ? 'bg-gray-200 font-semibold' : ''
                            }`}>
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </SidebarMenuButton>
                    ))}
                </nav>
            </SidebarContent>
        </Sidebar>
    )
}