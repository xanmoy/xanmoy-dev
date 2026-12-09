import "server-only"
import { getCloudinaryResume } from "@/lib/cloudinary-server"
import { media } from "@/lib/media"

export async function getResumeUrl(): Promise<string> {
  return (await getCloudinaryResume()) ?? media.resume ?? "https://res.cloudinary.com/ccxvo8lk/image/upload/v1796809651/TanmoyGangulyResume.pdf"
}
