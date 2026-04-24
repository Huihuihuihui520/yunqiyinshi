import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '孕育饮食安全助手',
    short_name: '孕育助手',
    description: '专为IVF移植后及孕期人群设计的饮食安全AI助手，提供食材风险预警与营养建议',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#fdfcfb',
    theme_color: '#f83d6a',
    categories: ['health', 'medical', 'lifestyle'],
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
