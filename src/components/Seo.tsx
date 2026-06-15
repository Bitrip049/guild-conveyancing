import { useEffect } from 'react'
import { site } from '@/data/site'

/**
 * Minimal document-head manager — sets the page title and meta description
 * on mount without any external dependency.
 */
export default function Seo({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  useEffect(() => {
    const full = `${title} | ${site.name}`
    document.title = full

    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])

  return null
}
