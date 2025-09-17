import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { SidebarProvider } from "@/components/ui/sidebar";
import { SidebarNavigation } from "@/components/shared/navigation/sidebar";
import "@/styles/globals.css";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const pagesWithoutSidebar = ["/"];
  const showSidebar = !pagesWithoutSidebar.includes(router.pathname);


  if (!showSidebar) {
    return <Component {...pageProps} />;
  }

  return (
    <SidebarProvider>
      <div className={`${montserrat.variable} flex h-screen w-screen overflow-hidden`}>
        <SidebarNavigation />
        <main className={`${montserrat.variable} flex-1 bg-gray-50 min-h-screen overflow-auto p-6 `}>
          <h2 className="text-xl font-bold text-center">Sistema de gestión de ingresos y gastos</h2>
          <Component {...pageProps} />
        </main>
      </div>
    </SidebarProvider>
  );
}
