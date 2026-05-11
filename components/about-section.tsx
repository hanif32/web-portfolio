"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Code, Palette, Smartphone, Sparkles, Brain, Zap, Award } from "lucide-react"

export default function AboutSection() {
  const skills = [
    {
      icon: Code,
      title: "Development",
      description: "React, Next.js, TypeScript",
      color: "blue",
    },
    {
      icon: Palette,
      title: "Data Analyst",
      description: "Python, Pandas, Numpy",
      color: "purple",
    },
    {
      icon: Smartphone,
      title: "Responsive",
      description: "Mobile-First Design",
      color: "pink",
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
    <section id="about" className="relative py-24 bg-gradient-to-br from-white via-gray-50 to-blue-50 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm mb-4">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">Get to know me</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A passionate developer creating digital experiences that make a difference
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image with Enhanced Design */}
          <div className="flex justify-center animate-fade-in-up animation-delay-200">
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              
              {/* Image Container */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-2xl" />
                <img
                  src="image/me.jpg"
                  alt="Profile"
                  className="relative rounded-2xl shadow-2xl w-full max-w-md h-auto object-cover border-4 border-white group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Available</p>
                    <p className="text-xs text-gray-600">For Work</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6 animate-fade-in-up animation-delay-400">
            <div className="space-y-4">
              <p className="text-lg text-gray-700 leading-relaxed">
                With years of experience in <span className="font-semibold text-gray-900">web development</span>, I specialize in creating modern, responsive applications using the latest technologies. I'm passionate about clean code, user experience, and bringing ideas to life through technology.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                I'm not only experienced in building websites using <span className="font-semibold text-gray-900">Next.js and Node.js</span>, but I've also worked on several projects using <span className="font-semibold text-gray-900">Python</span>. Some of these include:
              </p>

              <ul className="space-y-2 ml-4">
                <li className="flex items-start gap-2">
                  <span className="inline-block w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-700">Facial recognition-based online attendance program</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="inline-block w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-700">Hand gesture-based light control program</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="inline-block w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-gray-700">Sign language translation program</span>
                </li>
              </ul>
            </div>

            {/* Highlights Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300"
                >
                  <item.icon className="h-6 w-6 text-blue-600 mb-2" />
                  <p className="text-2xl font-bold text-gray-900">{item.number}</p>
                  <p className="text-xs text-gray-600">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in-up animation-delay-600">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="group relative bg-white border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                skill.color === 'blue' ? 'from-blue-500/10 to-blue-600/5' :
                skill.color === 'purple' ? 'from-purple-500/10 to-purple-600/5' :
                'from-pink-500/10 to-pink-600/5'
              }`} />
              
              <CardContent className="relative p-8 text-center">
                <div className={`inline-flex p-4 rounded-2xl mb-4 transition-transform duration-300 group-hover:scale-110 ${
                  skill.color === 'blue' ? 'bg-blue-100' :
                  skill.color === 'purple' ? 'bg-purple-100' :
                  'bg-pink-100'
                }`}>
                  <skill.icon className={`h-8 w-8 ${
                    skill.color === 'blue' ? 'text-blue-600' :
                    skill.color === 'purple' ? 'text-purple-600' :
                    'text-pink-600'
                  }`} />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">{skill.title}</h3>
                <p className="text-sm text-gray-600">{skill.description}</p>
                
                {/* Arrow indicator on hover */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className={`text-sm font-semibold ${
                    skill.color === 'blue' ? 'text-blue-600' :
                    skill.color === 'purple' ? 'text-purple-600' :
                    'text-pink-600'
                  }`}>
                    Learn more →
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        
        .animate-blob {
          animation: blob 7s infinite;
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
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  )
}