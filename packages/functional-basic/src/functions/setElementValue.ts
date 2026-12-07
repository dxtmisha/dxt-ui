import { anyToString } from './anyToString'
import { createFileList } from './createFileList'
import { getElement } from './getElement'
import { inArray } from './inArray'
import { isArray } from './isArray'
import { isDomRuntime } from './isDomRuntime'
import { isFile } from './isFile'
import { isFileList } from './isFileList'
import { isNull } from './isNull'
import { isRadioNodeList } from './isRadioNodeList'

import type { ElementOrString } from '../types/basicTypes'

/** Input control types ignored during value assignment / Типы элементов ввода, игнорируемые при присвоении значений */
const IGNORED_INPUT_TYPES = ['button', 'submit', 'reset', 'image'] as const

/**
 * Converts a form control value to a string while preserving whitespace and boolean text.
 *
 * Преобразует значение элемента формы в строку с сохранением пробелов и текстового вида булевых значений.
 * @param value input value / входное значение
 * @returns string representation / строковое представление
 */
function toStringValue(value: unknown): string {
  return anyToString(
    value,
    {
      isBooleanString: true,
      trim: false
    }
  )
}

/**
 * Sets or clears files on a native file input element.
 * Supports FileList directly, File / File[] via DataTransfer, and clearing on empty/nullish values or empty arrays.
 *
 * Устанавливает или очищает файлы на нативном элементе input[type="file"].
 * Поддерживает FileList напрямую, File / File[] через DataTransfer, а также очистку при пустых значениях или пустом массиве.
 * @param targetElement file input element / элемент input[type="file"]
 * @param value file, array of files, FileList, or empty value / файл, массив файлов, FileList или пустое значение
 * @returns true if file input state was updated, false otherwise / true, если состояние поля файла было обновлено, иначе false
 */
function setFileValue(
  targetElement: HTMLInputElement,
  value: unknown
): boolean {
  if (
    isNull(value)
    || value === ''
    || (isArray(value) && value.length === 0)
  ) {
    targetElement.value = ''
    return true
  }

  let fileInput: File | readonly File[] | FileList | undefined

  if (
    isFileList(value)
    || isFile(value)
  ) {
    fileInput = value
  } else if (isArray(value)) {
    fileInput = value.filter(isFile)
  }

  const fileList = createFileList(fileInput, targetElement.multiple)

  if (!fileList) {
    return false
  }

  targetElement.files = fileList
  return true
}

/**
 * Sets the value on a native HTMLInputElement according to its input type.
 *
 * Устанавливает значение на нативном HTMLInputElement в соответствии с типом поля.
 * @param targetElement target input element / целевой элемент input
 * @param value new value to assign / новое устанавливаемое значение
 * @returns true if input state was updated, false otherwise / true, если состояние поля было обновлено, иначе false
 */
function setInputValue(
  targetElement: HTMLInputElement,
  value: unknown
): boolean {
  if (inArray<string>(IGNORED_INPUT_TYPES, targetElement.type)) {
    return false
  }

  if (targetElement.type === 'checkbox') {
    targetElement.checked = Boolean(value)
    return true
  }

  if (targetElement.type === 'file') {
    return setFileValue(targetElement, value)
  }

  const stringValue = toStringValue(value)

  if (targetElement.type === 'radio') {
    targetElement.checked = !isNull(value) && targetElement.value === stringValue
  } else {
    targetElement.value = stringValue
  }

  return true
}

/**
 * Sets the value on every Element inside a RadioNodeList.
 *
 * Устанавливает значение на каждом Element внутри RadioNodeList.
 * @param list target RadioNodeList / целевой список RadioNodeList
 * @param value new value to assign / новое устанавливаемое значение
 * @returns true if at least one control value was updated, false otherwise / true, если значение хотя бы одного контрола было обновлено, иначе false
 */
function setRadioNodeListValue(
  list: RadioNodeList,
  value: unknown
): boolean {
  let updated = false

  for (const node of Array.from(list)) {
    if (
      node instanceof Element
      && setElementValue(node, value)
    ) {
      updated = true
    }
  }

  return updated
}

/**
 * Sets the value on a native HTML form control element, selector target, or RadioNodeList.
 * Supports input (text, number, checkbox, radio, file via File/File[]/FileList or clearing), textarea, select, and grouped controls in a RadioNodeList.
 *
 * Устанавливает значение на нативном HTML-элементе управления формы, элементе по селектору или RadioNodeList.
 * Поддерживает input (text, number, checkbox, radio, file через File/File[]/FileList или очистку), textarea, select и сгруппированные контролы в RadioNodeList.
 * @param element DOM element, CSS selector, or RadioNodeList / элемент DOM, CSS-селектор или RadioNodeList
 * @param value new value to assign / новое устанавливаемое значение
 * @returns true if at least one control value was updated, false otherwise / true, если значение хотя бы одного контрола было обновлено, иначе false
 */
export function setElementValue(
  element?: ElementOrString<Element> | RadioNodeList | null,
  value?: unknown
): boolean {
  if (
    !isDomRuntime()
    || isNull(element)
  ) {
    return false
  }

  if (isRadioNodeList(element)) {
    return setRadioNodeListValue(element, value)
  }

  const targetElement = getElement(element)

  if (!targetElement) {
    return false
  }

  if (targetElement instanceof HTMLInputElement) {
    return setInputValue(targetElement, value)
  }

  if (
    targetElement instanceof HTMLTextAreaElement
    || targetElement instanceof HTMLSelectElement
  ) {
    targetElement.value = toStringValue(value)
    return true
  }

  return false
}
