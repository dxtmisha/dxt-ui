/** Allowed raster image base64 data URL pattern (excludes SVG to prevent script injection) / Разрешённый шаблон растровых data URL (без SVG) */
const SAFE_DATA_IMAGE_PATTERN = /^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[A-Za-z0-9+/=\s]+$/i

/** Checks whether a string contains ASCII control characters / Проверяет наличие управляющих символов ASCII */
function hasControlCharacter(value: string): boolean {
  const count = value.length

  for (let index = 0; index < count; index++) {
    const code = value.charCodeAt(index)

    if (code <= 0x1F || code === 0x7F) {
      return true
    }
  }

  return false
}

/**
 * Validates that a URL is safe for marker icons or external map resources.
 * Allows http(s) URLs, root-relative paths, and raster base64 image data URLs.
 *
 * Проверяет безопасность URL для иконок меток и внешних ресурсов карт.
 * Разрешает http(s), относительные пути от корня и растровые base64 data URL.
 * @param url candidate URL / проверяемый URL
 * @param allowDataImage whether to permit base64 raster image data URLs / разрешать ли растровые data URL
 * @returns true if safe / true, если безопасен
 */
export function isSafeMapUrl(url: string, allowDataImage = true): boolean {
  const trimmed = url.trim()

  if (!trimmed || hasControlCharacter(trimmed)) {
    return false
  }

  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//') && !trimmed.startsWith('/\\')
  }

  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed)
      return parsed.protocol === 'https:' || parsed.protocol === 'http:'
    } catch {
      return false
    }
  }

  return allowDataImage && SAFE_DATA_IMAGE_PATTERN.test(trimmed)
}
