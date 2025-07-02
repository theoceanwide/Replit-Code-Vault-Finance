import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Vault } from "lucide-react";

export default function Header() {
  const { isAuthenticated, user } = useAuth();
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: "How It Works", href: "/how-it-works" },
    { name: "For Borrowers", href: "/for-borrowers" },
    { name: "For Lenders", href: "/for-lenders" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Vault className="text-vault-blue text-2xl mr-2" size={28} />
              <span className="text-xl font-bold text-vault-text">Vault Finance</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-vault-blue"
                      : "text-vault-gray hover:text-vault-blue"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6 space-x-3">
              {isAuthenticated ? (
                <>
                  <Link href="/dashboard">
                    <Button variant="ghost" className="text-vault-gray hover:text-vault-blue">
                      Dashboard
                    </Button>
                  </Link>
                  <Link href="/files">
                    <Button variant="ghost" className="text-vault-gray hover:text-vault-blue">
                      Documents
                    </Button>
                  </Link>
                  <a href="/api/logout">
                    <Button variant="ghost" className="text-vault-gray hover:text-vault-blue">
                      Logout
                    </Button>
                  </a>
                </>
              ) : (
                <>
                  <a href="/api/login">
                    <Button variant="ghost" className="text-vault-gray hover:text-vault-blue">
                      Login
                    </Button>
                  </a>
                  <a href="/api/login">
                    <Button className="bg-vault-blue hover:bg-vault-deep text-white">
                      Get Started
                    </Button>
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`px-3 py-2 text-base font-medium transition-colors ${
                        isActive(item.href)
                          ? "text-vault-blue"
                          : "text-vault-gray hover:text-vault-blue"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="border-t border-gray-200 pt-4 space-y-2">
                    {isAuthenticated ? (
                      <>
                        <Link href="/dashboard" onClick={() => setIsMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start">
                            Dashboard
                          </Button>
                        </Link>
                        <Link href="/files" onClick={() => setIsMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start">
                            Documents
                          </Button>
                        </Link>
                        <a href="/api/logout">
                          <Button variant="ghost" className="w-full justify-start">
                            Logout
                          </Button>
                        </a>
                      </>
                    ) : (
                      <>
                        <a href="/api/login">
                          <Button variant="ghost" className="w-full justify-start">
                            Login
                          </Button>
                        </a>
                        <a href="/api/login">
                          <Button className="w-full bg-vault-blue hover:bg-vault-deep text-white">
                            Get Started
                          </Button>
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
