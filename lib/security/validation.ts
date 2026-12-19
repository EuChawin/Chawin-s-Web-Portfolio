const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function isValidUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID_REGEX.test(value)
}

export function isValidSlug(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length >= 1 &&
    value.length <= 150 &&
    SLUG_REGEX.test(value)
  )
}

export function sanitizeUrl(
  value: string | null | undefined,
  options?: { allowMailto?: boolean }
): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed) return null

  try {
    const parsed = new URL(trimmed)
    const allowed = options?.allowMailto
      ? ['https:', 'http:', 'mailto:']
      : ['https:', 'http:']
    if (!allowed.includes(parsed.protocol)) {
      return null
    }
    return parsed.toString()
  } catch {
    return null
  }
}

export function safeParseStringArray(
  raw: string | null | undefined,
  maxItems = 50,
  maxLen = 80
): string[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item): item is string => typeof item === 'string')
      .map((item) => item.trim().slice(0, maxLen))
      .filter((item) => item.length > 0)
      .slice(0, maxItems)
  } catch {
    return []
  }
}

export function validateUploadFile(
  file: File,
  allowedMimeTypes: string[],
  maxBytes: number
): { ok: true } | { ok: false; error: string } {
  if (!file || file.size <= 0) {
    return { ok: false, error: 'File is empty or missing.' }
  }
  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024))
    return { ok: false, error: `File exceeds maximum size of ${maxMb} MB.` }
  }
  if (!allowedMimeTypes.includes(file.type)) {
    return { ok: false, error: 'Unsupported file type.' }
  }
  return { ok: true }
}

export function sanitizeFilename(name: string, fallback = 'file'): string {
  const cleaned = name
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/\.{2,}/g, '.')
    .replace(/^[._-]+/, '')
    .slice(0, 120)
  return cleaned || fallback
}

/**
 * Defense-in-depth HTML sanitizer for trusted rich-text blog posts rendered
 * via dangerouslySetInnerHTML. Strips active content tags, event handlers,
 * and dangerous URI schemes.
 */
export function sanitizeHtml(html: string): string {
  if (!html) return ''

  let out = html
  // Remove dangerous block tags and their contents
  out = out.replace(
    /<\s*(script|iframe|object|embed|style|form|applet|noscript)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
    ''
  )
  // Remove self-closing / unclosed dangerous tags
  out = out.replace(
    /<\s*(script|iframe|object|embed|style|form|base|meta|link|applet)\b[^>]*\/?>/gi,
    ''
  )
  // Remove inline event handlers (on*="...", on*='...', on*=value)
  out = out.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
  // Remove javascript:, vbscript:, and data:text/html URIs in href/src/xlink:href/formaction
  out = out.replace(
    /\s+(href|src|xlink:href|formaction|action)\s*=\s*("|\')\s*(?:javascript:|vbscript:|data\s*:\s*text\/html)[^"']*\2/gi,
    ' $1="#"'
  )
  out = out.replace(
    /\s+(href|src|xlink:href|formaction|action)\s*=\s*(?:javascript:|vbscript:|data\s*:\s*text\/html)[^\s>]*/gi,
    ' $1="#"'
  )

  return out
}

export function safeActionError(context: string, error: unknown): string {
  console.error(`[${context}]`, error)
  return 'Operation failed. Please check your input and try again.'
}
