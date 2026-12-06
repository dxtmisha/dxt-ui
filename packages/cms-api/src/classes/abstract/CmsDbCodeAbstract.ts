import {
  eq,
  type SQL
} from 'drizzle-orm'

import { CmsDbCreatedOriginAbstract } from './CmsDbCreatedOriginAbstract'
import { CmsDbQuery } from '../CmsDbQuery'
import { CmsVerification } from '../CmsVerification'
import type {
  CmsDbCodeData,
  CmsDbCodeTable,
  CmsDbUpdateValidator
} from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbCreatedOriginAbstract with unique `code` reading, loading by code, and code validation.
 *
 * Абстрактный базовый класс, расширяющий CmsDbCreatedOriginAbstract чтением уникального кода `code`, загрузкой записи по коду и валидацией кода.
 */
export abstract class CmsDbCodeAbstract<
  TTable extends CmsDbCodeTable = CmsDbCodeTable,
  TData extends CmsDbCodeData = CmsDbCodeData,
  TFilled extends object = object
> extends CmsDbCreatedOriginAbstract<
    TTable,
    TData,
    {
      getCode(): string
    } & TFilled
  > {
  /**
   * Returns the unique entity code from the local snapshot.
   *
   * Возвращает уникальный код записи из локального снимка данных.
   * @returns Entity code or undefined / Код записи или undefined
   */
  getCode(): string | undefined {
    return this.data?.code
  }

  /**
   * Loads an entity record by unique code from the database into the local snapshot.
   *
   * Загружает запись сущности по уникальному коду из базы данных в локальный снимок.
   * @param code Unique entity code / Уникальный код записи
   * @param isError Whether to throw an error when `code` is invalid / Нужно ли выбрасывать ошибку при некорректном `code`
   * @returns Current item instance / Текущий экземпляр сущности
   */
  async loadByCode(
    code: string,
    isError: boolean = false
  ): Promise<this> {
    const normalizedCode = CmsVerification.normalizeCode(code, isError)
    if (normalizedCode.length === 0) {
      return this.reset()
    }

    this.data = await CmsDbQuery.findOne<TData>(
      this.databaseInstance.get(),
      this.getBaseTable(),
      this.getWhereCode(normalizedCode),
      undefined,
      this.errorGroup
    )
    this.changedData = undefined
    this.relation?.reset()

    return this
  }

  /**
   * Returns column validators including `code` normalization and validation for create and update payloads.
   *
   * Возвращает валидаторы колонок, включая нормализацию и проверку `code` для данных создания и обновления записи.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getCreateValidators(),
      code: value => CmsVerification.normalizeCode(value)
    }
  }

  /**
   * Returns the list of column names required during record creation, including `code`.
   *
   * Возвращает список имён колонок, обязательных при создании записи, включая `code`.
   * @returns List of required column names / Список обязательных имён колонок
   */
  protected override getRequiredCreateColumns(): readonly string[] {
    return [
      ...super.getRequiredCreateColumns(),
      'code'
    ]
  }

  /**
   * Builds a Drizzle equality predicate matching the specified or current entity code on the bound table.
   *
   * Формирует SQL-условие равенства по указанному или текущему коду элемента в привязанной таблице.
   * @param code Unique entity code; defaults to the current item code / Уникальный код записи; по умолчанию текущий код элемента
   * @returns SQL equality predicate / SQL-условие равенства по коду
   */
  protected getWhereCode(code: string = this.getCode() ?? ''): SQL {
    const normalizedCode = CmsVerification.normalizeCode(code)

    return eq(this.getBaseTable().code, normalizedCode)
  }
}
