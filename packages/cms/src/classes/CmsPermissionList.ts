import { CmsCodeListAbstract } from './CmsCodeListAbstract'
import { CmsPermissionItem } from './CmsPermissionItem'
import type { CmsPermission } from '../types/user/cmsPermissionTypes'

/**
 * Frontend list wrapper for working with a collection of CMS permission (`permissionsData`) records.
 *
 * Клиентский класс-обёртка для работы со списком прав доступа CMS (`permissionsData`).
 */
export class CmsPermissionList extends CmsCodeListAbstract<CmsPermission, CmsPermissionItem> {
  /**
   * Initializes a permission list wrapper with optional permission records.
   *
   * Инициализирует обёртку списка прав доступа с необязательным массивом записей.
   * @param list Optional array of permission records / Необязательный массив записей прав доступа
   */
  constructor(list?: readonly CmsPermission[] | null) {
    super(data => new CmsPermissionItem(data), list)
  }
}
