type OnShow = (el: Element) => void

const callbacks = new WeakMap<Element, OnShow>()
let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
        observer?.unobserve(entry.target)
        callbacks.get(entry.target)?.(entry.target)
        callbacks.delete(entry.target)
      }
    },
    { rootMargin: '1000000px 0px -10% 0px', threshold: 0 },
  )
  return observer
}

export function observeReveal(el: Element, onShow: OnShow): () => void {
  if (typeof IntersectionObserver === 'undefined') {
    onShow(el)
    return () => {}
  }
  callbacks.set(el, onShow)
  getObserver().observe(el)
  return () => {
    callbacks.delete(el)
    observer?.unobserve(el)
  }
}

export const markShown: OnShow = (el) => el.setAttribute('data-shown', '')
