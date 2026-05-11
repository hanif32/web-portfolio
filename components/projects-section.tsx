"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Sparkles, ArrowUpRight, Award, BadgeCheck, CalendarDays } from "lucide-react"

const projects = [
	{
		title: "E-Commerce Platform",
		description:
			"A modern e-commerce platform built with Next.js, featuring user authentication, payment integration, and admin dashboard.",
		image: "image/image.png",
		technologies: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
		githubUrl: "https://github.com/hanif32/web-penjualan",
		category: "Web Development",
		color: "blue",
		liveUrl: null,
	},
	{
		title: "Online Attendance App",
		description:
			"An online attendance application that allows users to check in and out using facial recognition technology.",
		image: "image/absensi.png",
		technologies: ["React", "Node.js", "Python", "PhPMyAdmin"],
		githubUrl: "https://github.com/hanif32/web-presensi",
		category: "AI & ML",
		color: "purple",
		liveUrl: null,
	},
	{
		title: "Speech-to-text App",
		description:
			"A speech-to-text application that converts spoken language into written text using advanced machine learning algorithms.",
		image: "image/speech-to-text.png",
		technologies: ["React", "Node.js", "Web Speech API", "Tailwind"],
		githubUrl: "https://github.com/hanif32/web-speech",
		category: "Web Development",
		color: "pink",
		liveUrl: null,
	},
	{
		title: "Gesture Light App",
		description:
			"A gesture-controlled lighting application that allows users to control lights using hand gestures via webcam.",
		image: "image/light.png",
		technologies: ["HTML", "CSS", "Python"],
		githubUrl: "https://github.com/hanif32/GestureLight",
		category: "IoT & Automation",
		color: "green",
		liveUrl: null,
	},
	// =============================================
	// TAMBAHKAN DETAIL PROYEK ANDA DI BAWAH INI
	// =============================================
	{
		title: "Face Detection",
		description:
			"Aplikasi deteksi wajah yang canggih dengan fitur memberikan rekomendasi potongan rambut berdasarkan bentuk wajah pengguna.",
		image: "image/face-detection.png",
		technologies: ["Next.js", "Python"],
		githubUrl: "https://github.com/hanif32/face-detection",
		category: "AI & ML",
		color: "purple",
		liveUrl: null,
	},
	{
		title: "JobSeeker",
		description:
			"Platform web untuk mencari pekerjaan dengan fitur pencarian lengkap, aplikasi lowongan, dan notifikasi job match.",
		image: "image/jobseeker.png",
		technologies: ["Next.js", "Node.js"],
		githubUrl: "https://github.com/hanif32/jobseeker",
		category: "Web Development",
		color: "blue",
		liveUrl: null,
	},
	{
		title: "Waste Detector",
		description:
			"Program deteksi jenis sampah otomatis yang dapat mengklasifikasikan sampah organik, anorganik, dan B3 menggunakan computer vision.",
		image: "image/waste-detector.png",
		technologies: ["Python", "Next.js"],
		githubUrl: "https://github.com/hanif32/waste-detector",
		category: "AI & ML",
		color: "green",
		liveUrl: null,
	},
	{
		title: "Starstore Cafe",
		description:
			"Website cafe modern dengan fitur lengkap seperti menu list, pemesanan online, dan sistem manajemen cafe.",
		image: "image/starstore cafe.png",
		technologies: ["Next.js", "Node.js"],
		githubUrl: "https://github.com/hanif32/starstore-cafe",
		category: "Web Development",
		color: "orange",
		liveUrl: null,
	},
]

const licenses = [
	{
		title: "Certiport (AI)",
		issuer: "Certiport",
		year: "",
		description: "Lisensi sertifikasi AI dari Certiport.",
		image: "image/certiport.jpeg",
	},
	{
		title: "HackerRank - Problem Solving Basic",
		issuer: "HackerRank",
		year: "",
		description: "Lisensi penyelesaian tantangan Problem Solving Basic di HackerRank.",
		image: "image/hackerrank.jpeg",
	},
]

