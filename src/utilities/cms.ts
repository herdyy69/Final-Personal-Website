const LOCALE_PREFIX_REGEX = /^\/(en|zh-TW)(?=\/|$)/

const isExternalPath = (path: string) => /^https?:\/\//i.test(path)

const isAnchor = (path: string) => path.startsWith('#')

export const resolveMediaUrl = (media: unknown): string => {
  if (!media) return ''
  if (typeof media === 'string') return media
  if (typeof media === 'number') return ''
  if (typeof media === 'object' && media !== null && 'url' in media) {
    const maybeUrl = (media as { url?: string | null }).url
    return maybeUrl ?? ''
  }
  return ''
}

export const normalizeRelativePath = (path?: string | null): string => {
  if (!path) return '/'
  if (isExternalPath(path) || isAnchor(path)) return path
  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`
  const stripped = withLeadingSlash.replace(LOCALE_PREFIX_REGEX, '')
  return stripped === '' ? '/' : stripped
}

export const localizedHref = (locale: string, path?: string | null): string => {
  if (!path) return `/${locale}`
  if (isExternalPath(path) || isAnchor(path)) return path
  const relative = normalizeRelativePath(path)
  if (relative === '/') return `/${locale}`
  return `/${locale}${relative}`
}

