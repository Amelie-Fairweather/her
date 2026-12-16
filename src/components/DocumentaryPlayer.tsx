'use client'

import { useEffect, useRef, useState } from 'react'

export default function DocumentaryPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [needsSound, setNeedsSound] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let cancelled = false

    const start = async () => {
      video.muted = false
      try {
        await video.play()
      } catch {
        if (cancelled) return
        video.muted = true
        try {
          await video.play()
          if (!cancelled) setNeedsSound(true)
        } catch {
          // Controls stay available if the browser blocks autoplay entirely.
        }
      }
    }

    start()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="relative">
      <video
        ref={videoRef}
        className="aspect-video w-full bg-black"
        autoPlay
        controls
        playsInline
        preload="auto"
        src="/unwrittendoc-wifi.m4v"
      >
        Your browser cannot play this video.{' '}
        <a href="/unwrittendoc-wifi.m4v">Watch the student documentary</a>.
      </video>
      {needsSound ? (
        <button
          type="button"
          className="absolute bottom-16 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2 text-sm font-bold uppercase tracking-[0.12em] text-[#7A2454] shadow-lg"
          onClick={() => {
            const video = videoRef.current
            if (!video) return
            video.muted = false
            video.play()
            setNeedsSound(false)
          }}
        >
          Turn sound on
        </button>
      ) : null}
    </div>
  )
}
