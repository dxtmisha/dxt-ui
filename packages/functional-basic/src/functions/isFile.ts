/**
 * Checks if the value is a File instance.
 * Safely returns false in environments where the global File API is unavailable.
 *
 * Проверяет, является ли значение экземпляром File.
 * Безопасно возвращает false в окружениях, где глобальный API File недоступен.
 * @param value value to check / проверяемое значение
 * @returns true if value is a File instance / true, если значение является экземпляром File
 */
export function isFile(value?: unknown): value is File {
  return typeof File === 'function' && value instanceof File
}
