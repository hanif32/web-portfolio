"use client"

import { useRef, useState, useCallback } from "react"
import Image from "next/image"
import { Upload, X } from "lucide-react"

interface PhotoUploaderProps {
  onPhotoChange?: (base64: string) => void
  initialPhoto?: string
  size?: "sm" | "md" | "lg"
}

export default function PhotoUploader({ 
  onPhotoChange, 
  initialPhoto, 
  size = "lg" 
}: PhotoUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(initialPhoto || null)
  const [isDragging, setIsDragging] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Size configurations
  const sizeConfig = {
    sm: { container: "w-32 h-32", icon: "h-6 w-6", text: "text-xs" },
    md: { container: "w-40 h-40", icon: "h-8 w-8", text: "text-sm" },
    lg: { container: "w-56 h-56", icon: "h-10 w-10", text: "text-base" },
  }

  const config = sizeConfig[size]

  // Convert file to base64 and compress if needed
  const processFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB")
      return
    }

    setIsLoading(true)

    try {
      // Create canvas for compression (built-in browser)
      const reader = new FileReader()
      reader.onload = async (e) => {
        const img = new window.Image()
        img.onload = () => {
          const canvas = document.createElement("canvas")
          const ctx = canvas.getContext("2d")
          if (!ctx) return

          // Set target dimensions (max 800x800)
          const maxSize = 800
          let width = img.width
          let height = img.height

          if (width > height) {
            if (width > maxSize) {
              height *= maxSize / width
              width = maxSize
            }
          } else {
            if (height > maxSize) {
              width *= maxSize / height
              height = maxSize
            }
          }

          canvas.width = width
          canvas.height = height
          ctx.drawImage(img, 0, 0, width, height)

          // Convert to base64 with compression
          const base64 = canvas.toDataURL("image/jpeg", 0.85)
          setPreview(base64)
          onPhotoChange?.(base64)

          // Save to localStorage (optional)
          try {
            localStorage.setItem("userProfilePhoto", base64)
          } catch (e) {
            console.log("LocalStorage full or unavailable")
          }
        }
        img.src = e.target?.result as string
      }
      reader.readAsDataURL(file)
    } finally {
      setIsLoading(false)
    }
  }, [onPhotoChange])

  const handleFileSelect = (file: File) => {
    processFile(file)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFileSelect(file)
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation()
    setPreview(null)
    onPhotoChange?.("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
    try {
      localStorage.removeItem("userProfilePhoto")
    } catch (e) {
      // Ignore
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className={`
          relative ${config.container}
          rounded-2xl border-2 border-dashed
          transition-all duration-300 cursor-pointer
          flex items-center justify-center overflow-hidden
          ${isDragging
            ? "border-primary bg-slate-50 scale-105"
            : "border-slate-200 bg-white/50"
          }
          ${isLoading ? "opacity-75" : ""}
        `}
        onClick={() => fileInputRef.current?.click()}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
          disabled={isLoading}
        />

        {preview ? (
          <>
            <div className="relative w-full h-full">
              <Image
                src={preview}
                alt="Profile preview"
                fill
                className="object-cover"
                priority
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-all duration-300 flex items-center justify-center group">
                <button
                  onClick={handleRemove}
                  className="opacity-0 hover:opacity-100 transition-opacity duration-300"
                >
                  <X className="h-8 w-8 text-white drop-shadow-lg" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-center px-4">
            <Upload
              className={`${config.icon} text-slate-400 transition-colors ${
                isDragging ? "text-primary" : ""
              }`}
            />
            <div className={config.text}>
              <p className="font-semibold text-slate-700">
                {isLoading ? "Processing..." : "Upload Photo"}
              </p>
              <p className="text-slate-500 text-xs mt-1">
                Drag & drop or click
              </p>
            </div>
          </div>
        )}

        {/* Loading spinner */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm">
            <div className="h-8 w-8 border-2 border-slate-200 border-t-primary rounded-full animate-spin" />
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500 text-center">
        JPG, PNG or GIF (Max 5MB)
      </p>
    </div>
  )
}
