import { getObjectNull } from '../functions/getObjectNull'

import { Global } from './Global'

/**
 * Static utility class for storing and retrieving process-wide global data shared across all SSR requests.
 * Unlike `Global`, it uses a single shared storage for the entire runtime process rather than per-request `ServerStorage` isolation.
 *
 * Статический служебный класс для хранения и получения глобальных данных уровня процесса, общих для всех SSR-запросов.
 * В отличие от `Global`, использует единое общее хранилище на весь процесс вместо изоляции по запросам через `ServerStorage`.
 */
export class GlobalServer extends Global {
  /** Shared process-wide global data storage / Общее хранилище глобальных данных на уровень процесса */
  static #item?: Record<string, unknown>

  /**
   * Returns the shared process-wide global data storage.
   *
   * Возвращает общее хранилище глобальных данных уровня процесса.
   * @returns global data storage / хранилище глобальных данных
   */
  protected static override getItem(): Record<string, unknown> {
    if (!GlobalServer.#item) {
      GlobalServer.#item = getObjectNull()
    }

    return GlobalServer.#item
  }
}
