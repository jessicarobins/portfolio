const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()

type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

let initialized = false

export function initializeAnalytics() {
  if (!measurementId || initialized || typeof window === 'undefined') return

  const analyticsWindow = window as AnalyticsWindow
  analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? []
  analyticsWindow.gtag =
    analyticsWindow.gtag ??
    function gtag(...args: unknown[]) {
      analyticsWindow.dataLayer?.push(args)
    }

  analyticsWindow.gtag('js', new Date())
  analyticsWindow.gtag('config', measurementId, { send_page_view: false })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.append(script)
  initialized = true
}

export function trackPageView(path: string, title: string) {
  if (!measurementId || typeof window === 'undefined') return
  const analyticsWindow = window as AnalyticsWindow
  analyticsWindow.gtag?.('event', 'page_view', {
    page_location: window.location.origin + path,
    page_title: title,
  })
}
