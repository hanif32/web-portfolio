"use client"

import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ]

  const socials = [
    { name: "GitHub", icon: Github, href: "https://github.com/hanif32" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
    { name: "Email", icon: Mail, href: "mailto:hanifdzakwankerja15@gmail.com" },
  ]

  return (
    <footer className="relative bg-white border-t border-slate-200">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Hanif Dzakwan</h3>
              <p className="text-sm text-slate-600">Full Stack Developer</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Creating modern, responsive digital experiences with clean code and thoughtful design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors block"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4">Connect</h4>
            <div className="flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8">
          <p className="text-sm text-slate-600">
            © {currentYear} Hanif Dzakwan. All rights reserved.
          </p>
          <p className="text-sm text-slate-600">
            Built with <span className="font-semibold">Next.js</span> & <span className="font-semibold">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
