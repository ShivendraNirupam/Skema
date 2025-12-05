"use client"

import { CreditCardIcon, FolderOpenIcon, HistoryIcon, KeyIcon,  LogOutIcon, StarIcon } from "lucide-react"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSubButton, SidebarTrigger } from "./ui/sidebar"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { useEffect } from "react"


const menuItems = [
    {
        title: "Home",
        items: [
            {
                title: "WorkFlows",
                icon: FolderOpenIcon,
                url: "/workflow"
            },
            {
                title: "Credential",
                icon: KeyIcon,
                url: "/credential",
            },
            {
                title: "Execution",
                icon: HistoryIcon,
                url: "/execution",
            }
        ]
    }
]

export default function AppSidebar() {
    const router = useRouter()
    const pathname = usePathname()
    const logout = async() => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/auth/login")
                }
            }
        })
    }
    return (
        <Sidebar>
            <SidebarHeader>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild className="gap-x-4 h-10 px-4 py-6">
                        <Link href={"/workflow"} prefetch>
                            <p className="text-3xl italic font-bold">Skema</p>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarHeader>
            <SidebarContent>
                {menuItems.map((index) => (
                    <SidebarGroup key={index.title}>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {index.items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        tooltip={item.title}
                                        isActive={
                                            item.url === "/" ? pathname === "/" : pathname.startsWith(item.url)
                                        }
                                        asChild
                                        className="gap-x-4 h-10 px-4 m-2"
                                    >
                                        <Link href={item.url} prefetch>
                                            <item.icon className="size-4" />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ))}
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={"Upgrade to Pro"} className="gap-x-4 h-10 px-4">
                            <StarIcon className="h-4 w-4" />
                            <span>Upgrade to Pro</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={"Billing Portal"} className="gap-x-4 h-10 px-4">
                            <CreditCardIcon className="h-4 w-4" />
                            <span>Billing Portal</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={"Logout"} className="gap-x-4 h-10 px-4" onClick={logout}>
                            <LogOutIcon className="h-4 w-4" />
                            <span>Logout</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}