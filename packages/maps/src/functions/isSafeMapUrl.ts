/** Allowed data URL image prefix / Разрешённый префикс data URL для изображений */
const SAFE_DATA_IMAGE_PATTERN = /^data:image\/(?:png|jpeg|jpg|gif|webp|svg\+xml);base64,/i

/**
 * Validates that a URL is safe for marker icons or external map resources.
 * Allows http(s), root-relative paths, and base64 image data URLs.
 *
 * Проверяет безопасность URL для иконок меток и внешних ресурсов карт.
 * Разрешает http(s), относительные пути от корня и base64 data URL изображений.
 * @param url candidate URL / проверяемый URL
 * @returns true if safe / true, если безопасен
 */
export function isSafeMapUrl(url: string): boolean {
  const trimmed = url.trim()

  if (!trimmed) {
    return false
  }

  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return true
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true
  }

  return SAFE_DATA_IMAGE_PATTERN.test(trimmed)
}
