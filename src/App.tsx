import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./components/AppSidebar";

function App({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider
      style={{ "--sidebar-width": "500px" } as React.CSSProperties}
    >
      <AppSidebar />
      <main className="p-4 w-full flex-1 flex flex-col min-h-0 overflow-hidden">
        <SidebarTrigger />

        <div className="flex-1 w-full h-full min-h-0 overflow-hidden flex flex-col">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}

export default App;
