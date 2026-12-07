/**
 * Checks if the value is a RadioNodeList instance.
 * Safely returns false in environments where the global RadioNodeList API is unavailable.
 *
 * Проверяет, является ли значение экземпляром RadioNodeList.
 * Безопасно возвращает false в окружениях, где глобальный API RadioNodeList недоступен.
 * @param value value to check / проверяемое значение
 * @returns true if value is a RadioNodeList instance / true, если значение является экземпляром RadioNodeList
 */
export function isRadioNodeList(value?: unknown): value is RadioNodeList {
  return typeof RadioNodeList === 'function' && value instanceof RadioNodeList
}
