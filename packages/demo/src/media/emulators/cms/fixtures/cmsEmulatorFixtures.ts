import type { CmsCreatedOrigin } from '../../../../../../cms/src/types/cmsCreatedOriginTypes'
import type { CmsPermission } from '../../../../../../cms/src/types/user/cmsPermissionTypes'
import type { CmsRole } from '../../../../../../cms/src/types/user/cmsRoleTypes'
import type { CmsSession, CmsSessionCurrent } from '../../../../../../cms/src/types/user/cmsSessionTypes'
import {
  CmsUserStatus,
  type CmsUser,
  type CmsUserSession
} from '../../../../../../cms/src/types/user/cmsUserTypes'

/** Standard CMS API pagination metadata / Стандартные метаданные пагинации CMS API */
export interface EmulatedCmsPaginationMeta {
  total: number
  page: number
  limit: number
  offset: number
  totalPages: number
  hasMore: boolean
}

/** Standard CMS API paginated list payload / Стандартный формат постраничного списка CMS API */
export interface EmulatedCmsListResponse<TItem> {
  items: TItem[]
  meta: EmulatedCmsPaginationMeta
}

/** Standard emulated success wrapper matching `CmsApiSuccessResponse` and `isApiSuccess()` / Стандартная обёртка успешного ответа */
export interface EmulatedCmsSuccessResponse<TData> {
  success: true
  status: 'success'
  data: TData
}

/** Standard unwrapped emulated success payload matching `ApiDataReturn` (`toData: true`) / Развёрнутый успешный ответ эмулятора, соответствующий `ApiDataReturn` (`toData: true`) */
export type EmulatedCmsUnwrappedSuccessResponse<TData extends object> = TData & {
  success: true
  status: 'success'
}

/** Standard emulated error/warning wrapper matching `CmsApiErrorResponse` and `isApiSuccess()` / Стандартная обёртка ошибки или предупреждения */
export interface EmulatedCmsErrorResponse {
  success: false
  status: 'error' | 'warning'
  code: string
  message: string
  error: {
    code: string
    message: string
  }
  errors?: Record<string, string[]>
}

/** Query parameters accepted by CMS list endpoints / Параметры запроса списков сущностей CMS */
export interface EmulatedCmsListQuery {
  search?: string
  systemStatus?: string
  createdOrigin?: string
  page?: number
  limit?: number
  offset?: number
}

/** Query parameters accepted by CMS get-by-id-or-code endpoints / Параметры запроса получения записи по `id` или `code` */
export interface EmulatedCmsGetByCodeQuery {
  id?: number | string
  code?: string
}

/** Base ISO timestamps shared across deterministic fixtures / Базовые фиксированные ISO-метки времени для детерминированных фикстур */
export const CMS_EMULATOR_CREATED_AT = '2026-01-15T08:00:00.000Z'
export const CMS_EMULATOR_UPDATED_AT = '2026-12-01T09:00:00.000Z'
export const CMS_EMULATOR_EXPIRES_AT = '2027-01-01T09:00:00.000Z'

/** Creates a standard success response envelope / Создаёт стандартную обёртку успешного ответа */
export function createCmsSuccess<TData>(data: TData): EmulatedCmsSuccessResponse<TData> {
  return {
    success: true,
    status: 'success',
    data
  }
}

/** Creates an unwrapped success response matching `ApiDataReturn` (`toData: true`) / Создаёт развёрнутый успешный ответ, соответствующий `ApiDataReturn` (`toData: true`) */
export function createCmsSuccessData<TData extends object>(
  data: TData
): EmulatedCmsUnwrappedSuccessResponse<TData> {
  return {
    ...data,
    success: true,
    status: 'success'
  }
}

/** Creates a standard error or warning response envelope / Создаёт стандартную обёртку ответа с ошибкой или предупреждением */
export function createCmsError(
  code: string,
  message: string,
  options?: {
    status?: 'error' | 'warning'
    errors?: Record<string, string[]>
  }
): EmulatedCmsErrorResponse {
  return {
    success: false,
    status: options?.status ?? 'error',
    code,
    message,
    error: {
      code,
      message
    },
    ...(options?.errors ? { errors: options.errors } : {})
  }
}

