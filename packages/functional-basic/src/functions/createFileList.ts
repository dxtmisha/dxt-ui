import { isDomRuntime } from './isDomRuntime'
import { isFile } from './isFile'
import { isFileList } from './isFileList'
import { isNull } from './isNull'
import { toArray } from './toArray'

/**
 * Creates a FileList from a File, an array of File objects, or an existing FileList via DataTransfer.
 * Returns undefined in non-DOM environments, when DataTransfer/File is unavailable, or when no valid File items are provided.
 *
 * Создаёт FileList из File, массива объектов File или существующего FileList с помощью DataTransfer.
 * Возвращает undefined вне DOM-окружения, при недоступности DataTransfer/File или при отсутствии валидных объектов File.
 * @param value file, array of files, or FileList / файл, массив файлов или FileList
 * @param multiple whether multiple files are allowed (if false, keeps only the first file) / разрешено ли несколько файлов (если false, сохраняет только первый файл)
 * @returns created FileList or undefined / созданный FileList или undefined
 */
export function createFileList(
  value?: File | readonly File[] | FileList | null,
  multiple: boolean = true
): FileList | undefined {
  if (
    !isDomRuntime()
    || isNull(value)
  ) {
    return undefined
  }

  const isList = isFileList(value)

  if (isList && (multiple || value.length <= 1)) {
    return value
  }

  if (typeof DataTransfer !== 'function') {
    return undefined
  }

  const sourceList: readonly unknown[] = isList
    ? Array.from(value)
    : toArray(value)
  let dataTransfer: DataTransfer | undefined

  for (const item of sourceList) {
    if (isFile(item)) {
      dataTransfer ??= new DataTransfer()
      dataTransfer.items.add(item)

      if (!multiple) {
        break
      }
    }
  }

  return dataTransfer?.files
}
