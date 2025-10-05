import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { ChatbotSidebar } from "@/components/chatbot-sidebar"
import "./globals.css"

export const metadata: Metadata = {
  title: "Space Biology Knowledge Engine | NASA Space Apps Challenge",
  description:
    "Explore space biology research with AI-powered insights, gamified learning, and interactive knowledge exploration",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <ChatbotSidebar />
        <Analytics />
      </body>
    </html>
  )
}
