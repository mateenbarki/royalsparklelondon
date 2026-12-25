import { useEffect } from 'react'

/**
 * Keeps the document title and description in step with the current route.
 * Static defaults live in index.html for crawlers that do not run JavaScript.
 */
export default function usePageMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title

    const setMeta = (selector, attribute, value) => {
      const node = document.head.querySelector(selector)
      if (node && value) node.setAttribute(attribute, value)
    }

    if (description) {
      setMeta('meta[name="description"]', 'content', description)
      setMeta('meta[property="og:description"]', 'content', description)
      setMeta('meta[name="twitter:description"]', 'content', description)
    }
    if (title) {
      setMeta('meta[property="og:title"]', 'content', title)
      setMeta('meta[name="twitter:title"]', 'content', title)
    }
  }, [title, description])
}
