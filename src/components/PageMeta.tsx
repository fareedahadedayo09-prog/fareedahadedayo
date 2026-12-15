import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getRouteMeta, routeUrl } from '../data/seo'

/**
 * Keeps <title>, meta description, canonical and Open Graph/Twitter tags in
 * sync with the current route during client-side navigation. Prerendered
 * pages already carry the right tags in their static HTML; this only updates
 * them when the router changes path without a full page load. Rendering
 * nothing — no visual or layout impact.
 */

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = getRouteMeta(pathname)
    const url = routeUrl(pathname)
    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', meta.description)
    setCanonical(url)
  }, [pathname])

  return null
}
