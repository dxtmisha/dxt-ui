import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

import { CmsDbSystemStatusAbstract } from './CmsDbSystemStatusAbstract'
import { CmsVerification } from '../CmsVerification'
import type { CmsCreatedOriginItem } from '../tables/CmsCreatedOriginItem'
import {
  type CmsCreatedOrigin,
  type CmsDbCreatedOriginData,
  type CmsDbCreatedOriginJson,
  type CmsDbUpdateValidator,
  type CmsIdTable,
  CmsSystemStatus
} from '../../types/cmsDbTypes'

/** System created origin code / Код системного источника создания записей */
const SYSTEM_CREATED_ORIGIN_CODE = 'system'

/**
 * Abstract base class extending CmsDbSystemStatusAbstract with `createdOrigin` reading, system origin check (`isSystem`), cached CmsCreatedOriginItem/record resolution, and payload normalization.
 *
 * Абстрактный базовый класс, расширяющий CmsDbSystemStatusAbstract чтением поля `createdOrigin`, проверкой системного источника (`isSystem`), кэшируемой загрузкой связанного CmsCreatedOriginItem/записи и нормализацией этого поля.
 */
export abstract class CmsDbCreatedOriginAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbCreatedOriginData = CmsDbCreatedOriginData,
  TFilled extends object = object
