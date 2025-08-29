import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '基本情報技術者試験 セキュリティ学習アプリ',
  description: '基本情報技術者試験のセキュリティ分野を完璧にマスターするための学習アプリ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}