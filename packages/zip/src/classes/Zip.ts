import { createElement, getObjectNull, isDomRuntime, isString } from '@dxtmisha/functional-basic'
import { ZipEncoder } from './ZipEncoder'
import { type ZipFileData, type ZipFilesMap, type ZipOptions } from '../types/zipTypes'

/**
 * Class for creating and managing ZIP archives.
 *
 * Класс для создания и управления ZIP-архивами.
 */
export class Zip {
  /** Map of file paths to binary payloads / Карта путей файлов и их бинарного содержимого */
  protected readonly data: ZipFilesMap = getObjectNull<Uint8Array>()
  /** ZIP binary encoder instance / Экземпляр кодировщика ZIP-архивов */
  protected readonly encoder: ZipEncoder
  /** Cached compiled ZIP buffer / Кэшированный буфер сформированного ZIP-архива */
  protected buffer?: Uint8Array

  /**
   * Constructor
   * @param name Archive name / Название архива
   * @param options ZIP options / Настройки ZIP
   */
  constructor(
    protected name: string,
    protected options: ZipOptions = { level: 6 }
  ) {
    this.encoder = new ZipEncoder(this.options)
  }

  /**
   * Checks if the archive has data.
   *
   * Проверяет, есть ли данные в архиве.
   * @returns True if at least one file is added / True, если добавлен хотя бы один файл
   */
  is(): boolean {
    return Object.keys(this.data).length !== 0
  }

  /**
   * Returns the ZIP buffer.
   *
   * Возвращает буфер ZIP.
   * @returns Compiled ZIP archive bytes or undefined / Буфер ZIP-архива или undefined
   */
  get(): Uint8Array | undefined {
    if (this.is()) {
      if (!this.buffer) {
        this.buffer = this.encoder.encode(this.data, this.options)
      }

      return this.buffer
    }

    return undefined
  }

  /**
   * Sets the archive name.
   *
   * Устанавливает название архива.
   * @param name Archive name / Название архива
   * @returns Current instance / Текущий экземпляр
   */
  setName(name: string): this {
    this.name = name
    return this
  }

  /**
   * Sets the ZIP options.
   *
   * Устанавливает настройки ZIP.
   * @param options ZIP options / Настройки ZIP
   * @returns Current instance / Текущий экземпляр
   */
  setOptions(options: ZipOptions): this {
    this.options = options ? { ...options } : {}
    this.encoder.setOptions(this.options)
    this.buffer = undefined
    return this
  }

  /**
   * Adds a file to the archive.
   *
   * Добавляет файл в архив.
   * @param pathName File path or name / Путь или название файла
   * @param data File content / Содержимое файла
   * @returns Current instance / Текущий экземпляр
   */
  addFile(
    pathName: string,
    data?: ZipFileData
  ): this {
    const reformed = this.reformedData(data)

    if (reformed) {
      this.data[pathName] = reformed
      this.buffer = undefined
    }

    return this
  }

  /**
   * Deletes a file from the archive by name.
   *
   * Удаляет файл из архива по имени.
   * @param pathName File path or name / Путь или название файла
   * @returns Current instance / Текущий экземпляр
   */
  removeFile(pathName: string): this {
    if (pathName in this.data) {
      delete this.data[pathName]
      this.buffer = undefined
    }

    return this
  }

  /**
   * Saves the archive by downloading it in the browser.
   *
   * Сохраняет архив, скачивая его в браузере.
   * @returns Current instance / Текущий экземпляр
   */
  save(): this {
    if (isDomRuntime()) {
      const buffer = this.get()

      if (buffer) {
        const blob = new Blob([buffer.slice()], { type: 'application/zip' })
        const url = URL.createObjectURL(blob)
        let dispatched = false

        try {
          const element = createElement<HTMLAnchorElement>(
            undefined,
            'a',
            {
              href: url,
              download: this.name
            }
          )

          if (element) {
            element.click()
            dispatched = true
          }
        } finally {
          if (dispatched) {
            setTimeout(() => {
              URL.revokeObjectURL(url)
            }, 0)
          } else {
            URL.revokeObjectURL(url)
          }
        }
      }
    }

    return this
  }

  /**
   * Reforms data before adding it to the archive.
   *
   * Преобразует данные перед добавлением в архив.
   * @param data File data / Данные файла
   * @returns Normalized binary payload or undefined / Нормализованные бинарные данные или undefined
   */
  protected reformedData(data?: ZipFileData): Uint8Array | undefined {
    if (data !== undefined && data !== null) {
      if (isString(data)) {
        return new TextEncoder().encode(data)
      }

      if (data instanceof Uint8Array) {
        return data
      }

      if (data instanceof ArrayBuffer) {
        return new Uint8Array(data)
      }

      if (ArrayBuffer.isView(data)) {
        return new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
      }
    }

    return undefined
  }
}
