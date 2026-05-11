"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Palette, Smartphone, Sparkles, Brain, Zap, Award } from "lucide-react"

export default function AboutSection() {
  const skills = [
    {
      icon: Code,
      title: "Development",
      description: "React, Next.js, TypeScript",
      color: "from-blue-50",
    },
    {
      icon: Palette,
      title: "Data Analyst",
      description: "Python, Pandas, Numpy",
      color: "from-purple-50",
    },
    {
      icon: Smartphone,
      title: "Responsive",
      description: "Mobile-First Design",
      color: "from-pink-50",
    },
  ]

  const highlights = [
    {
      icon: Brain,
      number: "2+",
      label: "Years Experience",
    },
    {
      icon: Award,
      number: "15+",
      label: "Projects Completed",
    },
    {
      icon: Zap,
      number: "99%",
      label: "Project Completed",
    },
  ]

  return (
    <section id="about" className="relative py-24 md:py-32 bg-white">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white pointer-events-none" />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">About Me</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Developer, Designer & Problem Solver
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            With years of experience in web development, I create modern, responsive applications using latest technologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-slate-200 to-slate-100 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
              
              {/* Image Container */}
              <div className="relative w-full max-w-md">
                <img
                  src="/image/me.jpg"
                  alt="Profile"
                  className="w-full h-auto object-cover rounded-2xl shadow-lg ring-1 ring-slate-200 group-hover:shadow-xl transition-all duration-500"
                />
              </div>
              
              {/* Status Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 border border-slate-200 ring-1 ring-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Available</p>
                    <p className="text-xs text-slate-600">For Work</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-lg text-slate-700 leading-relaxed">
                I specialize in creating modern, responsive applications using the latest technologies. I'm passionate about clean code, user experience, and bringing ideas to life through technology.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed">
                My expertise spans across full-stack development with Next.js and Node.js, as well as Python-based projects for AI and data analysis.
              </p>

              <ul className="space-y-2 ml-4">
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-slate-900 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-700">Facial recognition-based online attendance program</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-slate-900 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-700">Hand gesture-based light control program</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-slate-900 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-700">Sign language translation program</span>
                </li>
              </ul>
            </div>

            {/* Highlights Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-50 rounded-xl p-4 border border-slate-200 hover:border-slate-300 hover:bg-slate-100 transition-all duration-300"
                >
                  <item.icon className="h-6 w-6 text-slate-900 mb-2" />
                  <p className="text-2xl font-bold text-slate-900">{item.number}</p>
                  <p className="text-xs text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <div
                key={index}
                className="group relative bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-lg transition-all duration-300 hover:bg-slate-50"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
                
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-slate-100 group-hover:bg-white rounded-lg flex items-center justify-center transition-colors">
                    <Icon className="h-6 w-6 text-slate-900" />
                  </div>
                  <Sparkles className="h-5 w-5 text-slate-300 group-hover:text-slate-600 transition-colors" />
                </div>

                <h3 className="text-lg font-semibold text-slate-900 mb-2">{skill.title}</h3>
                <p className="text-sm text-slate-600">{skill.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
