import { CmsCodeItemAbstract } from './CmsCodeItemAbstract'
import type { CmsPermission } from '../types/user/cmsPermissionTypes'

/**
 * Frontend item wrapper for working with a single CMS permission (`permissionsData`) record.
 *
 * Клиентский класс-обёртка для работы с одной записью права доступа CMS (`permissionsData`).
 */
export class CmsPermissionItem extends CmsCodeItemAbstract<CmsPermission> {
  /**
   * Checks whether the permission was created by the built-in system origin.
   *
   * Проверяет, создано ли право доступа системным источником.
   * @returns True if `createdOrigin === 'system'` / True, если `createdOrigin === 'system'`
   */
  override isSystem(): boolean {
    return this.data?.createdOrigin === 'system'
  }

  /**
   * Returns the created origin code.
   *
   * Возвращает код источника создания.
   * @returns Created origin code, null, or undefined / Код источника создания, null или undefined
   */
  getCreatedOrigin(): string | null | undefined {
    return this.data?.createdOrigin
  }
}
