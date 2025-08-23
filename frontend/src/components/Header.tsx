"use client"

import { useContext, useEffect, useState } from "react"
import Link from "next/link"
import { Search, Menu, X, ChevronDown, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import AuthContext from "@/contexts/AuthContext"

export default function Header() {
  const { user, getUser } = useContext(AuthContext)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    (async () => {
      await getUser()
    })()
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">L</span>
            </div>
            <span className="font-bold text-xl">Logo</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Ana Sayfa
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              Hakkımızda
            </Link>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors">
                <span>Hizmetler</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link href="/services/web-design">Web Tasarım</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/services/development">Geliştirme</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/services/consulting">Danışmanlık</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              İletişim
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Ara..." className="pl-10 w-64" />
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            { user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors">
                  <span>{user.username}</span>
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
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/giris-yap">Giriş Yap</Link>
                </Button>
                <Button asChild>
                  <Link href="/kayit-ol">Kayıt Ol</Link>
                </Button>
              </>
            ) }
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="px-4 py-6 space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Ara..." className="pl-10 w-full" />
              </div>

              {/* Mobile Navigation Links */}
              <nav className="flex flex-col space-y-4">
                <Link
                  href="/"
                  className="text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Ana Sayfa
                </Link>
                <Link
                  href="/about"
                  className="text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Hakkımızda
                </Link>

                {/* Mobile Services */}
                <div className="space-y-2">
                  <span className="text-foreground font-medium">Hizmetler</span>
                  <div className="pl-4 space-y-2">
                    <Link
                      href="/services/web-design"
                      className="block text-muted-foreground hover:text-primary transition-colors py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Admin Panel
                    </Link>
                    <Link
                      href="/services/development"
                      className="block text-muted-foreground hover:text-primary transition-colors py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Geliştirme
                    </Link>
                    <Link
                      href="/services/consulting"
                      className="block text-muted-foreground hover:text-primary transition-colors py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Danışmanlık
                    </Link>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  İletişim
                </Link>
              </nav>

              {/* Mobile Auth Buttons */}
              <div className="flex flex-col space-y-3 pt-4 border-t">
                { user ? (
                  <div className="space-y-2">
                    <span className="text-foreground font-medium">{user.username}</span>
                    <div className="pl-4 space-y-2">
                      <Link
                        href="/services/web-design"
                        className="block text-muted-foreground hover:text-primary transition-colors py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Web Tasarım
                      </Link>
                      <Link
                        href="/services/development"
                        className="block text-muted-foreground hover:text-primary transition-colors py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Geliştirme
                      </Link>
                      <span
                        className="block text-muted-foreground hover:text-primary transition-colors py-1 text-red-600 cursor-pointer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Çıkış Yap
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    <Button variant="ghost" asChild className="justify-start">
                      <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                        <User className="h-4 w-4 mr-2" />
                        Giriş Yap
                      </Link>
                    </Button>
                    <Button asChild>
                      <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                        Kayıt Ol
                      </Link>
                    </Button>
                  </>
                ) }
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
