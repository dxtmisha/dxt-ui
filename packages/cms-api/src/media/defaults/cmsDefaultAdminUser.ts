import { CmsUserStatus } from '../../types/cmsUserTypes'
import type { CmsAdminUserSeed } from '../../types/cmsDbTypes'

/**
 * Standard default administrator user seed configuration for CMS /
 * Стандартные данные администратора по умолчанию для инициализации CMS
 */
export const CMS_DEFAULT_ADMIN_USER: CmsAdminUserSeed = {
  email: 'admin@example.com',
  username: 'admin',
  firstName: 'Administrator',
  status: CmsUserStatus.active,
  createdOrigin: 'system',
  roles: ['super_admin']
}
