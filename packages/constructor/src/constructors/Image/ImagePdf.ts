// ai-none

import { isFile, isString, strSplit } from '@dxtmisha/functional'

import { ImageFile } from './ImageFile'

/** Fast filter before parsing a possible PDF URL / Быстрый отбор возможных адресов PDF перед разбором URL */
const REGEX_EXTENSION = /^[^?#]*\.pdf(?:[?#]|$)/i

/** Base for validating relative paths without a browser / База для проверки относительных путей без браузера */
const PDF_URL_BASE = 'https://example.invalid/'

/**
 * Class for working with PDF files.
 * It provides methods for identifying PDF files and generating
 * source URLs with customized view parameters.
 *
 * Класс для работы с PDF-файлами.
 * Предоставляет методы для идентификации PDF-файлов и генерации
 * исходных URL-адресов с настраиваемыми параметрами просмотра.
 */
export class ImagePdf {
  /**
   * Accepts relative or HTTP(S) PDF paths and uploaded files with the PDF MIME type.
   *
   * Принимает относительные и HTTP(S) пути к PDF и загруженные файлы с MIME-типом PDF.
   * @param file verified file / проверяемый файл
   * @returns returns true if the file is a PDF / возвращает true, если файл является PDF
   */
  static isPdf(file?: unknown): boolean {
    if (isString(file)) {
      const source = file.trim()

      if (!REGEX_EXTENSION.test(source) || !URL.canParse(source, PDF_URL_BASE)) {
        return false
      }

      const url = new URL(source, PDF_URL_BASE)
      return (url.protocol === 'https:' || url.protocol === 'http:')
        && url.pathname.toLowerCase().endsWith('.pdf')
    }

    return isFile(file) && file.type === 'application/pdf'
  }

  /**
   * Returns a PDF source with viewer parameters while preserving its query and fragment options.
   *
   * Возвращает источник PDF с параметрами просмотра, сохраняя его query и параметры fragment.
   * @param file PDF URL or file to read / URL PDF или файл для чтения
   * @returns PDF source with viewer parameters or an empty string / источник PDF с параметрами просмотра или пустая строка
   */
  static async get(file: string | File): Promise<string> {
    if (!this.isPdf(file)) {
      return ''
    }

    const source = isString(file) ? file : await ImageFile.getFileReader(file)
    return source ? this.getSource(source) : ''
  }

  /**
   * Merges viewer parameters into a single fragment without changing the resource URL.
   *
   * Объединяет параметры просмотра в одном fragment, не изменяя URL ресурса.
   * @param source PDF source URL / URL источника PDF
   * @returns PDF source with merged viewer parameters / источник PDF с объединёнными параметрами просмотра
   */
  protected static getSource(source: string): string {
    const [sourceUrl, fragment] = strSplit(source, '#', 2)
    const parameters = new URLSearchParams(fragment)

    parameters.set('toolbar', '0')
    parameters.set('scrollbar', '1')

    return `${sourceUrl}#${parameters.toString()}`
  }
}
