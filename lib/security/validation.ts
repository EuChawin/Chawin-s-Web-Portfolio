import sanitizeHtmlLib from 'sanitize-html'

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

// Disallows ?, &, quotes, whitespace, and control chars to prevent mailto: parameter injection
export const SAFE_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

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

export function isValidEmail(value: string): boolean {
  return value.length <= 160 && SAFE_EMAIL_REGEX.test(value)
}

export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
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
 * Parser-based allowlist HTML sanitizer for TipTap rich-text blog content.
 * Safe for both write-time storage and render-time defense-in-depth.
 */
export function sanitizeHtml(html: string): string {
  if (!html) return ''

  return sanitizeHtmlLib(html, {
    allowedTags: [
      'p', 'br', 'hr',
      'h1', 'h2', 'h3', 'h4',
      'ul', 'ol', 'li',
      'blockquote', 'pre', 'code',
      'strong', 'b', 'em', 'i', 'u', 's',
      'a', 'img',
      'table', 'thead', 'tbody', 'tr', 'th', 'td',
      'span', 'div', 'figure', 'figcaption',
    ],
    allowedAttributes: {
      a: ['href', 'title', 'target', 'rel', 'class'],
      img: ['src', 'alt', 'title', 'width', 'height', 'class', 'loading'],
      code: ['class'],
      pre: ['class'],
      span: ['class'],
      div: ['class'],
      p: ['class'],
      h1: ['class', 'id'],
      h2: ['class', 'id'],
      h3: ['class', 'id'],
      h4: ['class', 'id'],
      th: ['colspan', 'rowspan', 'class'],
      td: ['colspan', 'rowspan', 'class'],
      figure: ['class'],
      figcaption: ['class'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedSchemesByTag: {
      img: ['http', 'https'],
      a: ['http', 'https', 'mailto'],
    },
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtmlLib.simpleTransform('a', {
        rel: 'noopener noreferrer',
      }, true),
    },
  })
}

export async function verifyTurnstileToken(token: unknown): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim()
  if (!secret) return true // Optional until Turnstile keys are configured
  if (typeof token !== 'string' || token.trim().length === 0) return false

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token.trim() }),
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return false
    const data = (await res.json()) as { success?: boolean }
    return Boolean(data.success)
  } catch {
    return false
  }
}

export function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

export function safeActionError(context: string, error: unknown): string {
  console.error(`[${context}]`, error)
  return 'Operation failed. Please check your input and try again.'
}
