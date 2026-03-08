import "../styles/globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "LP Archive by lphang",
  description: "A personal LP archive with a shelf-style layout"
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
