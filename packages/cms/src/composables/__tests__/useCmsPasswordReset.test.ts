import { ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mockResetUser = vi.fn().mockResolvedValue(undefined)
const mockRequestSend = vi.fn()
const mockVerifySend = vi.fn()
const mockConfirmSend = vi.fn()
const mockRequestLoading = ref(false)
const mockVerifyLoading = ref(false)
const mockConfirmLoading = ref(false)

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

      if (setup.path.endsWith('/auth/password-reset/request')) {
        return { loading: mockRequestLoading, send: mockRequestSend }
      }

      if (setup.path.endsWith('/auth/password-reset/verify')) {
        return { loading: mockVerifyLoading, send: mockVerifySend }
      }

      return { loading: mockConfirmLoading, send: mockConfirmSend }
    }
  }
})

import { useCmsPasswordReset } from '../useCmsPasswordReset'
import { CmsPasswordResetChannel } from '../../types/user/cmsPasswordResetTypes'

describe('useCmsPasswordReset', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockRequestLoading.value = false
    mockVerifyLoading.value = false
    mockConfirmLoading.value = false
  })

  it('registers password reset endpoints and aggregates loading state', () => {
    const passwordReset = useCmsPasswordReset()

    expect(passwordReset.passwordResetLoading.value).toBe(false)

    mockRequestLoading.value = true
    expect(passwordReset.passwordResetLoading.value).toBe(true)
    mockRequestLoading.value = false

    mockVerifyLoading.value = true
    expect(passwordReset.passwordResetLoading.value).toBe(true)
    mockVerifyLoading.value = false

    mockConfirmLoading.value = true
    expect(passwordReset.passwordResetLoading.value).toBe(true)
  })

  it('forwards email and SMS payloads and refreshes user only on confirm success', async () => {
    const passwordReset = useCmsPasswordReset()

    await passwordReset.requestPasswordReset({
      channel: CmsPasswordResetChannel.email,
      identifier: 'admin@example.com'
    })
    expect(mockRequestSend).toHaveBeenCalledWith({
      channel: CmsPasswordResetChannel.email,
      identifier: 'admin@example.com'
    })

    await passwordReset.verifyPasswordReset({
      channel: CmsPasswordResetChannel.sms,
      phone: '+84901234567',
      code: '123456'
    })
    expect(mockVerifySend).toHaveBeenCalledWith({
      channel: CmsPasswordResetChannel.sms,
      phone: '+84901234567',
      code: '123456'
    })

    await passwordReset.confirmPasswordReset({
      channel: CmsPasswordResetChannel.email,
      token: 'opaque-token',
      password: 'NewPassword!1'
    })
    expect(mockConfirmSend).toHaveBeenCalledWith({
      channel: CmsPasswordResetChannel.email,
      token: 'opaque-token',
      password: 'NewPassword!1'
    })

    const requestSetup = Object.entries(capturedSetups).find(([key]) => key.endsWith('/auth/password-reset/request'))?.[1]
    const verifySetup = Object.entries(capturedSetups).find(([key]) => key.endsWith('/auth/password-reset/verify'))?.[1]
    const confirmSetup = Object.entries(capturedSetups).find(([key]) => key.endsWith('/auth/password-reset/confirm'))?.[1]

    expect(requestSetup?.actionSuccess).toBeUndefined()
    expect(verifySetup?.actionSuccess).toBeUndefined()

    await confirmSetup?.actionSuccess?.()
    expect(mockResetUser).toHaveBeenCalledTimes(1)
  })
})