const certificates = [
	{
		title: "Magang - Alfath Corporation",
		issuer: "Alfath Corporation",
		year: "2025–2026",
		description: "Magang 6 bulan: 17 Nov 2025 - 30 Apr 2026.",
		image: "image/alfath.jpeg",
	},
]

// Helper: warna gradient overlay per card
const colorMap: Record<string, {
	overlay: string
	badge: string
	techDefault: string
	techHover: string
	border: string
	button: string
	gradient: string
}> = {
	blue: {
		overlay: "from-blue-500/20 to-blue-600/10",
		badge: "bg-blue-600/90",
		techDefault: "bg-blue-100 text-blue-700",
		techHover: "group-hover:bg-blue-600 group-hover:text-white",
		border: "border-blue-200 hover:bg-blue-600 hover:border-blue-600 hover:text-white",
		button: "bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-blue-500/50",
		gradient: "from-blue-600 to-purple-600",
	},
	purple: {
		overlay: "from-purple-500/20 to-purple-600/10",
		badge: "bg-purple-600/90",
		techDefault: "bg-purple-100 text-purple-700",
		techHover: "group-hover:bg-purple-600 group-hover:text-white",
		border: "border-purple-200 hover:bg-purple-600 hover:border-purple-600 hover:text-white",
		button: "bg-gradient-to-r from-purple-600 to-purple-700 hover:shadow-purple-500/50",
		gradient: "from-purple-600 to-pink-600",
	},
	pink: {
		overlay: "from-pink-500/20 to-pink-600/10",
		badge: "bg-pink-600/90",
		techDefault: "bg-pink-100 text-pink-700",
		techHover: "group-hover:bg-pink-600 group-hover:text-white",
		border: "border-pink-200 hover:bg-pink-600 hover:border-pink-600 hover:text-white",
		button: "bg-gradient-to-r from-pink-600 to-pink-700 hover:shadow-pink-500/50",
		gradient: "from-pink-600 to-rose-600",
	},
	green: {
		overlay: "from-green-500/20 to-green-600/10",
		badge: "bg-green-600/90",
		techDefault: "bg-green-100 text-green-700",
		techHover: "group-hover:bg-green-600 group-hover:text-white",
		border: "border-green-200 hover:bg-green-600 hover:border-green-600 hover:text-white",
		button: "bg-gradient-to-r from-green-600 to-green-700 hover:shadow-green-500/50",
		gradient: "from-green-600 to-teal-600",
	},
	orange: {
		overlay: "from-orange-500/20 to-orange-600/10",
		badge: "bg-orange-600/90",
		techDefault: "bg-orange-100 text-orange-700",
		techHover: "group-hover:bg-orange-600 group-hover:text-white",
		border: "border-orange-200 hover:bg-orange-600 hover:border-orange-600 hover:text-white",
		button: "bg-gradient-to-r from-orange-600 to-orange-700 hover:shadow-orange-500/50",
		gradient: "from-orange-600 to-red-600",
	},
	teal: {
		overlay: "from-teal-500/20 to-teal-600/10",
		badge: "bg-teal-600/90",
		techDefault: "bg-teal-100 text-teal-700",
		techHover: "group-hover:bg-teal-600 group-hover:text-white",
		border: "border-teal-200 hover:bg-teal-600 hover:border-teal-600 hover:text-white",
		button: "bg-gradient-to-r from-teal-600 to-teal-700 hover:shadow-teal-500/50",
		gradient: "from-teal-600 to-cyan-600",
	},
	indigo: {
		overlay: "from-indigo-500/20 to-indigo-600/10",
		badge: "bg-indigo-600/90",
		techDefault: "bg-indigo-100 text-indigo-700",
		techHover: "group-hover:bg-indigo-600 group-hover:text-white",
		border: "border-indigo-200 hover:bg-indigo-600 hover:border-indigo-600 hover:text-white",
		button: "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:shadow-indigo-500/50",
		gradient: "from-indigo-600 to-blue-600",
	},
	red: {
		overlay: "from-red-500/20 to-red-600/10",
		badge: "bg-red-600/90",
		techDefault: "bg-red-100 text-red-700",
		techHover: "group-hover:bg-red-600 group-hover:text-white",
		border: "border-red-200 hover:bg-red-600 hover:border-red-600 hover:text-white",
		button: "bg-gradient-to-r from-red-600 to-red-700 hover:shadow-red-500/50",
		gradient: "from-red-600 to-pink-600",
	},
}