/** Filters and paginates a list deterministically using standard CMS query params / Детерминированно фильтрует и разбивает список на страницы */
export function paginateCmsList<TItem extends {
  systemStatus: string
  createdOrigin?: string | null
}>(
  dataset: readonly TItem[],
  request: unknown,
  getSearchFields: (item: TItem) => ReadonlyArray<string | null | undefined>
): EmulatedCmsSuccessResponse<EmulatedCmsListResponse<TItem>> {
  const query = (request ?? {}) as EmulatedCmsListQuery
  const search = String(query.search ?? '').trim().toLowerCase()
  const systemStatus = query.systemStatus ? String(query.systemStatus).trim() : ''
  const createdOrigin = query.createdOrigin ? String(query.createdOrigin).trim() : ''

  const filtered = dataset.filter((item) => {
    if (systemStatus && item.systemStatus !== systemStatus) {
      return false
    }

    if (createdOrigin && item.createdOrigin !== createdOrigin) {
      return false
    }

    if (search) {
      return getSearchFields(item).some(field =>
        String(field ?? '').toLowerCase().includes(search))
    }

    return true
  })

  const limit = Math.max(1, Number(query.limit ?? 20))
  const hasExplicitOffset = query.offset !== undefined && query.offset !== null
  const page = hasExplicitOffset
    ? Math.floor(Math.max(0, Number(query.offset)) / limit) + 1
    : Math.max(1, Number(query.page ?? 1))
  const offset = hasExplicitOffset
    ? Math.max(0, Number(query.offset))
    : (page - 1) * limit
  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const items = filtered.slice(offset, offset + limit)

  return createCmsSuccess<EmulatedCmsListResponse<TItem>>({
    items,
    meta: {
      total,
      page,
      limit,
      offset,
      totalPages,
      hasMore: offset + items.length < total
    }
  })
}

/** Resolves a record from a dataset by `id` or `code` / Находит запись в наборе по `id` или `code` */
export function findCmsItemByIdOrCode<TItem extends { id: number, code: string }>(
  dataset: readonly TItem[],
  request: unknown
): TItem | undefined {
  const query = (request ?? {}) as EmulatedCmsGetByCodeQuery

  if (query.id !== undefined && query.id !== '') {
    const numericId = Number(query.id)
    if (Number.isInteger(numericId) && numericId > 0) {
      return dataset.find(item => item.id === numericId)
    }

    return undefined
  }

  if (query.code) {
    const code = String(query.code).trim()
    return dataset.find(item => item.code === code)
  }

  return dataset[0]
}

/** Default CMS created origin fixtures / Базовые фикстуры источников создания CMS */
export const CMS_CREATED_ORIGINS: CmsCreatedOrigin[] = [
  {
    id: 1,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'system',
    name: 'System',
    description: 'Built-in protected records seeded by CMS'
  },
  {
    id: 2,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'admin',
    name: 'Admin UI',
    description: 'Records created manually in the administration interface'
  },
  {
    id: 3,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'api',
    name: 'REST API',
    description: 'Records created via external API integration'
  },
  {
    id: 4,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'import',
    name: 'Data Import',
    description: 'Records imported in batch synchronization jobs'
  },
  {
    id: 5,
    systemStatus: 'inactive',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'legacy',
    name: 'Legacy Migration',
    description: 'Deprecated origin retained for historical audit records'
  }
]

/** Generates deterministic created origin lists of arbitrary size / Генерирует детерминированный список источников создания заданного размера */
export function createCmsCreatedOriginDataset(count: number): CmsCreatedOrigin[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    systemStatus: index % 5 === 4 ? 'inactive' : 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: `origin-${index + 1}`,
    name: `${['System Origin', 'Admin Panel', 'External API', 'Batch Import'][index % 4]} #${index + 1}`,
    description: `Deterministic created origin record number ${index + 1}`
  }))
}

