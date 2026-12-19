import { Translate } from '@dxtmisha/functional'

import type { CmsCodeItemBase } from '../types/cmsCodeItemTypes'

/**
 * Immutable abstract frontend item wrapper for CMS records with a unique `code`,
 * providing common getters, status/code checks, and translation helpers.
 *
 * Неизменяемый абстрактный клиентский класс-обёртка для записей CMS с уникальным `code`,
 * предоставляющий общие геттеры, проверки статуса и кода и методы перевода.
 */
export abstract class CmsCodeItemAbstract<TData extends CmsCodeItemBase> {
  /** Immutable item data / Неизменяемые данные записи */
  protected readonly data?: Readonly<TData>

  /**
   * Initializes an immutable code item wrapper with optional record data.
   *
   * Инициализирует неизменяемую обёртку элемента с кодом с необязательными данными записи.
   * @param data Optional item record data / Необязательные данные записи
   */
  constructor(data?: Readonly<TData> | null) {
    this.data = data ?? undefined
  }

  /**
   * Checks whether the item record has an active system status.
   *
   * Проверяет, имеет ли запись активный системный статус.
   * @returns True if `systemStatus === 'active'` / True, если `systemStatus === 'active'`
   */
  isActive(): boolean {
    return this.data?.systemStatus === 'active'
  }

  /**
   * Checks whether the item matches the specified code.
   *
   * Проверяет, соответствует ли запись указанному коду.
   * @param code Item code to compare / Код записи для сравнения
   * @returns True if the item code matches / True, если код записи совпадает
   */
  isCode(code: string): boolean {
    return this.data?.code === code
  }

  /**
   * Checks whether the item represents a built-in system record.
   *
   * Проверяет, является ли запись системной.
   * @returns True if the item is a system record / True, если запись является системной
   */
  abstract isSystem(): boolean

  /**
   * Checks whether the item data is present.
   *
   * Проверяет, заданы ли данные записи.
   * @returns True if record data is present / True, если данные записи присутствуют
   */
  hasData(): boolean {
    return this.data !== undefined
  }

  /**
   * Returns the unique item code.
   *
   * Возвращает уникальный код записи.
   * @returns Item code or undefined / Код записи или undefined
   */
  getCode(): string | undefined {
    return this.data?.code
  }

  /**
   * Returns the creation timestamp.
   *
   * Возвращает дату создания.
   * @returns Creation timestamp or undefined / Дата создания или undefined
   */
  getCreatedAt(): string | undefined {
    return this.data?.createdAt
  }

  /**
   * Returns the readonly item data.
   *
   * Возвращает неизменяемые данные записи.
   * @returns Readonly item data or undefined / Неизменяемые данные записи или undefined
   */
  getData(): Readonly<TData> | undefined {
    return this.data
  }

  /**
   * Returns the item description or translation key.
   *
   * Возвращает описание или ключ перевода записи.
   * @returns Description string, null, or undefined / Описание, null или undefined
   */
  getDescription(): string | null | undefined {
    return this.data?.description
  }

  /**
   * Returns the translated item description via `Translate.getSync()`.
   *
   * Возвращает переведённое описание записи через `Translate.getSync()`.
   * @returns Translated description or undefined / Переведённое описание или undefined
   */
  getDescriptionTranslate(): string | undefined {
    const description = this.data?.description

    return description ? Translate.getSync(description) : undefined
  }

  /**
   * Returns the unique identifier of the item.
   *
   * Возвращает уникальный идентификатор записи.
   * @returns Identifier or undefined / Идентификатор или undefined
   */
  getId(): number | undefined {
    return this.data?.id
  }

  /**
   * Returns the display name or translation key of the item.
   *
   * Возвращает отображаемое название или ключ перевода записи.
   * @returns Name string or undefined / Название или undefined
   */
  getName(): string | undefined {
    return this.data?.name
  }

  /**
   * Returns the translated item name via `Translate.getSync()`.
   *
   * Возвращает переведённое название записи через `Translate.getSync()`.
   * @returns Translated name or undefined / Переведённое название или undefined
   */
  getNameTranslate(): string | undefined {
    const name = this.data?.name

    return name ? Translate.getSync(name) : undefined
  }

  /**
   * Returns the system status string of the item.
   *
   * Возвращает системный статус записи.
   * @returns System status or undefined / Системный статус или undefined
   */
  getSystemStatus(): string | undefined {
    return this.data?.systemStatus
  }

  /**
   * Returns the last update timestamp.
   *
   * Возвращает дату последнего обновления.
   * @returns Last update timestamp or undefined / Дата последнего обновления или undefined
   */
  getUpdatedAt(): string | undefined {
    return this.data?.updatedAt
  }
}