> extends CmsDbSystemStatusAbstract<
    TTable,
    TData,
    {
      getCreatedOrigin(): TData extends { createdOrigin: infer TOrigin } ? TOrigin : undefined
    } & TFilled
  > {
  /** Cached CmsCreatedOriginItem instance for the current `createdOrigin` code / Кэшированный экземпляр CmsCreatedOriginItem для текущего кода `createdOrigin` */
  protected createdOriginItem?: CmsCreatedOriginItem

  /**
   * Checks whether the persisted entity was created by the system origin (`hasId() && createdOrigin === 'system'`).
   *
   * Проверяет, была ли сохранённая запись создана системным источником (`hasId() && createdOrigin === 'system'`).
   * @returns True if the entity has a valid ID and normalized creation origin code `'system'` / True, если у записи есть валидный ID и нормализованный код источника создания `'system'`
   */
  isSystem(): boolean {
    return this.hasId() && this.getCreatedOriginCode() === SYSTEM_CREATED_ORIGIN_CODE
  }

  /**
   * Returns the creation origin code or null from the local snapshot.
   *
   * Возвращает код источника создания записи или null из локального снимка данных.
   * @returns Creation origin code, null, or undefined / Код источника создания, null или undefined
   */
  getCreatedOrigin(): string | null | undefined {
    return this.data?.createdOrigin
  }

  /**
   * Loads (or reads from cache) and returns a cloned data snapshot of the related created origin record, or undefined when unset or not found.
   *
   * Загружает (или берёт из кэша) и возвращает копию записи связанного источника создания или undefined, если код не задан или запись не найдена.
   * @returns Created origin record snapshot or undefined / Копия записи источника создания или undefined
   */
  async getCreatedOriginData(): Promise<CmsCreatedOrigin | undefined> {
    return (await this.getCreatedOriginItem())?.getData()
  }

  /**
   * Loads (or returns from cache) the related CmsCreatedOriginItem matching this entity's `createdOrigin` code, or undefined when unset or not found.
   *
   * Загружает (или возвращает из кэша) связанный экземпляр CmsCreatedOriginItem по коду `createdOrigin` текущей записи или undefined, если код не задан или запись не найдена.
   * @returns Cached or newly loaded CmsCreatedOriginItem instance or undefined / Кэшированный или загруженный экземпляр CmsCreatedOriginItem или undefined
   */
  async getCreatedOriginItem(): Promise<CmsCreatedOriginItem | undefined> {
    const code = this.getCreatedOriginCode()
    if (!code) {
      this.createdOriginItem = undefined
    } else if (this.createdOriginItem?.getCode() !== code) {
      const { CmsCreatedOriginItem } = await import('../tables/CmsCreatedOriginItem')
      const originItem = new CmsCreatedOriginItem(undefined, this.databaseInstance)
      await originItem.loadByCode(code)

      if (this.getCreatedOriginCode() !== code) {
        return originItem.hasId() ? originItem : undefined
      }

      if (originItem.hasId()) {
        this.createdOriginItem = originItem
      } else {
        this.createdOriginItem = undefined
      }
    }

    return this.createdOriginItem
  }

  /**
   * Persists unsaved changes via `super.update()`. Persisted system records (`isSystem()`) can be edited, but moving them to `systemStatus: 'deleted'` throws `errorGroup:delete`.
   *
   * Сохраняет несохранённые изменения через `super.update()`. Сохранённые системные записи (`isSystem()`) можно изменять, но перевод в `systemStatus: 'deleted'` выбрасывает ошибку `errorGroup:delete`.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  override async update(): Promise<this> {
    if (
      this.isSystem()
      && this.getChangedData()?.systemStatus === CmsSystemStatus.deleted
    ) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'delete',
        details: { id: this.getId() }
      })
    }

    return super.update()
  }

  /**
   * Resets the local record snapshot, unsaved changes, and cached created origin item.
   *
   * Сбрасывает локальный снимок записи, несохранённые изменения и кэшированный экземпляр источника создания.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  override reset(): this {
    this.createdOriginItem = undefined

    return super.reset()
  }

  /**
   * Permanently deletes the entity record via `super.delete()`, throwing `errorGroup:delete` when attempting to delete a persisted system record (`isSystem()`).
   *
   * Безвозвратно удаляет запись через `super.delete()`, выбрасывая ошибку `errorGroup:delete` при попытке удалить сохранённую системную запись (`isSystem()`).
   * @returns Current item instance / Текущий экземпляр сущности
   */
  override async delete(): Promise<this> {
    if (this.isSystem()) {
      ErrorCenterThrow.on({
        group: this.errorGroup,
        code: 'delete',
        details: { id: this.getId() }
      })
    }

    return super.delete()
  }

  /**
   * Returns a plain object representation of the entity record including the resolved `createdOriginData` snapshot when available.
   *
   * Возвращает объект с данными записи сущности, включая загруженный снимок `createdOriginData` при его наличии.
   * @returns Entity record snapshot with optional `createdOriginData` or undefined / Копия записи сущности с необязательным `createdOriginData` или undefined
   */
  override async toJSON(): Promise<CmsDbCreatedOriginJson<TData> | undefined> {
    const data = await super.toJSON()

    if (!data) {
      return undefined
    }

    const createdOriginData = await this.getCreatedOriginData()

    if (createdOriginData !== undefined) {
      return {
        ...data,
        createdOriginData
      }
    }

    return data
  }

  /**
   * Returns the normalized `createdOrigin` code from the local snapshot, or undefined when empty or invalid.
   *
   * Возвращает нормализованный код `createdOrigin` из локального снимка или undefined, если он пуст или некорректен.
   * @returns Normalized creation origin code or undefined / Нормализованный код источника создания или undefined
   */
  protected getCreatedOriginCode(): string | undefined {
    const code = CmsVerification.normalizeCode(this.getCreatedOrigin(), false)
    if (code.length === 0) {
      return undefined
    }

    return code
  }

  /**
   * Returns columns forbidden for updates, locking `createdOrigin` on persisted system records so they cannot lose their delete protection.
   *
   * Возвращает колонки, запрещённые к обновлению, блокируя `createdOrigin` у сохранённых системных записей, чтобы они не лишились защиты от удаления.
   * @returns List of forbidden column names / Список запрещённых имён колонок
   */
  protected override getForbiddenUpdateColumns(): readonly string[] {
    const columns = super.getForbiddenUpdateColumns()

    return this.isSystem() ? [...columns, 'createdOrigin'] : columns
  }

  /**
   * Returns column validators including `createdOrigin` normalization for create and update payloads.
   *
   * Возвращает валидаторы колонок, включая нормализацию `createdOrigin` для данных создания и обновления записи.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getCreateValidators(),
      createdOrigin: value => CmsVerification.normalizeOptionalText(value)
    }
  }
}
