import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, ref } from 'vue'

const {
  mockData,
  mockErrorItem,
  mockLoading,
  mockInit,
  mockReset,
  mockUseApiRef
} = vi.hoisted(() => ({
  mockData: { value: undefined as unknown },
  mockErrorItem: { value: undefined as unknown },
  mockLoading: { value: undefined as unknown },
  mockInit: vi.fn(),
  mockReset: vi.fn(async () => {}),
  mockUseApiRef: vi.fn()
}))

vi.mock('@dxtmisha/functional', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/functional')>()

  return {
    ...actual,
    executeUseLocal: (callback: () => unknown) => callback,
    useApiRef: (path: string) => {
      const dataRef = ref<unknown>(undefined)
      const errorRef = ref<unknown>(undefined)
      const loadingRef = ref(false)

      mockData.value = dataRef
      mockErrorItem.value = errorRef
      mockLoading.value = loadingRef
      mockUseApiRef(path)

      return {
        data: computed(() => dataRef.value),
        errorItem: computed(() => errorRef.value),
        loading: loadingRef,
        init: mockInit,
        reset: mockReset
      }
    }
  }
})

import { CmsApiPath } from '../../classes/CmsApiPath'
import { useCmsUser } from '../useCmsUser'

describe('useCmsUser', () => {
  beforeEach(() => {
    CmsApiPath.reset()
    vi.clearAllMocks()
  })

  afterEach(() => {
    CmsApiPath.reset()
    vi.restoreAllMocks()
  })

  it('derives user, userSession, and isUserAuthenticated directly from useApiRef(/api/cms/auth/me)', async () => {
    const cmsUser = useCmsUser()

    expect(mockUseApiRef).toHaveBeenCalledWith('/api/cms/auth/me')
    expect(cmsUser.user.value).toBeUndefined()
    expect(cmsUser.userItem.value.hasData()).toBe(false)
    expect(cmsUser.userSession.value.hasData()).toBe(false)
    expect(cmsUser.isUserAuthenticated.value).toBe(false)
    expect(cmsUser.userRoles.value.hasData()).toBe(false)
    expect(cmsUser.userPermissions.value.hasData()).toBe(false)
    expect(cmsUser.hasUserRole('super_admin')).toBe(false)
    expect(cmsUser.hasUserPermission('admin:access')).toBe(false)

    const payload = {
      user: {
        id: 1,
        email: 'admin@example.com',
        roles: ['super_admin'],
        rolesData: [
          {
            id: 1,
            systemStatus: 'active',
            createdAt: '2026-12-16T12:56:42.484Z',
            updatedAt: '2026-12-16T12:56:42.484Z',
            code: 'super_admin',
            name: 'cms-role-super_admin',
            description: 'cms-role-super_admin_description',
            createdOrigin: 'system',
            permissions: ['admin:access', 'admin:all'],
            permissionsData: [
              {
                id: 1,
                systemStatus: 'active',
                createdAt: '2026-12-16T12:56:42.479Z',
                updatedAt: '2026-12-16T12:56:42.479Z',
                code: 'admin:access',
                name: 'cms-permission-admin_access',
                description: 'cms-permission-admin_access_description',
                createdOrigin: 'system'
              }
            ]
          }
        ]
      },
      session: {
        id: 10,
        userId: 1
      }
    }

    ;(mockData.value as { value: unknown }).value = payload
    expect(cmsUser.user.value).toEqual(payload.user)
    expect(cmsUser.userItem.value.getData()).toEqual(payload.user)
    expect(cmsUser.userItem.value.getId()).toBe(1)
    expect(cmsUser.userSession.value.getData()).toEqual(payload.session)
    expect(cmsUser.userSession.value.getId()).toBe(10)
    expect(cmsUser.isUserAuthenticated.value).toBe(true)
    expect(cmsUser.userRoles.value.getCodes()).toEqual(['super_admin'])
    expect(cmsUser.userPermissions.value.getCodes()).toEqual(['admin:access'])
    expect(cmsUser.hasUserRole('super_admin')).toBe(true)
    expect(cmsUser.hasUserRole('editor')).toBe(false)
    expect(cmsUser.hasUserPermission('admin:access')).toBe(true)
    expect(cmsUser.hasUserPermission('admin:all')).toBe(true)
    expect(cmsUser.hasUserPermission('users:delete')).toBe(false)

    cmsUser.initUser()
    expect(mockInit).toHaveBeenCalledTimes(1)

    await cmsUser.resetUser()
    expect(mockReset).toHaveBeenCalledTimes(1)

    ;(mockData.value as { value: unknown }).value = undefined
    ;(mockErrorItem.value as { value: unknown }).value = { status: 401, message: 'unauthorized' }
    expect(cmsUser.isUserAuthenticated.value).toBe(false)
    expect(cmsUser.userErrorItem.value).toEqual({ status: 401, message: 'unauthorized' })
  })
})
