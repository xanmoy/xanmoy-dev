// Public delivery URLs only. Upload credentials must never be included here.
function cloudinaryDelivery(value: string | undefined): string | undefined {
  if (!value) return undefined
  try {
    const url = new URL(value.trim())
    if (url.protocol === "https:" && url.hostname === "res.cloudinary.com" &&
        !url.username && !url.password && /^\/[^/]+\/(image|video|raw)\/upload\//.test(url.pathname)) return url.href
  } catch {}
  return undefined
}

export const media = {
  portrait: cloudinaryDelivery(process.env.NEXT_PUBLIC_CLOUDINARY_PORTRAIT_URL) ??
    "https://res.cloudinary.com/ccxvo8lk/image/upload/f_auto,q_auto,w_1200/v1796126130/IMG_20261201_161819_231.jpg",
  resume: cloudinaryDelivery(process.env.NEXT_PUBLIC_CLOUDINARY_RESUME_URL),
  blogEtl: cloudinaryDelivery(process.env.NEXT_PUBLIC_CLOUDINARY_BLOG_ETL_URL) ?? "/blog/etl-quality.svg",
  blogCover: cloudinaryDelivery(process.env.NEXT_PUBLIC_CLOUDINARY_BLOG_COVER_URL) ?? "/blog/blog-1.png",
  databridge: cloudinaryDelivery(process.env.NEXT_PUBLIC_CLOUDINARY_DATABRIDGE_URL) ?? "/projects/databridge.svg",
  medinova: cloudinaryDelivery(process.env.NEXT_PUBLIC_CLOUDINARY_MEDINOVA_URL) ?? "/projects/medinova-architecture.svg",
  portal: cloudinaryDelivery(process.env.NEXT_PUBLIC_CLOUDINARY_PORTAL_URL) ?? "/projects/portal.svg",
  nearkart: cloudinaryDelivery(process.env.NEXT_PUBLIC_CLOUDINARY_NEARKART_URL) ?? "/projects/nearkart.svg",
}
