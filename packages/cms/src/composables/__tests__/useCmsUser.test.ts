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

  it('derives user, session, and isAuthenticated directly from useApiRef(/api/cms/auth/me)', async () => {
    const cmsUser = useCmsUser()

    expect(mockUseApiRef).toHaveBeenCalledWith('/api/cms/auth/me')
    expect(cmsUser.user.value).toBeUndefined()
    expect(cmsUser.session.value).toBeUndefined()
    expect(cmsUser.isAuthenticated.value).toBe(false)

    const payload = {
      user: {
        id: 1,
        email: 'admin@example.com',
        roles: ['super_admin'],
        rolesData: []
      },
      session: {
        id: 10,
        userId: 1
      }
    }

    ;(mockData.value as { value: unknown }).value = payload
    expect(cmsUser.user.value).toEqual(payload.user)
    expect(cmsUser.session.value).toEqual(payload.session)
    expect(cmsUser.isAuthenticated.value).toBe(true)

    cmsUser.init()
    expect(mockInit).toHaveBeenCalledTimes(1)

    await cmsUser.reset()
    expect(mockReset).toHaveBeenCalledTimes(1)

    ;(mockData.value as { value: unknown }).value = undefined
    ;(mockErrorItem.value as { value: unknown }).value = { status: 401, message: 'unauthorized' }
    expect(cmsUser.isAuthenticated.value).toBe(false)
    expect(cmsUser.errorItem.value).toEqual({ status: 401, message: 'unauthorized' })
  })
})
