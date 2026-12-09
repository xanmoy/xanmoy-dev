import "server-only"

// Resolve only the designated public PDF, never enumerate the account.
const resumeFolder = "xanmoy-website/documents"
const resumeName = "TanmoyGangulyResume"

export async function getCloudinaryResume(): Promise<string | undefined> {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME?.trim()
  const key = process.env.CLOUDINARY_API_KEY?.trim()
  const secret = process.env.CLOUDINARY_API_SECRET?.trim()
  if (!cloud || !/^[a-zA-Z0-9_-]+$/.test(cloud) || !key || !secret) return undefined
  for (const id of [resumeFolder + "/" + resumeName, resumeName]) {
    try {
      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/image/upload/${encodeURIComponent(id)}`, {
        headers: { Authorization: "Basic " + Buffer.from(key + ":" + secret).toString("base64") },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
        redirect: "error",
      })
      if (!response.ok) continue
      const asset = await response.json()
      if (asset.public_id !== id || (id === resumeName && asset.asset_folder !== resumeFolder) ||
          asset.format !== "pdf" || asset.type !== "upload" || asset.access_mode === "authenticated" ||
          (Array.isArray(asset.access_control) && asset.access_control.length)) continue
      const url = new URL(asset.secure_url)
      if (url.protocol !== "https:" || url.hostname !== "res.cloudinary.com" || url.username || url.password ||
          !url.pathname.startsWith(`/${cloud}/image/upload/`) || !url.pathname.endsWith(".pdf")) continue
      return url.href
    } catch {}
  }
  return undefined
}

 // Cloudinary Media Library folders and public IDs may differ. Try the exact
 // folder-qualified ID first, then the short ID only if its folder matches.
export async function getCloudinaryPortrait(): Promise<string | undefined> {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME?.trim()
  const key = process.env.CLOUDINARY_API_KEY?.trim()
  const secret = process.env.CLOUDINARY_API_SECRET?.trim()
  if (!cloud || !/^[a-zA-Z0-9_-]+$/.test(cloud) || !key || !secret) return undefined
  const folder = "xanmoy-website/profile"
  for (const id of [folder + "/xanmoy", "xanmoy"]) {
    try {
      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/resources/image/upload/${encodeURIComponent(id)}`, {
        headers: { Authorization: "Basic " + Buffer.from(key + ":" + secret).toString("base64") },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
        redirect: "error",
      })
      if (!response.ok) continue
      const asset = await response.json()
      if (asset.public_id !== id || (id === "xanmoy" && asset.asset_folder !== folder) ||
          asset.type !== "upload" || !["jpg", "jpeg", "png", "webp", "avif"].includes(asset.format) ||
          asset.access_mode === "authenticated" || (Array.isArray(asset.access_control) && asset.access_control.length)) continue
      const url = new URL(asset.secure_url)
      const prefix = `/${cloud}/image/upload/`
      if (url.protocol !== "https:" || url.hostname !== "res.cloudinary.com" || url.username || url.password || !url.pathname.startsWith(prefix)) continue
      url.pathname = prefix + "f_auto,q_auto,w_1200/" + url.pathname.slice(prefix.length)
      return url.href
    } catch {}
  }
  return undefined
}
