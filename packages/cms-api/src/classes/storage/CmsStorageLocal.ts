import { isObjectNotArray } from '@dxtmisha/functional-basic'

import { CmsStorageAbstract } from '../abstract/CmsStorageAbstract'
import type { CmsStorageLocalOptions } from '../../types/cmsStorageTypes'

/** Dynamic module namespace for Node.js `node:fs/promises` / Тип динамического модуля Node.js `node:fs/promises` */
type NodeFsPromisesModule = typeof import('node:fs/promises')

/** Dynamic module namespace for Node.js `node:path` / Тип динамического модуля Node.js `node:path` */
type NodePathModule = typeof import('node:path')

/** Combined lazy-loaded Node.js filesystem and path modules / Объединённые лениво загружаемые модули файловой системы и путей Node.js */
interface LocalStorageModules {
  /** Node.js promise-based filesystem module / Модуль файловой системы Node.js на промисах */
  fs: NodeFsPromisesModule
  /** Node.js path manipulation module / Модуль работы с путями Node.js */
  path: NodePathModule
}

/**
 * Local filesystem storage provider adapter for `CmsStorage`.
 * Persists each key-value entry as an atomic UTF-8 JSON file inside nested folders organized by prefix and logical group.
 *
 * Адаптер локального файлового хранилища для `CmsStorage`.
 * Сохраняет каждую запись «ключ-значение» в виде атомарно записываемого UTF-8 JSON-файла внутри вложенных папок по префиксу и логической группе.
 */
export class CmsStorageLocal extends CmsStorageAbstract {
  /** Root directory path where storage folders and JSON files are stored / Корневой путь к директории хранения папок и JSON-файлов */
  protected readonly directory: string

  /** Cached promise resolving Node.js `fs/promises` and `path` modules / Кэшированный промис загрузки модулей Node.js `fs/promises` и `path` */
  protected modulesPromise?: Promise<LocalStorageModules>

  /** Monotonic per-instance counter ensuring unique temporary file names during atomic writes / Монотонный счётчик экземпляра для уникальности временных файлов при атомарной записи */
  protected writeSequence: number = 0

