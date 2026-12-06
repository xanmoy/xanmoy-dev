import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"
import { pageMetadata, defaultDescription, siteUrl, siteName, personId, jsonLd } from "@/lib/seo"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingShell } from "@/components/floating-shell"
import './globals.css'


const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  ...pageMetadata("Tanmoy Ganguly | Data Engineer", defaultDescription, "/"),
  metadataBase: new URL(siteUrl),
  robots: { index:true, follow:true, googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1} },
  icons: { icon: [{url:"/icon.svg",type:"image/svg+xml",sizes:"any"}] },
  applicationName:"xanmoy",
  authors:[{name:siteName,url:siteUrl}],
  creator:siteName,
  publisher:siteName
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background text-foreground`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context":"https://schema.org",
              "@graph":[
                {"@type":"Person","@id":personId,name:siteName,url:siteUrl,alternateName:"xanmoy",jobTitle:"Data engineering professional",description:defaultDescription,sameAs:["https://github.com/xanmoy","https://www.linkedin.com/in/xanmoy","https://twitter.com/xanmoy"],alumniOf:{"@type":"CollegeOrUniversity",name:"Maulana Abul Kalam Azad University of Technology"},knowsAbout:["Data engineering","ETL","Python","SQL","Data integration","Data quality","ClickHouse","Analytical databases"],image:"https://res.cloudinary.com/ccxvo8lk/image/upload/v1796126130/IMG_20261201_161819_231.jpg"},
                {"@type":"WebSite","@id":siteUrl+"/#website",url:siteUrl,name:"xanmoy",alternateName:siteName,description:defaultDescription,publisher:{"@id":personId},inLanguage:"en"}
              ]
            })
          }}
        />

        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={true} disableTransitionOnChange>
          <div className="flex flex-col min-h-screen">
            <Header />
            <div className="flex-grow">{children}</div>
            <Footer />
            <FloatingShell />
          </div>

        </ThemeProvider>
        <Script src="https://scripts.simpleanalyticscdn.com/latest.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}


