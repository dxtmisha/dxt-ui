import { CmsDbCodeAbstract } from './CmsDbCodeAbstract'
import { CmsVerification } from '../CmsVerification'
import type {
  CmsCodeTable,
  CmsDbCodeItemData,
  CmsDbUpdateValidator
} from '../../types/cmsDbTypes'

/**
 * Abstract base class extending CmsDbCodeAbstract with `name` and `description` getters and payload validation.
 *
 * Абстрактный базовый класс, расширяющий CmsDbCodeAbstract геттерами `name` и `description` и валидацией этих полей.
 */
export abstract class CmsDbBasicInfoAbstract<
  TTable extends CmsCodeTable = CmsCodeTable,
  TData extends CmsDbCodeItemData = CmsDbCodeItemData,
  TFilled extends object = object
> extends CmsDbCodeAbstract<
    TTable,
    TData,
    {
      getName(): string
      getDescription(): string | null
    } & TFilled
  > {
  /**
   * Returns the display name or translation key of the entity from the local snapshot.
   *
   * Возвращает отображаемое название или ключ перевода записи из локального снимка данных.
   * @returns Entity display name or undefined / Название записи или undefined
   */
  getName(): string | undefined {
    return this.data?.name
  }

  /**
   * Returns the entity description or null from the local snapshot.
   *
   * Возвращает описание записи или null из локального снимка данных.
   * @returns Entity description, null, or undefined / Описание записи, null или undefined
   */
  getDescription(): string | null | undefined {
    return this.data?.description
  }

  /**
   * Returns column validators including `name` and `description` normalization and validation for create and update payloads.
   *
   * Возвращает валидаторы колонок, включая нормализацию и проверку `name` и `description` для данных создания и обновления записи.
   * @returns Column validator map / Карта валидаторов по имени колонки
   */
  protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
    return {
      ...super.getCreateValidators(),
      name: value => CmsVerification.normalizeName(value),
      description: value => CmsVerification.normalizeOptionalText(value)
    }
  }

  /**
   * Returns the list of column names required during record creation, including `name`.
   *
   * Возвращает список имён колонок, обязательных при создании записи, включая `name`.
   * @returns List of required column names / Список обязательных имён колонок
   */
  protected override getRequiredCreateColumns(): readonly string[] {
    return [
      ...super.getRequiredCreateColumns(),
      'name'
    ]
  }
}
