"use client"

import { useState, useEffect } from "react"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import PhotoUploader from "@/components/PhotoUploader"

export default function HeroSection() {
  const [profilePhoto, setProfilePhoto] = useState<string>("")
  const [mounted, setMounted] = useState(false)

  // Load profile photo from localStorage on mount
  useEffect(() => {
    setMounted(true)
    try {
      const saved = localStorage.getItem("userProfilePhoto")
      if (saved) setProfilePhoto(saved)
    } catch (e) {
      // Ignore
    }
  }, [])

  const handlePhotoChange = (base64: string) => {
    setProfilePhoto(base64)
  }

  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  if (!mounted) return null

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden pt-20 md:pt-0"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-slate-50 pointer-events-none" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-slate-100/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-100/30 rounded-full blur-3xl -z-10" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 ring-1 ring-slate-100">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium text-slate-600">Available for projects</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Hi, I'm 
                <span className="block bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                  Hanif Dzakwan
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
                A Full Stack Developer creating modern, responsive digital experiences with clean code and thoughtful design.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all duration-300 hover:shadow-lg group"
              >
                View My Work
                <ArrowDown className="h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </button>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 border border-slate-200 text-slate-900 rounded-lg font-semibold hover:bg-slate-50 transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>

            {/* Social links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/hanif32"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:hanifdzakwankerja15@gmail.com"
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right - Photo upload */}
          <div className="flex justify-center md:justify-end animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              {/* Background gradient card */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-50 rounded-3xl blur-2xl -z-10" />
              
              {/* Photo uploader */}
              <div className="p-8 bg-white/80 backdrop-blur-sm rounded-3xl border border-slate-200 ring-1 ring-slate-100 shadow-lg">
                <PhotoUploader 
                  size="lg"
                  initialPhoto={profilePhoto}
                  onPhotoChange={handlePhotoChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-5 w-5 text-slate-400" />
        </div>
      </div>
    </section>
  )
}