/** Default CMS permission fixtures / Базовые фикстуры прав доступа CMS */
export const CMS_PERMISSIONS: CmsPermission[] = [
  {
    id: 1,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'cms.admin.access',
    name: 'Admin panel access',
    description: 'Allows access to the CMS administration interface',
    createdOrigin: 'system'
  },
  {
    id: 2,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'cms.roles.manage',
    name: 'Manage roles',
    description: 'Allows creating, updating, and deleting CMS roles',
    createdOrigin: 'system'
  },
  {
    id: 3,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'cms.permissions.manage',
    name: 'Manage permissions',
    description: 'Allows managing permission definitions',
    createdOrigin: 'system'
  },
  {
    id: 4,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'cms.content.read',
    name: 'Read content',
    description: 'Allows viewing CMS content entries',
    createdOrigin: 'admin'
  },
  {
    id: 5,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'cms.content.write',
    name: 'Edit content',
    description: 'Allows creating and editing CMS content entries',
    createdOrigin: 'admin'
  },
  {
    id: 6,
    systemStatus: 'inactive',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'cms.legacy.export',
    name: 'Legacy export',
    description: 'Deprecated permission kept for audit compatibility',
    createdOrigin: 'import'
  }
]

/** Generates deterministic permission lists of arbitrary size / Генерирует детерминированный список прав доступа заданного размера */
export function createCmsPermissionDataset(count: number): CmsPermission[] {
  const origins = ['system', 'admin', 'api', 'import'] as const

  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    systemStatus: index % 6 === 5 ? 'inactive' : 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: `cms.resource-${index + 1}.${index % 2 === 0 ? 'read' : 'write'}`,
    name: `Permission ${index + 1}`,
    description: `Deterministic permission record #${index + 1}`,
    createdOrigin: origins[index % origins.length]
  }))
}

/** Default CMS role fixtures / Базовые фикстуры ролей CMS */
export const CMS_ROLES: CmsRole[] = [
  {
    id: 1,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'admin',
    name: 'Administrator',
    description: 'Full access to CMS configuration, roles, permissions, and content',
    createdOrigin: 'system',
    permissions: CMS_PERMISSIONS.slice(0, 5).map(item => item.code),
    permissionsData: CMS_PERMISSIONS.slice(0, 5)
  },
  {
    id: 2,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'editor',
    name: 'Editor',
    description: 'Can read and edit CMS content entries',
    createdOrigin: 'admin',
    permissions: ['cms.content.read', 'cms.content.write'],
    permissionsData: [CMS_PERMISSIONS[3], CMS_PERMISSIONS[4]]
  },
  {
    id: 3,
    systemStatus: 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'viewer',
    name: 'Viewer',
    description: 'Read-only access to published and draft content',
    createdOrigin: 'admin',
    permissions: ['cms.content.read'],
    permissionsData: [CMS_PERMISSIONS[3]]
  },
  {
    id: 4,
    systemStatus: 'inactive',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: 'legacy_moderator',
    name: 'Legacy Moderator',
    description: 'Archived moderator role kept for historical assignments',
    createdOrigin: 'import',
    permissions: [],
    permissionsData: []
  }
]

/** Generates deterministic role lists of arbitrary size / Генерирует детерминированный список ролей заданного размера */
export function createCmsRoleDataset(count: number): CmsRole[] {
  const origins = ['system', 'admin', 'api', 'import'] as const

  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    systemStatus: index % 5 === 4 ? 'inactive' : 'active',
    createdAt: CMS_EMULATOR_CREATED_AT,
    updatedAt: CMS_EMULATOR_UPDATED_AT,
    code: `role_${index + 1}`,
    name: `${['Administrator', 'Editor', 'Reviewer', 'Viewer'][index % 4]} #${index + 1}`,
    description: `Deterministic role record #${index + 1}`,
    createdOrigin: origins[index % origins.length],
    permissions: [CMS_PERMISSIONS[3].code],
    permissionsData: [CMS_PERMISSIONS[3]]
  }))
}

/** Default CMS session fixture / Базовая фикстура сессии CMS */
export const CMS_BASE_SESSION: CmsSession = {
  id: 101,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  userId: 1,
  expiresAt: CMS_EMULATOR_EXPIRES_AT,
  lastUsedAt: CMS_EMULATOR_UPDATED_AT,
  revokedAt: null,
  ipAddress: '192.0.2.10',
  userAgent: 'DXT-UI Demo Browser/1.0',
  metadata: null
}

