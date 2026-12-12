import { useEffect } from 'react'

const SITE_URL = 'https://aquavwatersolutions.in'

function upsertMeta(attrName, attrValue, content) {
  if (typeof document === 'undefined' || !content) return
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (typeof document === 'undefined' || !href) return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Updates per-route SEO, AEO, Open Graph, canonical URL, robots, and breadcrumb JSON-LD.
 */
export function SeoHead({
  title,
  description,
  keywords,
  path = '/',
  noindex = false,
  breadcrumbName,
}) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`

    if (title) document.title = title
    upsertMeta('name', 'description', description)
    if (keywords) upsertMeta('name', 'keywords', keywords)
    upsertMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    )
    upsertLink('canonical', canonicalUrl)

    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)

    // Route-level BreadcrumbList JSON-LD
    const scriptId = 'route-breadcrumb-ld'
    let ldEl = document.getElementById(scriptId)
    if (breadcrumbName && path !== '/') {
      if (!ldEl) {
        ldEl = document.createElement('script')
        ldEl.id = scriptId
        ldEl.type = 'application/ld+json'
        document.head.appendChild(ldEl)
      }
      ldEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbName,
            item: canonicalUrl,
          },
        ],
      })
    } else if (ldEl) {
      ldEl.remove()
    }
  }, [title, description, keywords, path, noindex, breadcrumbName])

  return null
}
