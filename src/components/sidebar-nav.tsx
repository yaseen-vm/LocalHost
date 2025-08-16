'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FolderKanban, LayoutDashboard, Settings } from "lucide-react";
import { Logo } from "@/components/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  SidebarGroup,
  SidebarGroupLabel
} from "@/components/ui/sidebar";
import { mockProjects, mockUser } from "@/lib/mock-data";

export function SidebarNav() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/dashboard" passHref>
              <SidebarMenuButton isActive={isActive('/dashboard')}>
                <LayoutDashboard />
                Dashboard
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
             <Link href="/dashboard/projects" passHref>
              <SidebarMenuButton isActive={pathname.startsWith('/dashboard/projects')}>
                <FolderKanban />
                Projects
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
        
        <SidebarSeparator />
        
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarMenu>
            {mockProjects.map((project) => (
              <SidebarMenuItem key={project.id}>
                <Link href={`/dashboard/projects/${project.id}`} passHref>
                  <SidebarMenuButton size="sm" isActive={isActive(`/dashboard/projects/${project.id}`)}>
                    {project.name}
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <div className="flex items-center gap-3 p-2">
           <Avatar className="h-9 w-9">
              <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} data-ai-hint="avatar" />
              <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm">
                <span className="font-semibold text-foreground">{mockUser.name}</span>
                <span className="text-muted-foreground">{mockUser.email}</span>
            </div>
            <Button variant="ghost" size="icon" className="ml-auto">
                <Settings className="h-4 w-4" />
            </Button>
        </div>
      </SidebarFooter>
    </>
  );
}
