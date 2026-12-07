/**
 * Checks if the value is a FileList instance.
 * Safely returns false in environments where the global FileList API is unavailable.
 *
 * Проверяет, является ли значение экземпляром FileList.
 * Безопасно возвращает false в окружениях, где глобальный API FileList недоступен.
 * @param value value to check / проверяемое значение
 * @returns true if value is a FileList instance / true, если значение является экземпляром FileList
 */
export function isFileList(value?: unknown): value is FileList {
  return typeof FileList === 'function' && value instanceof FileList
}