  /**
   * Initializes the local filesystem storage provider.
   *
   * Инициализирует провайдер локального файлового хранилища.
   * @param options Local storage root directory and optional prefix / Корневая директория локального хранилища и необязательный префикс
   */
  constructor(options: CmsStorageLocalOptions) {
    super(options)
    this.directory = this.getRequiredConfigValue(
      options.directory,
      'Local storage directory path is required.'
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
  protected getModules(): Promise<LocalStorageModules> {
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
   * Recursively deletes the folder corresponding to `prefix`, or removes both `g` and `root` storage folders when `prefix` is empty.
   *
   * Рекурсивно удаляет папку, соответствующую `prefix`, либо удаляет папки `g` и `root`, если `prefix` пуст.
   * @param prefix Key prefix to delete / Префикс ключей для удаления
   */
  protected async clearByPrefix(prefix: string): Promise<void> {
    const { fs, path } = await this.getModules()

    if (prefix.length === 0) {
      await Promise.all([
        fs.rm(this.resolveSafePath(path, 'g'), { recursive: true, force: true }),
        fs.rm(this.resolveSafePath(path, 'root'), { recursive: true, force: true })
      ])
      return
    }

    const targetDirectory = this.resolveSafePath(path, prefix)
    await fs.rm(targetDirectory, { recursive: true, force: true })
  }

  /**
   * Atomically claims a storage entry file via POSIX `fs.rename()`, reads its payload, and removes the claimed file.
   * Guarantees that exactly one concurrent caller (within a process or across processes sharing the directory) receives the entry.
   *
   * Атомарно забирает файл записи через POSIX `fs.rename()`, читает его содержимое и удаляет временный `.claim`-файл.
   * Гарантирует, что только один из параллельных вызовов получит запись.
   * @param storageKey Full resolved storage key / Полный сформированный ключ хранилища
   * @returns Raw JSON entry string or `undefined` if missing or already claimed / Сырая JSON-строка или `undefined`
   */
  protected override async consumeRaw(storageKey: string): Promise<string | undefined> {
    const { fs, path } = await this.getModules()
    const filePath = this.resolveSafePath(path, storageKey)
    const claimPath = `${filePath}.${this.createUniqueSuffix()}.claim`

    try {
      await fs.rename(filePath, claimPath)
    } catch (error) {
      if (this.isNotFoundError(error)) {
        return undefined
      }

      throw error
    }

    let payload: string
    try {
      payload = await fs.readFile(claimPath, 'utf8')
    } catch (error) {
      try {
        await fs.unlink(claimPath)
      } catch {
        // Ignore cleanup failure so the original read error propagates / Игнорируем ошибку удаления, чтобы не скрывать исходную ошибку чтения
      }

      throw error
    }

    try {
      await fs.unlink(claimPath)
    } catch (error) {
      if (!this.isNotFoundError(error)) {
        throw error
      }
    }

    return payload
  }

  /**
   * Builds a unique monotonic suffix for temporary and claim filenames.
   *
   * Формирует уникальный монотонный суффикс для имён временных и `.claim`-файлов.
   * @returns Unique filename suffix / Уникальный суффикс имени файла
   */
  protected createUniqueSuffix(): string {
    this.writeSequence += 1
    const randomSuffix = Math.random().toString(36).slice(2, 8)

    return `${Date.now()}.${this.writeSequence}.${randomSuffix}`
  }

  /**
   * Deletes a JSON file by storage key from the local filesystem, ignoring missing file errors.
   *
   * Удаляет JSON-файл по ключу из локальной файловой системы, игнорируя ошибку отсутствия файла.
   * @param storageKey Full resolved storage key / Полный сформированный ключ хранилища
   */
  protected async deleteRaw(storageKey: string): Promise<void> {
    const { fs, path } = await this.getModules()
    const filePath = this.resolveSafePath(path, storageKey)

    try {
      await fs.unlink(filePath)
    } catch (error) {
      if (!this.isNotFoundError(error)) {
        throw error
      }
    }
  }

  /**
   * Reads a raw UTF-8 JSON entry string from disk by storage key, returning `undefined` when missing.
   *
   * Читает сырую UTF-8 JSON-строку записи с диска по ключу хранилища, возвращая `undefined` при отсутствии файла.
   * @param storageKey Full resolved storage key / Полный сформированный ключ хранилища
   * @returns Raw JSON entry string or `undefined` / Сырая JSON-строка записи или `undefined`
   */
  protected async readRaw(storageKey: string): Promise<string | undefined> {
    const { fs, path } = await this.getModules()
    const filePath = this.resolveSafePath(path, storageKey)

    try {
      return await fs.readFile(filePath, 'utf8')
    } catch (error) {
      if (this.isNotFoundError(error)) {
        return undefined
      }

      throw error
    }
  }

  /**
   * Resolves a slash-delimited storage key or prefix into an absolute path strictly contained within `this.directory`.
   *
   * Преобразует ключ или префикс со слэшами в абсолютный путь, строго ограниченный директорией `this.directory`.
   * @param path Node.js `path` module / Модуль `path` Node.js
   * @param relativeKey Slash-delimited relative storage key or prefix / Относительный ключ или префикс хранилища со слэшами
   * @returns Contained absolute filesystem path / Безопасный абсолютный путь в файловой системе
   */
  protected resolveSafePath(
    path: NodePathModule,
    relativeKey: string
  ): string {
    if (relativeKey.includes('\0')) {
      throw new Error('Storage path must not contain NUL bytes.')
    }

    const rootDirectory = path.resolve(this.directory)
    const segments = relativeKey.split('/').filter(Boolean)
    const resolvedPath = path.resolve(rootDirectory, ...segments)
    const relativePath = path.relative(rootDirectory, resolvedPath)

    if (
      relativePath.length === 0
      || relativePath === '..'
      || relativePath.startsWith(`..${path.sep}`)
      || path.isAbsolute(relativePath)
    ) {
      throw new Error('Resolved storage path escapes the configured root directory.')
    }

    return resolvedPath
  }

  /**
   * Atomically writes a serialized UTF-8 JSON entry string to disk, creating parent directories recursively as needed.
   *
   * Атомарно записывает сериализованную UTF-8 JSON-строку на диск, при необходимости рекурсивно создавая родительские папки.
   * @param storageKey Full resolved storage key / Полный сформированный ключ хранилища
   * @param payload Serialized JSON entry string / Сериализованная JSON-строка записи
   */
  protected async writeRaw(
    storageKey: string,
    payload: string
  ): Promise<void> {
    const { fs, path } = await this.getModules()
    const filePath = this.resolveSafePath(path, storageKey)
    const parentDirectory = path.dirname(filePath)

    await fs.mkdir(parentDirectory, { recursive: true })

    const temporaryPath = `${filePath}.${this.createUniqueSuffix()}.tmp`

    try {
      await fs.writeFile(temporaryPath, payload, 'utf8')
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
