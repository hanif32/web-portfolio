"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Code2, Sparkles, Zap, Star, Terminal } from "lucide-react"

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const [typedText, setTypedText] = useState("")
  const [currentRole, setCurrentRole] = useState(0)
  
  const roles = [
    "Full Stack Developer",
    "Python Engineer", 
    "AI Enthusiast",
    "Problem Solver",
    "Editor"
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    let index = 0
    const currentText = roles[currentRole]
    
    const typingInterval = setInterval(() => {
      if (index <= currentText.length) {
        setTypedText(currentText.substring(0, index))
        index++
      } else {
        clearInterval(typingInterval)
        setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }, 2000)
      }
    }, 100)

    return () => clearInterval(typingInterval)
  }, [currentRole, mounted])

  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const techStack = [
    { name: "Python", color: "from-blue-400 to-blue-600", icon: "🐍" },
    { name: "React", color: "from-cyan-400 to-blue-500", icon: "⚛️" },
    { name: "Node.js", color: "from-green-400 to-green-600", icon: "📗" },
    { name: "TypeScript", color: "from-blue-500 to-blue-700", icon: "📘" },
    { name: "Django", color: "from-green-600 to-green-800", icon: "🎯" },
    { name: "Next.js", color: "from-gray-800 to-black", icon: "▲" },
    { name: "TailwindCSS", color: "from-cyan-500 to-blue-600", icon: "🎨" },
    { name: "PostgreSQL", color: "from-blue-600 to-indigo-700", icon: "🐘" },
  ]

  const stats = [
    { value: "3+", label: "Years Experience" },
    { value: "10+", label: "Projects Built" },
  ]

  if (!mounted) return null

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden pt-16 md:pt-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:3rem_3rem] md:bg-[size:4rem_4rem] opacity-50" />
      
      {/* Geometric Shapes - Responsive sizing and positioning */}
      <div className="absolute top-10 left-4 w-48 h-48 md:top-20 md:left-10 md:w-72 md:h-72 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full mix-blend-multiply filter blur-2xl md:blur-3xl opacity-40 animate-blob" />
      <div className="absolute top-20 right-4 w-40 h-40 md:top-40 md:right-10 md:w-72 md:h-72 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full mix-blend-multiply filter blur-2xl md:blur-3xl opacity-40 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-12 left-1/4 w-44 h-44 md:-bottom-8 md:left-1/3 md:w-72 md:h-72 bg-gradient-to-br from-cyan-200 to-blue-200 rounded-full mix-blend-multiply filter blur-2xl md:blur-3xl opacity-40 animate-blob animation-delay-4000" />
      
      {/* Floating Code Symbols - Hide on small screens */}
      <div className="hidden md:block absolute top-1/4 left-1/4 text-gray-300 text-6xl font-mono animate-float opacity-20">&lt;/&gt;</div>
      <div className="hidden lg:block absolute top-1/3 right-1/4 text-gray-300 text-5xl font-mono animate-float-delayed opacity-20">{"{}"}</div>
      <div className="hidden md:block absolute bottom-1/3 left-1/3 text-gray-300 text-4xl font-mono animate-float opacity-20">[ ]</div>

      <div className="relative max-w-6xl xl:max-w-7xl mx-auto w-full z-10">
        <div className="text-center space-y-8 md:space-y-12">
          {/* Status Badge with animation */}
          <div className="inline-flex items-center gap-2 md:gap-3 px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-white to-gray-50 border-2 border-gray-900/10 rounded-full backdrop-blur-xl shadow-lg animate-fade-in hover:scale-105 transition-transform duration-300">
            <div className="relative flex h-2 w-2 md:h-3 md:w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 md:h-3 md:w-3 bg-green-500"></span>
            </div>
          </div>

          {/* Main Title with Enhanced Styling */}
          <div className="space-y-4 md:space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-center gap-2 md:gap-3 mb-2 md:mb-4">
              <Star className="h-5 w-5 md:h-8 md:w-8 text-yellow-500 animate-spin-slow" />
              <Star className="h-5 w-5 md:h-8 md:w-8 text-yellow-500 animate-spin-slow-reverse" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tighter leading-tight">
              <span className="block text-gray-900 mb-1 md:mb-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">Hi, I'm</span>
              <span className="block relative">
                <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 blur-xl md:blur-2xl opacity-30 animate-pulse-slow"></span>
                <span className="relative bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent">
                  Hanif Dzakwan
                </span>
              </span>
              <span className="block text-gray-900 mt-1 md:mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">Rabbani</span>
            </h1>
            
            {/* Typing Effect */}
            <div className="h-10 md:h-12 flex items-center justify-center">
              <div className="inline-flex items-center gap-2 md:gap-3 px-4 py-2 md:px-8 md:py-4 bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl md:rounded-2xl shadow-xl md:shadow-2xl">
                <Terminal className="h-4 w-4 md:h-5 md:w-5 text-green-400" />
                <span className="text-sm md:text-xl font-mono font-bold text-white">
                  {typedText}
                  <span className="inline-block w-0.5 h-4 md:h-6 bg-green-400 ml-1 animate-blink"></span>
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl md:max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200 px-2">
            Crafting exceptional digital experiences with
            <span className="font-bold text-gray-900"> clean code</span>,
            <span className="font-bold text-gray-900"> modern design</span>, and
            <span className="font-bold text-gray-900"> cutting-edge technology</span>
          </p>

          {/* Tech Stack Carousel */}
          <div className="animate-fade-in-up animation-delay-400">
            <div className="flex items-center justify-center gap-2 mb-3 md:mb-4">
              <Code2 className="h-4 w-4 md:h-5 md:w-5 text-gray-700" />
              <span className="text-xs md:text-sm font-bold text-gray-700 uppercase tracking-wider">Tech Stack</span>
            </div>
            <div className="relative overflow-hidden py-3 md:py-4">
              <div className="flex gap-3 md:gap-4 animate-scroll-infinite">
                {[...techStack, ...techStack].map((tech, index) => (
                  <div
                    key={index}
                    className="group flex-shrink-0 px-4 py-3 md:px-6 md:py-4 bg-white border-2 border-gray-900/10 rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl md:hover:shadow-2xl hover:scale-105 md:hover:scale-110 hover:border-gray-900/30 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 md:gap-3">
                      <span className="text-2xl md:text-3xl group-hover:scale-110 md:group-hover:scale-125 transition-transform duration-300">{tech.icon}</span>
                      <span className="text-xs md:text-sm font-bold text-gray-900">{tech.name}</span>
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-r ${tech.color} opacity-0 group-hover:opacity-10 rounded-xl md:rounded-2xl transition-opacity duration-300`} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-2xl md:max-w-3xl mx-auto animate-fade-in-up animation-delay-600">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative p-4 md:p-6 bg-gradient-to-br from-white to-gray-50 border-2 border-gray-900/10 rounded-2xl md:rounded-3xl shadow-lg hover:shadow-xl md:hover:shadow-2xl hover:scale-105 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-5 rounded-2xl md:rounded-3xl transition-opacity duration-500" />
                <div className="relative">
                  <div className="text-2xl md:text-4xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-1 md:mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm font-bold text-gray-600 uppercase tracking-wide">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Social Links with Enhanced Design */}
          <div className="flex justify-center gap-3 md:gap-4 animate-fade-in-up animation-delay-800">
            {[
              { icon: Github, href: "https://github.com/hanif32", color: "hover:bg-gray-900", iconColor: "group-hover:text-white" },
              { icon: Linkedin, href: "https://linkedin.com", color: "hover:bg-blue-600", iconColor: "group-hover:text-white" },
              { icon: Mail, href: "mailto:your.email@example.com", color: "hover:bg-purple-600", iconColor: "group-hover:text-white" }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative p-3 md:p-5 bg-white border-2 border-gray-900/10 rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl md:hover:shadow-2xl transition-all duration-500 hover:scale-105 md:hover:scale-110 hover:border-transparent ${social.color}`}
              >
                <social.icon className={`h-4 w-4 md:h-6 md:w-6 text-gray-900 transition-colors duration-300 ${social.iconColor}`} />
                <div className="absolute -inset-1 rounded-xl md:rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-20 blur-md md:blur-lg transition-opacity duration-500" />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 animate-fade-in-up animation-delay-1000">
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="group relative w-full sm:w-auto px-6 py-5 md:px-12 md:py-7 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white font-black text-base md:text-lg rounded-xl md:rounded-2xl hover:shadow-xl md:hover:shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 hover:scale-105 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10 flex items-center gap-2 md:gap-3">
                <Sparkles className="h-4 w-4 md:h-5 md:w-5 group-hover:rotate-180 transition-transform duration-500" />
                View My Work
                <ArrowDown className="h-4 w-4 md:h-5 md:w-5 group-hover:translate-y-0.5 md:group-hover:translate-y-1 transition-transform duration-300" />
              </span>
            </Button>
            
            <Button
              onClick={() => window.open('https://github.com/hanif32', '_blank')}
              size="lg"
              variant="outline"
              className="group relative w-full sm:w-auto px-6 py-5 md:px-12 md:py-7 bg-white border-2 border-gray-900 text-gray-900 font-black text-base md:text-lg rounded-xl md:rounded-2xl hover:bg-gray-900 hover:text-white hover:shadow-xl md:hover:shadow-2xl transition-all duration-500 hover:scale-105"
            >
              <span className="flex items-center gap-2 md:gap-3">
                <Github className="h-4 w-4 md:h-5 md:w-5 group-hover:rotate-12 transition-transform duration-300" />
                GitHub Profile
              </span>
            </Button>
          </div>

          {/* Scroll Indicator */}
          {/* <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
            <div className="flex flex-col items-center gap-1 md:gap-2 text-gray-400">
              <span className="text-xs font-bold uppercase tracking-widest">Scroll</span>
              <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-gray-400 rounded-full flex justify-center p-1.5 md:p-2">
                <div className="w-1.5 h-2 md:h-3 bg-gray-600 rounded-full animate-scroll" />
              </div>
            </div>
          </div> */}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(10px, -30px) scale(1.1); }
          50% { transform: translate(-10px, 10px) scale(0.9); }
          75% { transform: translate(20px, 20px) scale(1.05); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }
        
        @keyframes scroll {
          0% { opacity: 0; transform: translateY(0); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateY(12px); }
        }
        
        @keyframes scroll-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes spin-slow-reverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) translateX(-50%); }
          50% { transform: translateY(-5px) translateX(-50%); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out;
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
        
        .animate-scroll-infinite {
          animation: scroll-infinite 40s linear infinite;
        }
        
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
        
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 10s linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
        
        .animation-delay-800 {
          animation-delay: 0.8s;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }

        /* Responsive adjustments for animations */
        @media (max-width: 768px) {
          .animate-blob {
            animation-duration: 10s;
          }
          .animate-scroll-infinite {
            animation-duration: 30s;
          }
        }
      `}</style>
    </section>
  )
}