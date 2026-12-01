import { CmsDbTimestampAbstract } from './CmsDbTimestampAbstract'
import {
  type CmsDbItemData,
  type CmsDbUpdateValidator,
  type CmsIdTable,
  CmsSystemStatus
} from '../../types/cmsDbTypes'

/** Set of valid CMS system statuses / Набор допустимых системных статусов CMS */
const SYSTEM_STATUS_SET = /* #__PURE__ */ new Set<unknown>(/* #__PURE__ */ Object.values(CmsSystemStatus))

/**
 * Abstract base class extending CmsDbTimestampAbstract with `systemStatus` management, synchronous status setters, and status validation.
 *
 * Абстрактный базовый класс, расширяющий CmsDbTimestampAbstract управлением системным статусом `systemStatus`, синхронными методами смены статуса и валидацией статуса.
 */
export abstract class CmsDbSystemStatusAbstract<
  TTable extends CmsIdTable = CmsIdTable,
  TData extends CmsDbItemData = CmsDbItemData,
  TFilled extends object = object
> extends CmsDbTimestampAbstract<
    TTable,
    TData,
    {
      getSystemStatus(): CmsSystemStatus
    } & TFilled
  > {
  /**
   * Returns the system status of the entity record from the local snapshot.
   *
   * Возвращает системный статус записи сущности из локального снимка данных.
   * @returns System status or undefined / Системный статус или undefined
   */
  getSystemStatus(): CmsSystemStatus | undefined {
    return this.data?.systemStatus
  }

  /**
   * Marks this entity as active (`systemStatus = CmsSystemStatus.active`) in the local snapshot.
   * Call `save()`, `update()`, or `create()` to persist the change to the database.
   *
   * Устанавливает активный системный статус (`systemStatus = CmsSystemStatus.active`) в локальном снимке.
   * Вызовите `save()`, `update()` или `create()` для сохранения изменения в базе данных.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  activate(): this {
    return this.setSystemStatus(CmsSystemStatus.active)
  }

  /**
   * Marks this entity as blocked (`systemStatus = CmsSystemStatus.blocked`) in the local snapshot.
   * Call `save()`, `update()`, or `create()` to persist the change to the database.
   *
   * Устанавливает заблокированный системный статус (`systemStatus = CmsSystemStatus.blocked`) в локальном снимке.
   * Вызовите `save()`, `update()` или `create()` для сохранения изменения в базе данных.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  block(): this {
    return this.setSystemStatus(CmsSystemStatus.blocked)
  }

  /**
   * Marks this entity as soft-deleted (`systemStatus = CmsSystemStatus.deleted`) in the local snapshot.
   * Call `save()`, `update()`, or `create()` to persist the change to the database.
   *
   * Помечает запись как мягко удалённую (`systemStatus = CmsSystemStatus.deleted`) в локальном снимке.
   * Вызовите `save()`, `update()` или `create()` для сохранения изменения в базе данных.
   * @returns Current item instance / Текущий экземпляр сущности
   */
  softDelete(): this {
    return this.setSystemStatus(CmsSystemStatus.deleted)
  }

  /**
   * Checks whether a value is a valid CMS system status (`'active'`, `'blocked'`, or `'deleted'`).
   *
   * Проверяет, является ли значение допустимым системным статусом CMS (`'active'`, `'blocked'` или `'deleted'`).
   * @param value Value to validate / Проверяемое значение
   * @returns True if the value is a valid system status / True, если значение является допустимым системным статусом
   */
  protected isSystemStatus(value: unknown): value is CmsSystemStatus {
    return SYSTEM_STATUS_SET.has(value)
  }

  /**
   * Returns column validators including `systemStatus` validation for create payloads, falling back to `CmsSystemStatus.active` on invalid values.
   *
   * Возвращает валидаторы колонок для создания записи, подставляя `CmsSystemStatus.active` при недопустимом значении `systemStatus`.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getCreateValidators(),
      systemStatus: value => (this.isSystemStatus(value) ? value : CmsSystemStatus.active)
    }
  }

  /**
   * Returns column validators including `systemStatus` validation for update payloads, omitting invalid values.
   *
   * Возвращает валидаторы колонок для обновления записи, исключая недопустимые значения `systemStatus`.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getUpdateValidators(),
      systemStatus: value => (this.isSystemStatus(value) ? value : undefined)
    }
  }

  /**
   * Updates `systemStatus` in the local snapshot and tracks it as an unsaved change via `setData()`.
   *
   * Обновляет `systemStatus` в локальном снимке и фиксирует его как несохранённое изменение через `setData()`.
   * @param systemStatus Target system status / Целевой системный статус
   * @returns Current item instance / Текущий экземпляр сущности
   */
  private setSystemStatus(
    systemStatus: CmsSystemStatus
  ): this {
    return this.setData({ systemStatus } as Partial<TData>)
  }
}