/** Default active sessions list fixture / Базовая фикстура списка активных сессий */
export const CMS_ACTIVE_SESSIONS: CmsSessionCurrent[] = [
  {
    ...CMS_BASE_SESSION,
    id: 101,
    isCurrent: true
  },
  {
    ...CMS_BASE_SESSION,
    id: 102,
    ipAddress: '198.51.100.24',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari/18.0',
    lastUsedAt: '2026-11-30T14:25:00.000Z',
    isCurrent: false
  },
  {
    ...CMS_BASE_SESSION,
    id: 103,
    ipAddress: '203.0.113.42',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0) Mobile',
    lastUsedAt: '2026-11-29T18:10:00.000Z',
    isCurrent: false
  }
]

/** Default admin user fixture / Базовая фикстура администратора */
export const CMS_ADMIN_USER: CmsUser = {
  id: 1,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  username: 'admin',
  email: 'admin@example.com',
  phone: '+84901234567',
  firstName: 'Minh',
  lastName: 'Nguyen',
  middleName: null,
  avatar: null,
  bio: 'CMS platform administrator',
  status: CmsUserStatus.active,
  emailVerifiedAt: CMS_EMULATOR_CREATED_AT,
  phoneVerifiedAt: null,
  twoFactorEnabled: false,
  lastLoginAt: CMS_EMULATOR_UPDATED_AT,
  metadata: null,
  createdOrigin: 'system',
  roles: [CMS_ROLES[0].code],
  rolesData: [CMS_ROLES[0]]
}

/** Default editor user fixture / Базовая фикстура редактора */
export const CMS_EDITOR_USER: CmsUser = {
  ...CMS_ADMIN_USER,
  id: 2,
  username: 'editor',
  email: 'editor@example.com',
  firstName: 'Alice',
  lastName: 'Johnson',
  bio: 'Editorial team lead',
  roles: [CMS_ROLES[1].code],
  rolesData: [CMS_ROLES[1]]
}

/** Minimal nullable-field user fixture / Минимальная фикстура пользователя с пустыми необязательными полями */
export const CMS_MINIMAL_USER: CmsUser = {
  id: 3,
  systemStatus: 'active',
  createdAt: CMS_EMULATOR_CREATED_AT,
  updatedAt: CMS_EMULATOR_UPDATED_AT,
  username: null,
  email: 'minimal@example.com',
  phone: null,
  firstName: 'Guest',
  lastName: null,
  middleName: null,
  avatar: null,
  bio: null,
  status: CmsUserStatus.active,
  emailVerifiedAt: null,
  phoneVerifiedAt: null,
  twoFactorEnabled: false,
  lastLoginAt: null,
  metadata: null,
  createdOrigin: null,
  roles: [],
  rolesData: []
}

/** Long/Unicode user fixture for overflow testing / Фикстура пользователя с длинными и Unicode-значениями */
export const CMS_LONG_CONTENT_USER: CmsUser = {
  ...CMS_ADMIN_USER,
  id: 4,
  username: 'alexandr.konstantinopolsky.vasilievich.enterprise.cms.administrator',
  email: 'very.long.department.administrator+workspace@sub.organization-domain.example.com',
  firstName: 'Alexandr',
  lastName: 'Konstantinopolsky-Vasilievich',
  middleName: 'Дмитриевич',
  bio: 'Senior Principal CMS Platform Architect\nSupporting Unicode: Tiếng Việt • Кириллица • العربية • 日本語'
}

export const CMS_ADMIN_USER_SESSION: CmsUserSession = {
  user: CMS_ADMIN_USER,
  session: CMS_BASE_SESSION
}

export const CMS_EDITOR_USER_SESSION: CmsUserSession = {
  user: CMS_EDITOR_USER,
  session: { ...CMS_BASE_SESSION, id: 102, userId: CMS_EDITOR_USER.id }
}

export const CMS_MINIMAL_USER_SESSION: CmsUserSession = {
  user: CMS_MINIMAL_USER,
  session: { ...CMS_BASE_SESSION, id: 103, userId: CMS_MINIMAL_USER.id }
}

export const CMS_LONG_CONTENT_USER_SESSION: CmsUserSession = {
  user: CMS_LONG_CONTENT_USER,
  session: { ...CMS_BASE_SESSION, id: 104, userId: CMS_LONG_CONTENT_USER.id }
}
