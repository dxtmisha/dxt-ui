import { ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mockResetUser = vi.fn().mockResolvedValue(undefined)
const mockLoginSend = vi.fn()
const mockLogoutSend = vi.fn()
const mockLogoutAllSend = vi.fn()
const mockLoginLoading = ref(false)
const mockLogoutLoading = ref(false)
const mockLogoutAllLoading = ref(false)

const capturedSetups: Record<string, { actionSuccess?: () => Promise<void> | void }> = {}

vi.mock('../useCmsUser', () => ({
  useCmsUser: () => ({
    resetUser: mockResetUser
  })
}))

vi.mock('@dxtmisha/functional', async () => {
  const actual = await vi.importActual<typeof import('@dxtmisha/functional')>('@dxtmisha/functional')
  return {
    ...actual,
    useApiPost: (setup: { path: string, actionSuccess?: () => Promise<void> | void }) => {
      capturedSetups[setup.path] = setup

      if (setup.path.endsWith('/auth/login')) {
        return { loading: mockLoginLoading, send: mockLoginSend }
      }

      if (setup.path.endsWith('/auth/logout')) {
        return { loading: mockLogoutLoading, send: mockLogoutSend }
      }

      return { loading: mockLogoutAllLoading, send: mockLogoutAllSend }
    }
  }
})

import { useCmsAuth } from '../useCmsAuth'

describe('useCmsAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockLoginLoading.value = false
    mockLogoutLoading.value = false
    mockLogoutAllLoading.value = false
  })

  it('registers auth endpoints and aggregates loading state', () => {
    const auth = useCmsAuth()

    expect(auth.authLoading.value).toBe(false)
    mockLoginLoading.value = true
    expect(auth.authLoading.value).toBe(true)
    mockLoginLoading.value = false
    mockLogoutLoading.value = true
    expect(auth.authLoading.value).toBe(true)
    mockLogoutLoading.value = false
    mockLogoutAllLoading.value = true
    expect(auth.authLoading.value).toBe(true)
  })

  it('calls resetUser on login and logout success callbacks', async () => {
    const auth = useCmsAuth()
    await auth.loginAuth({ identifier: 'admin', password: 'secret' })
    expect(mockLoginSend).toHaveBeenCalledWith({ identifier: 'admin', password: 'secret' })

    const loginSetup = Object.entries(capturedSetups).find(([key]) => key.endsWith('/auth/login'))?.[1]
    await loginSetup?.actionSuccess?.()
    expect(mockResetUser).toHaveBeenCalledTimes(1)

    await auth.logoutAuth()
    expect(mockLogoutSend).toHaveBeenCalledWith()

    const logoutSetup = Object.entries(capturedSetups).find(([key]) => key.endsWith('/auth/logout'))?.[1]
    await logoutSetup?.actionSuccess?.()
    expect(mockResetUser).toHaveBeenCalledTimes(2)
  })

  it('calls resetUser on logoutAllAuth success callback', async () => {
    const auth = useCmsAuth()

    await auth.logoutAllAuth({ keepCurrent: true })
    expect(mockLogoutAllSend).toHaveBeenCalledWith({ keepCurrent: true })

    const logoutAllSetup = Object.entries(capturedSetups).find(([key]) => key.endsWith('/auth/logout-all'))?.[1]
    await logoutAllSetup?.actionSuccess?.()
    expect(mockResetUser).toHaveBeenCalledTimes(1)
  })
})