export default function ProjectsSection() {
	return (
		<section id="projects-section" className="relative py-24 bg-gradient-to-br from-gray-50 via-white to-purple-50 overflow-hidden">
			{/* Background Decorations */}
			<div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
			<div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

			<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<div className="text-center mb-16 animate-fade-in-up">
					<div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm mb-4">
						<Sparkles className="h-4 w-4 text-purple-600" />
						<span className="text-sm font-medium text-gray-700">My Work</span>
					</div>
					<h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
						Featured{" "}
						<span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
							Projects
						</span>
					</h2>
					<p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
						A collection of projects that showcase my skills and passion for development
					</p>
				</div>

				{/* Projects Grid */}
				<div className="grid md:grid-cols-2 gap-8">
					{projects.map((project, index) => {
						const c = colorMap[project.color] ?? colorMap.blue
						return (
							<Card
								key={index}
								className="group relative bg-white border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 overflow-hidden animate-fade-in-up"
								style={{ animationDelay: `${index * 0.1}s` }}
							>
								{/* Gradient Border Effect */}
								<div
									className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${c.overlay} rounded-lg`}
								/>

								{/* Image Container */}
								<div className="relative overflow-hidden rounded-t-lg h-56">
									<img
										src={project.image || "/placeholder.svg"}
										alt={project.title}
										className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

									{/* Category Badge */}
									<div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0">
										<span className={`px-3 py-1 text-xs font-bold text-white rounded-full backdrop-blur-sm ${c.badge}`}>
											{project.category}
										</span>
									</div>

									{/* Quick View Overlay */}
									<div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
										<div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
											<ArrowUpRight className="h-12 w-12 text-white" />
										</div>
									</div>
								</div>

								<CardHeader className="relative">
									<CardTitle
										className={`text-2xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:${c.gradient} group-hover:bg-clip-text transition-all duration-300`}
									>
										{project.title}
									</CardTitle>
									<CardDescription className="text-gray-600 leading-relaxed mt-2">
										{project.description}
									</CardDescription>
								</CardHeader>

								<CardContent className="relative">
									{/* Technologies */}
									<div className="flex flex-wrap gap-2 mb-6">
										{project.technologies.map((tech, techIndex) => (
											<span
												key={techIndex}
												className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${c.techDefault} ${c.techHover}`}
											>
												{tech}
											</span>
										))}
									</div>

									{/* Action Buttons */}
									<div className="flex gap-3">
										<Button
											variant="outline"
											size="sm"
											className={`flex-1 font-semibold border-2 transition-all duration-300 ${c.border} hover:scale-105`}
											asChild
										>
											<a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
												<Github className="w-4 h-4 mr-2" />
												View Code
											</a>
										</Button>
										{project.liveUrl && (
											<Button
												size="sm"
												className={`flex-1 font-semibold transition-all duration-300 hover:scale-105 shadow-lg ${c.button}`}
												asChild
											>
												<a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
													<ExternalLink className="w-4 h-4 mr-2" />
													Live Demo
												</a>
											</Button>
										)}
									</div>
								</CardContent>
							</Card>
						)
					})}
				</div>

				{/* Licenses & Certificates */}
				<div className="mt-20 animate-fade-in-up animation-delay-600">
					<div className="text-center mb-12">
						<div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm mb-4">
							<Award className="h-4 w-4 text-purple-600" />
							<span className="text-sm font-medium text-gray-700">Credentials</span>
						</div>
						<h3 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
							Licenses & <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Certificates</span>
						</h3>
						<p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
							Tambahkan lisensi dan sertifikat yang mendukung pengalaman profesional Anda agar profil terlihat lebih lengkap.
						</p>
					</div>

					<div className="grid lg:grid-cols-2 gap-8">
						<Card className="group relative overflow-hidden border-2 border-gray-100 bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
							<div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
							<CardHeader className="relative pb-4">
								<div className="flex items-center gap-3 mb-2">
									<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 text-white shadow-lg">
										<BadgeCheck className="h-6 w-6" />
									</div>
									<div>
										<CardTitle className="text-2xl font-bold text-gray-900">Licenses</CardTitle>
										<CardDescription className="text-gray-600">Dokumentasi lisensi atau izin yang relevan.</CardDescription>
									</div>
								</div>
							</CardHeader>
							<CardContent className="relative space-y-4">
								{licenses.map((license, licenseIndex) => (
									<div key={licenseIndex} className="rounded-2xl border border-gray-100 bg-gray-50/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg">
										<div className="flex gap-4 items-start">
											<img src={`/${license.image}`} alt={license.title} className="w-28 h-20 object-cover rounded-md" />
											<div className="flex-1">
												<div className="flex flex-wrap items-center gap-2">
													<h4 className="text-lg font-bold text-gray-900">{license.title}</h4>
													<span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">License</span>
												</div>
												<p className="text-sm font-medium text-gray-700">{license.issuer}</p>
												<p className="text-sm leading-relaxed text-gray-600">{license.description}</p>
												<div className="mt-3">
													<Button size="sm" variant="outline" asChild>
														<a href={`/${license.image}`} target="_blank" rel="noopener noreferrer">Open Photo</a>
													</Button>
												</div>
											</div>
											<div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm">
												<CalendarDays className="h-4 w-4 text-blue-600" />
												{license.year || ""}
											</div>
										</div>
									</div>
								))}
							</CardContent>
						</Card>

						<Card className="group relative overflow-hidden border-2 border-gray-100 bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
							<div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
							<CardHeader className="relative pb-4">
								<div className="flex items-center gap-3 mb-2">
									<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg">
										<Award className="h-6 w-6" />
									</div>
									<div>
										<CardTitle className="text-2xl font-bold text-gray-900">Certificates</CardTitle>
										<CardDescription className="text-gray-600">Sertifikat pelatihan, kursus, atau pencapaian profesional.</CardDescription>
									</div>
								</div>
							</CardHeader>
							<CardContent className="relative space-y-4">
								{certificates.map((certificate, certificateIndex) => (
									<div key={certificateIndex} className="rounded-2xl border border-gray-100 bg-gray-50/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg">
										<div className="flex gap-4 items-start">
											<img src={`/${certificate.image}`} alt={certificate.title} className="w-28 h-20 object-cover rounded-md" />
											<div className="flex-1">
												<div className="flex flex-wrap items-center gap-2">
													<h4 className="text-lg font-bold text-gray-900">{certificate.title}</h4>
													<span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">Certificate</span>
												</div>
												<p className="text-sm font-medium text-gray-700">{certificate.issuer}</p>
												<p className="text-sm leading-relaxed text-gray-600">{certificate.description}</p>
												<div className="mt-3">
													<Button size="sm" variant="outline" asChild>
														<a href={`/${certificate.image}`} target="_blank" rel="noopener noreferrer">Open Photo</a>
													</Button>
												</div>
											</div>
											<div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm">
												<CalendarDays className="h-4 w-4 text-purple-600" />
												{certificate.year}
											</div>
										</div>
										</div>
								))}
							</CardContent>
						</Card>
					</div>
				</div>

				{/* View More Button */}
				<div className="text-center mt-12 animate-fade-in-up animation-delay-600">
					<Button
						size="lg"
						variant="outline"
						asChild
						className="group px-8 py-6 font-bold text-lg border-2 border-gray-300 hover:border-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
					>
						<a href="https://github.com/hanif32" target="_blank" rel="noopener noreferrer">
							View All Projects
							<ArrowUpRight className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
						</a>
					</Button>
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
					0%,
					100% {
						transform: translate(0, 0) scale(1);
					}
					25% {
						transform: translate(20px, -50px) scale(1.1);
					}
					50% {
						transform: translate(-20px, 20px) scale(0.9);
					}
					75% {
						transform: translate(50px, 50px) scale(1.05);
					}
				}

				.animate-fade-in-up {
					animation: fade-in-up 0.8s ease-out;
					animation-fill-mode: both;
				}

				.animate-blob {
					animation: blob 7s infinite;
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