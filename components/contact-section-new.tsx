"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mqaydzdr"

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus("success")
        setFormData({ name: "", email: "", subject: "", message: "" })
        setTimeout(() => setStatus("idle"), 3000)
      } else {
        setStatus("error")
        setTimeout(() => setStatus("idle"), 3000)
      }
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 3000)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hanifdzakwankerja15@gmail.com",
      href: "mailto:hanifdzakwankerja15@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+62 813-5925-1716",
      href: "tel:+6281359251716",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Malang, Indonesia",
    },
  ]

  const socials = [
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/hanif32",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com",
    },
  ]

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-white">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white pointer-events-none" />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Let's Work Together
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            I'm always open to discussing new opportunities and interesting projects. Feel free to reach out.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 ring-1 ring-slate-200">
                        <Icon className="h-6 w-6 text-slate-900" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-slate-600 hover:text-slate-900 transition-colors text-sm">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-slate-600 text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Social Links */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <p className="text-sm font-semibold text-slate-900">Follow Me</p>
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

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-slate-200 bg-white/50 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Send Me a Message</CardTitle>
                <CardDescription className="text-base">
                  I'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-900">Name</label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        required
                        className="border-slate-200 focus:border-slate-400 focus:ring-slate-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-900">Email</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className="border-slate-200 focus:border-slate-400 focus:ring-slate-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-900">Subject</label>
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Inquiry"
                      required
                      className="border-slate-200 focus:border-slate-400 focus:ring-slate-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-900">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      required
                      rows={5}
                      className="border-slate-200 focus:border-slate-400 focus:ring-slate-400"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="submit"
                      disabled={status === "sending"}
                      className="flex-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold transition-all duration-300"
                    >
                      {status === "sending" ? "Sending..." : "Send Message"}
                    </Button>
                  </div>

                  {status === "success" && (
                    <div className="p-4 rounded-lg bg-green-50 border border-green-200 text-green-800">
                      Message sent successfully! I'll get back to you soon.
                    </div>
                  )}

                  {status === "error" && (
                    <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">
                      Error sending message. Please try again.
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
