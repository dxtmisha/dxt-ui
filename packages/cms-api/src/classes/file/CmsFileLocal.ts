import { isObjectNotArray } from '@dxtmisha/functional-basic'

import { CmsFileAbstract } from '../abstract/CmsFileAbstract'
import type { CmsFileLocalOptions } from '../../types/cmsFileTypes'

/** Dynamic module namespace for Node.js `node:fs/promises` / Тип динамического модуля Node.js `node:fs/promises` */
type NodeFsPromisesModule = typeof import('node:fs/promises')

/** Dynamic module namespace for Node.js `node:path` / Тип динамического модуля Node.js `node:path` */
type NodePathModule = typeof import('node:path')

/** Combined lazy-loaded Node.js filesystem and path modules / Объединённые лениво загружаемые модули файловой системы и путей Node.js */
interface LocalFileModules {
  /** Node.js promise-based filesystem module / Модуль файловой системы Node.js на промисах */
  fs: NodeFsPromisesModule
  /** Node.js path manipulation module / Модуль работы с путями Node.js */
  path: NodePathModule
}

/**
 * Local filesystem file storage provider adapter for `CmsFile`.
 * Persists uploaded binary/media files atomically inside nested folders organized by prefix and logical group.
 *
 * Адаптер локального файлового хранилища для `CmsFile`.
 * Атомарно сохраняет загруженные бинарные и медиа-файлы внутри вложенных папок по префиксу и логической группе.
 */
export class CmsFileLocal extends CmsFileAbstract {
  /** Root directory path where uploaded file folders and files are stored / Корневой путь к директории хранения папок и загруженных файлов */
  protected readonly directory: string

  /** Cached promise resolving Node.js `fs/promises` and `path` modules / Кэшированный промис загрузки модулей Node.js `fs/promises` и `path` */
  protected modulesPromise?: Promise<LocalFileModules>

  /** Monotonic per-instance counter ensuring unique temporary file names during atomic writes / Монотонный счётчик экземпляра для уникальности временных файлов при атомарной записи */
  protected writeSequence: number = 0

  /**
   * Initializes the local filesystem file storage provider.
   *
   * Инициализирует провайдер локального файлового хранилища.
   * @param options Local file storage root directory, optional prefix, and optional public URL / Корневая директория, необязательный префикс и необязательный публичный URL
   */
  constructor(options: CmsFileLocalOptions) {
    super(options)
    this.directory = this.getRequiredConfigValue(
      options.directory,
      'Local file storage directory path is required.'
    )
  }

  /**
   * Checks whether an error indicates a missing file or directory (`ENOENT` / `ENOTDIR` or base 404 shapes).
   *
   * Проверяет, указывает ли ошибка на отсутствие файла или директории (`ENOENT` / `ENOTDIR` или базовые ошибки 404).
   * @param error Caught error instance / Перехваченное исключение
   * @returns True if the target file or directory does not exist / True, если файл или директория отсутствует
   */
  protected override isNotFoundError(error: unknown): boolean {
    return super.isNotFoundError(error)
      || (isObjectNotArray(error) && (error.code === 'ENOENT' || error.code === 'ENOTDIR'))
  }

  /**
   * Lazily imports Node.js `node:fs/promises` and `node:path` modules and caches the resolved namespace.
   *
   * Лениво импортирует модули Node.js `node:fs/promises` и `node:path` и кэширует результат.
   * @returns Loaded `fs` and `path` modules / Загруженные модули `fs` и `path`
   */
  protected getModules(): Promise<LocalFileModules> {
    if (!this.modulesPromise) {
      this.modulesPromise = Promise.all([
        this.loadSdk(() => import('node:fs/promises'), 'node:fs/promises'),
        this.loadSdk(() => import('node:path'), 'node:path')
      ])
        .then(([fs, path]) => ({ fs, path }))
        .catch((error) => {
          this.modulesPromise = undefined
          throw error
        })
    }

    return this.modulesPromise
  }

  /**
   * Deletes a file by storage key from the local filesystem, ignoring missing file errors.
   *
   * Удаляет файл по ключу из локальной файловой системы, игнорируя ошибку отсутствия файла.
   * @param fileKey Full resolved file key / Полный сформированный ключ файла
   */
  protected async deleteFileRaw(fileKey: string): Promise<void> {
    const { fs, path } = await this.getModules()
    const filePath = this.resolveSafePath(path, fileKey)

    try {
      await fs.unlink(filePath)
    } catch (error) {
      if (!this.isNotFoundError(error)) {
        throw error
      }
    }
  }

  /**
   * Resolves a slash-delimited file key into an absolute path strictly contained within `this.directory`.
   *
   * Преобразует ключ файла со слэшами в абсолютный путь, строго ограниченный директорией `this.directory`.
   * @param path Node.js `path` module / Модуль `path` Node.js
   * @param relativeKey Slash-delimited relative file key / Относительный ключ файла со слэшами
   * @returns Contained absolute filesystem path / Безопасный абсолютный путь в файловой системе
   */
  protected resolveSafePath(
    path: NodePathModule,
    relativeKey: string
  ): string {
    if (relativeKey.includes('\0')) {
      throw new Error('File storage path must not contain NUL bytes.')
    }

    const rootDirectory = path.resolve(this.directory)
    const segments = relativeKey.split(/[/\\]/).filter(Boolean)
    const resolvedPath = path.resolve(rootDirectory, ...segments)
    const relativePath = path.relative(rootDirectory, resolvedPath)

    if (
      relativePath.length === 0
      || relativePath === '..'
      || relativePath.startsWith(`..${path.sep}`)
      || path.isAbsolute(relativePath)
    ) {
      throw new Error('Resolved file storage path escapes the configured root directory.')
    }

    return resolvedPath
  }

  /**
   * Atomically writes binary file bytes to disk, creating parent directories recursively as needed.
   *
   * Атомарно записывает бинарное содержимое файла на диск, при необходимости рекурсивно создавая родительские папки.
   * @param fileKey Full resolved file key / Полный сформированный ключ файла
   * @param bytes Binary file content / Бинарное содержимое файла
   */
  protected async writeFileRaw(
    fileKey: string,
    bytes: Uint8Array
  ): Promise<void> {
    const { fs, path } = await this.getModules()
    const filePath = this.resolveSafePath(path, fileKey)
    const parentDirectory = path.dirname(filePath)

    await fs.mkdir(parentDirectory, { recursive: true })

    this.writeSequence += 1
    const randomSuffix = Math.random().toString(36).slice(2, 8)
    const temporaryPath = `${filePath}.${Date.now()}.${this.writeSequence}.${randomSuffix}.tmp`

    try {
      await fs.writeFile(temporaryPath, bytes)
      await fs.rename(temporaryPath, filePath)
    } catch (error) {
      try {
        await fs.unlink(temporaryPath)
      } catch {
        // Ignore cleanup failure for temporary file / Игнорируем ошибку удаления временного файла
      }

      throw error
    }
  }
}
