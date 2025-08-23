"use client"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { DropdownMenu } from "@radix-ui/react-dropdown-menu"
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useContext, useEffect, useState } from "react"
import AuthContext from "@/contexts/AuthContext"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, getUser } = useContext(AuthContext)
  const [loading, setLoading] = useState(true)  

  useEffect(() => {
    (async () => {
      await getUser()
      setLoading(false)
    })()
  }, [])

  if(loading) return <div>Loading...</div>

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <div className="p-4 bg-sidebar flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors">
              <span>{user?.username}</span>
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <Link href="/admin">Admin Panel</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/services/development">Geliştirme</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span className="cursor-pointer text-red-600" onClick={() => console.log('logout')}>Çıkış Yap</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="p-4 m-2 border border-sidebar">
          {children}
        </div>
      </main>
    </SidebarProvider>
  )
}