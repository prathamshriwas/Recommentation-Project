"use client"

import { useEffect, useRef } from "react"

export function HeroVideoLoop({
  src = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Per_video-0Egggw1qWddmkudzLTLqMWBLsbqWAy.mp4",
  poster = "/ai-solver-loop-preview.jpg",
  className = "",
}: {
  src?: string
  poster?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log("[v0] Video autoplay prevented:", error)
      })
    }
  }, [])

  return (
    <div className={`w-full h-[400px] rounded-2xl overflow-hidden relative ${className}`}>
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        loop
        muted
        playsInline
        autoPlay
        preload="metadata"
        poster={poster}
        onCanPlay={() => {
          if (videoRef.current) {
            videoRef.current.play().catch(() => {})
          }
        }}
        aria-label="AI solving visualization video loop"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Subtle overlay to blend with design */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/40 pointer-events-none" />
    </div>
  )
}

export default HeroVideoLoop
