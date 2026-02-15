import "./globals.css"
import { AppShell } from "@/components/shell/AppShell"
import { Providers } from "@/components/Providers"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-aurora">
        <div className="min-h-screen bg-grid">
  <div className="content-brightness">
    <Providers>
      <AppShell>{children}</AppShell>
    </Providers>
  </div>
</div>
      </body>
    </html>
  )
}
