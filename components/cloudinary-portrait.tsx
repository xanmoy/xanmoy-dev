"use client"

import { CldImage } from "next-cloudinary"
import { useState } from "react"

export function CloudinaryPortrait({ src, fallback }: { src: string; fallback: string }) {
  const [failed, setFailed] = useState(false)
  if (failed || !process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) {
    return <img src={failed ? fallback : src} alt="Portrait of Tanmoy Ganguly" width={1536} height={1536} decoding="async" />
  }
  return <CldImage src={src} alt="Portrait of Tanmoy Ganguly" width={1536} height={1536}
    sizes="(max-width: 800px) 90vw, 520px" crop="fill" gravity="face"
    onError={() => { setFailed(true); return false }} />
}
