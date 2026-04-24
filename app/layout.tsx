import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '孕育饮食安全助手 | IVF移植后及孕期饮食指南',
  description: '专为IVF移植后及孕期人群设计的AI饮食安全助手。提供食材风险三级预警、中医药膳排查、个性化营养建议，守护母婴健康。',
  keywords: ['IVF', '试管婴儿', '孕期饮食', '移植后饮食', '饮食禁忌', '孕妇食谱', '胚胎移植'],
  authors: [{ name: '孕育助手团队' }],
  robots: 'index, follow',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: '孕育助手',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    title: '孕育饮食安全助手',
    description: '专为IVF移植后及孕期人群设计的AI饮食安全助手',
    locale: 'zh_CN',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#f83d6a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* iOS PWA 图标 */}
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192x192.png" />
        {/* Service Worker 注册 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js', { scope: '/' })
                    .catch(function(err) { console.log('SW registration failed:', err); });
                });
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-cream-100">
        <div className="max-w-md mx-auto min-h-screen relative bg-cream-50 shadow-sm">
          {children}
        </div>
      </body>
    </html>
  )
}
