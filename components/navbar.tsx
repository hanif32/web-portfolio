"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Sparkles, Zap, ChevronDown } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [projectsOpen, setProjectsOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = ["home", "about", "projects", "projects-section", "contact"]
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) {
        setActiveSection(current === "projects-section" ? "projects" : current)
      }
    }

    // ✅ Perbaikan: tambahkan tipe MouseEvent
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [mounted])

  const closeMenus = () => {
    setIsOpen(false)
    setProjectsOpen(false)
  }

  // ✅ Perbaikan: tambahkan tipe string untuk parameter sectionId
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    closeMenus()
  }

  if (!mounted) return null

  return (
    <>
      {/* Mouse follower effect */}
      <div 
        className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.03), transparent 40%)`
        }}
      />
      
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
          scrolled 
            ? "bg-white/80 backdrop-blur-2xl border-b border-black/10 shadow-2xl"
            : "bg-transparent border-transparent shadow-none"
        }`}
        style={{
          boxShadow: scrolled
            ? "0 20px 60px -10px rgba(0,0,0,0.1), 0 0 100px -20px rgba(99,102,241,0.15)"
            : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            {/* Logo with enhanced animation */}
            <div 
              className="flex-shrink-0 group cursor-pointer relative"
              onClick={() => scrollToSection("home")}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-all duration-500" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                    <Sparkles className="h-6 w-6 text-white group-hover:animate-pulse" />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight">
                    Portfolio
                  </h1>
                  <div className="flex items-center gap-1.5">
                    <Zap className="h-3 w-3 text-indigo-600 animate-pulse" />
                    <span className="text-xs font-bold text-indigo-600 tracking-wider">PRO</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {["home", "about", "projects", "contact"].map((section) => (
                section === "projects" ? (
                  <div key={section} className="relative">
                    <button
                      onClick={() => setProjectsOpen((prev) => !prev)}
                      className={`group relative px-6 py-3 text-sm font-bold transition-all duration-300 rounded-xl overflow-hidden ${
                        activeSection === section
                          ? "text-white"
                          : "text-gray-700 hover:text-gray-900"
                      }`}
                      aria-haspopup="menu"
                      aria-expanded={projectsOpen}
                    >
                      {activeSection === section && (
                        <span className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-black rounded-xl animate-gradient-shift" />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        <span>💼</span>
                        Projects
                        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${projectsOpen ? "rotate-180" : ""}`} />
                      </span>
                      {activeSection !== section && (
                        <span className="absolute inset-0 bg-gray-100 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300 origin-center" />
                      )}
                    </button>
                    {projectsOpen && (
                      <div
                        className="absolute right-0 mt-3 w-56 bg-white/90 backdrop-blur-xl border border-black/10 shadow-2xl rounded-2xl p-2 z-50"
                        role="menu"
                      >
                        <button
                          onClick={() => scrollToSection("projects-section")}
                          className="w-full text-left px-4 py-3 text-sm font-bold rounded-xl text-gray-800 hover:bg-gray-100 transition-colors"
                          role="menuitem"
                        >
                          Portofolio Web
                        </button>
                        <Link
                          href="/editor_portofolio"
                          className="w-full text-left px-4 py-3 text-sm font-bold rounded-xl text-gray-800 hover:bg-gray-100 transition-colors"
                          role="menuitem"
                          onClick={closeMenus}
                        >
                          Portofolio Editor
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`group relative px-6 py-3 text-sm font-bold transition-all duration-300 rounded-xl overflow-hidden ${
                      activeSection === section
                        ? "text-white"
                        : "text-gray-700 hover:text-gray-900"
                    }`}
                  >
                    {activeSection === section && (
                      <span className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-black rounded-xl animate-gradient-shift" />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {section === "home" && "🏠"}
                      {section === "about" && "👤"}
                      {section === "contact" && "📧"}
                      {section.charAt(0).toUpperCase() + section.slice(1)}
                    </span>
                    {activeSection !== section && (
                      <span className="absolute inset-0 bg-gray-100 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300 origin-center" />
                    )}
                  </button>
                )
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                className="group relative ml-4 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white hover:shadow-2xl hover:shadow-gray-900/50 rounded-2xl px-8 py-6 font-bold text-sm transition-all duration-500 hover:scale-105 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 group-hover:rotate-180 transition-transform duration-500" />
                  Get in Touch
                </span>
                <div className="absolute inset-0 animate-shimmer-slow bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ backgroundSize: '200% 100%' }} />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="relative group text-black hover:bg-gray-100 rounded-xl p-3"
              >
                <div className="relative w-6 h-6">
                  <span className={`absolute top-1 left-0 w-full h-0.5 bg-gray-900 rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 top-2.5' : ''}`} />
                  <span className={`absolute top-2.5 left-0 w-full h-0.5 bg-gray-900 rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
                  <span className={`absolute top-4 left-0 w-full h-0.5 bg-gray-900 rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 top-2.5' : ''}`} />
                </div>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="md:hidden pb-6 animate-slide-down">
              <div className="relative space-y-3 bg-gradient-to-br from-white via-gray-50 to-white rounded-3xl p-6 shadow-2xl border-2 border-gray-900/10 backdrop-blur-xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-shimmer-slow" style={{ backgroundSize: '200% 100%' }} />
                
                {['home', 'about', 'projects', 'contact'].map((section, index) => (
                  section === "projects" ? (
                    <div key={section} className="space-y-2" style={{ animationDelay: `${index * 0.1}s` }}>
                      <button
                        onClick={() => setProjectsOpen((prev) => !prev)}
                        className={`group relative w-full text-left px-6 py-4 text-base font-bold rounded-2xl transition-all duration-500 overflow-hidden ${
                          activeSection === section
                            ? "bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white shadow-xl scale-105"
                            : "text-gray-700 hover:bg-gray-100 hover:scale-102"
                        }`}
                        aria-haspopup="menu"
                        aria-expanded={projectsOpen}
                      >
                        <span className="relative z-10 flex items-center gap-3">
                          <span className="text-xl">💼</span>
                          Projects
                          <ChevronDown className={`h-5 w-5 ml-auto transition-transform duration-300 ${projectsOpen ? "rotate-180" : ""}`} />
                        </span>
                        {activeSection !== section && (
                          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-purple-600/5 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-2xl" />
                        )}
                      </button>
                      {projectsOpen && (
                        <div className="grid gap-2 pl-4">
                          <button
                            onClick={() => scrollToSection("projects")}
                            className="w-full text-left px-5 py-3 text-sm font-bold rounded-2xl text-gray-800 bg-gray-50 hover:bg-gray-100 transition-colors"
                            role="menuitem"
                          >
                            Portofolio Web
                          </button>
                          <Link
                            href="/editor_portofolio"
                            className="w-full text-left px-5 py-3 text-sm font-bold rounded-2xl text-gray-800 bg-gray-50 hover:bg-gray-100 transition-colors"
                            role="menuitem"
                            onClick={closeMenus}
                          >
                            Edit Saya
                          </Link>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      key={section}
                      onClick={() => scrollToSection(section)}
                      className={`group relative w-full text-left px-6 py-4 text-base font-bold rounded-2xl transition-all duration-500 overflow-hidden ${
                        activeSection === section
                          ? "bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white shadow-xl scale-105"
                          : "text-gray-700 hover:bg-gray-100 hover:scale-102"
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        <span className="text-xl">
                          {section === "home" && "🏠"}
                          {section === "about" && "👤"}
                          {section === "contact" && "📧"}
                        </span>
                        {section.charAt(0).toUpperCase() + section.slice(1)}
                        {activeSection === section && (
                          <Sparkles className="h-4 w-4 ml-auto animate-pulse" />
                        )}
                      </span>
                      {activeSection !== section && (
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-purple-600/5 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-2xl" />
                      )}
                    </button>
                  )
                ))}
                
                <div className="pt-3">
                  <Button
                    onClick={() => scrollToSection("contact")}
                    className="group relative w-full bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white hover:shadow-2xl rounded-2xl py-6 font-bold text-base transition-all duration-500 hover:scale-105 overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <Sparkles className="h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
                      Get in Touch
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <style jsx global>{`
        @keyframes slide-down {
          from { 
            opacity: 0; 
            transform: translateY(-30px) scale(0.95);
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes shimmer-slow {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-slide-down { 
          animation: slide-down 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; 
        }
        
        .animate-shimmer-slow {
          animation: shimmer-slow 3s linear infinite;
        }
        
        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 3s ease infinite;
        }
        
        .hover\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </>
  )
}
