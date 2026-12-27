import { createElement } from './createElement'
import { isDomRuntime } from './isDomRuntime'
import { ErrorCenter } from '../classes/ErrorCenter'

/**
 * Fallback method to copy text to the clipboard using a temporary textarea and execCommand.
 *
 * Резервный метод копирования текста в буфер обмена с использованием временного textarea и execCommand.
 * @param text text for recording / текст для записи
 * @returns true if the text was copied / true, если текст скопирован
 */
function copyByExecCommand(text: string): boolean {
  const textarea = createElement<HTMLTextAreaElement>(document.body, 'textarea', (element) => {
    element.value = text
    element.setAttribute('readonly', '')
    element.style.position = 'fixed'
    element.style.opacity = '0'
    element.style.pointerEvents = 'none'
  })

  try {
    if (textarea) {
      textarea.select()
      return document.execCommand?.('copy', false, text) === true
    }

    return false
  } catch {
    // Fallback execution failed / Ошибка выполнения резервного копирования
    return false
  } finally {
    textarea?.remove()
  }
}

/**
 * Writes text data to the system clipboard using the modern Clipboard API with an execCommand fallback.
 *
 * Записывает текстовые данные в системный буфер обмена с использованием современного Clipboard API и резервного метода execCommand.
 * @param text text for recording / текст для записи
 * @returns true if the text was written, false on failure or outside the browser /
 * true, если текст записан, false при неудаче или вне браузера
 */
export async function writeClipboardData(text: string): Promise<boolean> {
  if (isDomRuntime()) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch (error) {
      const isCopied = copyByExecCommand(text)

      ErrorCenter.on({
        group: 'clipboard',
        code: 'error',
        details: error
      })

      return isCopied
    }
  }

  return false
}
