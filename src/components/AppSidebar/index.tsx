import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ItemComponent } from "./components/Item";

export function AppSidebar() {
  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };
  return (
    <Sidebar>
      <SidebarHeader>
        <Button size="icon" variant="outline" onClick={toggleTheme}>
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroupLabel>Favorites</SidebarGroupLabel>
        <SidebarGroupContent className="flex flex-col gap-2 p-2">
          <ItemComponent
            title="Favorite 1"
            description="Favorite 1 description."
          />
        </SidebarGroupContent>
        <SidebarGroupLabel>Locations</SidebarGroupLabel>
        <SidebarGroupContent className="flex flex-col gap-2 p-2">
          <ItemComponent
            title="Location 1"
            description="Location 1 description."
          />
        </SidebarGroupContent>
        <SidebarGroupLabel>Itens</SidebarGroupLabel>
        <SidebarGroupContent className="flex flex-col gap-2 p-2">
          <ItemComponent title="Item 1" description="Item 1 description." />
          <ItemComponent title="Item 2" description="Item 2 description." />
        </SidebarGroupContent>

        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
