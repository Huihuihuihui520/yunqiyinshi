// Service Worker for 孕育饮食安全助手 PWA
// 提供离线缓存支持

const CACHE_NAME = 'yunqi-diet-v1'
const STATIC_ASSETS = [
  '/',
  '/chat',
  '/foods',
  '/profile',
]

// 安装时预缓存静态资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(() => {
        // 忽略预缓存失败（网络不通时）
      })
    })
  )
  self.skipWaiting()
})

// 激活时清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  )
  self.clients.claim()
})

// 请求拦截策略：
// - API 请求：Network Only（不缓存 AI 响应）
// - 静态资源：Cache First（优先缓存）
// - 页面导航：Network First（优先网络，降级缓存）
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)

  // API 请求不缓存
  if (url.pathname.startsWith('/api/')) {
    return // 使用默认网络行为
  }

  // 静态资源（JS/CSS/图片）缓存优先
  if (
    url.pathname.match(/\.(js|css|png|jpg|jpeg|webp|svg|ico|woff2?)$/)
  ) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached
        return fetch(event.request).then((response) => {
          if (response.ok) {
            const clone = response.clone()
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone)
            })
          }
          return response
        })
      })
    )
    return
  }

  // 页面导航：Network First
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => {
        return caches.match('/') ?? new Response('离线中，请检查网络', { status: 503 })
      })
    )
  }
})

// Push 通知（预留，暂未启用）
self.addEventListener('push', (event) => {
  if (!event.data) return
  const data = event.data.json()
  event.waitUntil(
    self.registration.showNotification(data.title ?? '孕育助手', {
      body: data.body ?? '',
      icon: '/icons/icon-192x192.png',
    })
  )
})
