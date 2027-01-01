import type { InferInsertModel } from 'drizzle-orm'
import {
  ErrorCenterThrow,
  hasKey,
  isFunction,
  isObjectNotArray,
  isPrototypeKey
} from '@dxtmisha/functional-basic'

import { CMS_VERIFICATION_ERROR_GROUP } from '../../media/errors/cmsVerificationErrorCauseList'
import { CmsDbAbstract } from './CmsDbAbstract'
import type {
  CmsDbUpdateValidator,
  CmsIdTable
} from '../../types/cmsDbTypes'

/**
 * Abstract base class providing table binding and validated create/update payload builders.
 *
 * Абстрактный базовый класс с привязкой таблицы и методами формирования и валидации данных для создания и обновления записей.
 */
export abstract class CmsDbValuesAbstract<
  TTable extends CmsIdTable = CmsIdTable
> extends CmsDbAbstract<TTable> {
  /**
   * Builds, validates, and post-processes database insert payload from create input by checking table columns, skipping forbidden columns, applying registered validators, and enforcing required create columns.
   *
   * Формирует, валидирует и выполняет постобработку объекта создания записи в базе данных, проверяя колонки таблицы, исключая запрещённые поля, применяя валидаторы и проверяя обязательные колонки создания.
   * @param input Optional entity creation payload / Необязательные данные для создания записи
   * @returns Validated Drizzle insert payload / Валидированные поля для вставки
   */
  buildCreateValues<TInput extends object = Partial<InferInsertModel<TTable>>>(
    input?: TInput
  ): Partial<InferInsertModel<TTable>> {
    const validators = this.getCreateValidators()
    const values = this.resolveValues(
      input,
      this.getTableColumns(),
      this.getForbiddenCreateColumns(),
      validators
    ) as Partial<InferInsertModel<TTable>>

    this.validateRequiredValues(
      values,
      this.getRequiredCreateColumns(),
      validators
    )

    return this.processCreateValues(values)
  }

  /**
   * Builds, validates, and post-processes database update payload from partial update input by checking table columns, skipping forbidden columns, and applying registered validators.
   *
   * Формирует, валидирует и выполняет постобработку объекта обновления в базе данных из входных данных, проверяя колонки таблицы, исключая запрещённые поля и применяя валидаторы.
   * @param input Optional partial entity update payload / Необязательные частичные данные для обновления записи
   * @returns Validated partial Drizzle update payload / Валидированные поля для обновления
   */
  buildUpdateValues<TInput extends object = Partial<InferInsertModel<TTable>>>(
    input?: TInput
  ): Partial<InferInsertModel<TTable>> {
    return this.processUpdateValues(
      this.resolveValues(
        input,
        this.getTableColumns(),
        this.getForbiddenUpdateColumns(),
        this.getUpdateValidators()
      ) as Partial<InferInsertModel<TTable>>
    )
  }

  /**
   * Returns a map of column value validators and normalizers used during record creation.
   *
   * Возвращает карту валидаторов и нормализаторов значений по имени колонки для создания записи.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {}
  }

  /**
   * Returns a map of column value validators and normalizers used during record update.
   *
   * Возвращает карту валидаторов и нормализаторов значений по имени колонки для обновления записи.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
    return this.getCreateValidators()
  }

  /**
   * Returns the list of column names forbidden during record creation.
   *
   * Возвращает список имён колонок, запрещённых к ручной передаче при создании записи.
   * @returns List of forbidden column names / Список запрещённых имён колонок
   */
  protected getForbiddenCreateColumns(): readonly string[] {
    return [
      'id'
    ]
  }

  /**
   * Returns the list of column names forbidden from modification during update.
   *
   * Возвращает список имён колонок, запрещённых к изменению при обновлении.
   * @returns List of forbidden column names / Список запрещённых имён колонок
   */
  protected getForbiddenUpdateColumns(): readonly string[] {
    return this.getForbiddenCreateColumns()
  }

  /**
   * Returns the list of column names required during record creation.
   *
   * Возвращает список имён колонок, обязательных при создании записи.
   * @returns List of required column names / Список обязательных имён колонок
   */
  protected getRequiredCreateColumns(): readonly string[] {
    return []
  }

  /**
   * Post-processes validated insert values before returning the final create payload.
   *
   * Выполняет постобработку провалидированных значений перед возвратом итоговых данных для создания записи.
   * @param values Validated Drizzle insert payload / Провалидированные поля для вставки
   * @returns Final Drizzle insert payload / Итоговые поля для вставки
   */
  protected processCreateValues(
    values: Partial<InferInsertModel<TTable>>
  ): Partial<InferInsertModel<TTable>> {
    return values
  }

  /**
   * Post-processes validated update values before returning the final update payload.
   *
   * Выполняет постобработку провалидированных значений перед возвратом итоговых данных для обновления записи.
   * @param values Validated Drizzle update payload / Провалидированные поля для обновления
   * @returns Final Drizzle update payload / Итоговые поля для обновления
   */
  protected processUpdateValues(
    values: Partial<InferInsertModel<TTable>>
  ): Partial<InferInsertModel<TTable>> {
    return values
  }

  /**
   * Filters input entries against table columns and forbidden columns, applying registered validators.
   *
   * Фильтрует поля входного объекта по колонкам таблицы и запрещённым полям, применяя зарегистрированные валидаторы.
   * @param input Optional entity payload / Необязательные входные данные записи
   * @param tableColumns Table column definitions / Определения колонок таблицы
   * @param forbiddenColumns List of forbidden column names / Список запрещённых имён колонок
   * @param validators Column validator map / Карта валидаторов по имени колонки
   * @returns Filtered and validated column values / Отфильтрованные и провалидированные значения колонок
   */
  protected resolveValues<TInput extends object>(
    input: TInput | undefined,
    tableColumns: Record<string, unknown>,
    forbiddenColumns: readonly string[],
    validators: Record<string, CmsDbUpdateValidator>
  ): Record<string, unknown> {
    const values: Record<string, unknown> = {}

    if (!isObjectNotArray(input)) {
      return values
    }

    const entries = Object.entries(input)
    if (entries.length === 0) {
      return values
    }

    const forbiddenColumnSet = new Set(forbiddenColumns)

    for (const [key, value] of entries) {
      if (
        value === undefined
        || isPrototypeKey(key)
        || forbiddenColumnSet.has(key)
        || !hasKey(tableColumns, key)
      ) {
        continue
      }

      const validator = hasKey(validators, key)
        ? validators[key]
        : undefined
      const resolvedValue = isFunction(validator)
        ? validator(value)
        : value

      if (resolvedValue !== undefined) {
        values[key] = resolvedValue
      }
    }

    return values
  }

  /**
   * Validates that all non-forbidden required columns exist in the resolved create payload, running registered validators on missing columns or throwing a verification error.
   *
   * Проверяет наличие всех обязательных разрешённых колонок в подготовленных данных создания, вызывая зарегистрированные валидаторы для отсутствующих колонок или выбрасывая ошибку валидации.
   * @param values Resolved create column values / Подготовленные значения колонок для создания записи
   * @param requiredColumns List of required column names / Список обязательных имён колонок
   * @param validators Column validator map / Карта валидаторов по имени колонки
   */
  protected validateRequiredValues(
    values: Record<string, unknown>,
    requiredColumns: readonly string[],
    validators: Record<string, CmsDbUpdateValidator>
  ): void {
    if (requiredColumns.length === 0) {
      return
    }

    const tableColumns = this.getTableColumns()
    const forbiddenColumnSet = new Set(this.getForbiddenCreateColumns())

    for (const column of requiredColumns) {
      if (
        isPrototypeKey(column)
        || forbiddenColumnSet.has(column)
        || !hasKey(tableColumns, column)
      ) {
        continue
      }

      if (
        hasKey(values, column)
        && values[column] !== undefined
      ) {
        continue
      }

      const validator = hasKey(validators, column)
        ? validators[column]
        : undefined

      if (isFunction(validator)) {
        const resolvedValue = validator(undefined)

        if (resolvedValue !== undefined) {
          values[column] = resolvedValue
          continue
        }
      }

      ErrorCenterThrow.on({
        group: CMS_VERIFICATION_ERROR_GROUP,
        code: 'invalid',
        details: { column }
      })
    }
  }
}
