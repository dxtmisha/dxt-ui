import { beforeEach, describe, expect, it, vi } from 'vitest'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'

describe('initCmsGlobal', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('initializes default values (only email enabled) when called with no arguments', async () => {
    const { GlobalServer } = await import('@dxtmisha/functional-basic')
    const { initCmsGlobal } = await import('../initCmsGlobal')

    initCmsGlobal()

    expect(GlobalServer.get<string>(CmsGlobalKey.baseUrl)).toBe('/')
    expect(GlobalServer.get<boolean>(CmsGlobalKey.passwordReset)).toBe(true)
    expect(GlobalServer.get<boolean>(CmsGlobalKey.passwordResetEmail)).toBe(true)
    expect(GlobalServer.get<boolean>(CmsGlobalKey.passwordResetSms)).toBe(false)
  })

  it('prioritizes passed values and fills missing or undefined properties from defaults', async () => {
    const { GlobalServer } = await import('@dxtmisha/functional-basic')
    const { initCmsGlobal } = await import('../initCmsGlobal')

    initCmsGlobal({
      [CmsGlobalKey.passwordResetEmail]: undefined,
      [CmsGlobalKey.passwordResetSms]: true,
      customFlag: 'enabled'
    })

    expect(GlobalServer.get<boolean>(CmsGlobalKey.passwordResetEmail)).toBe(true)
    expect(GlobalServer.get<boolean>(CmsGlobalKey.passwordResetSms)).toBe(true)
    expect(GlobalServer.get<string>('customFlag')).toBe('enabled')
  })

  it('allows disabling email while enabling sms', async () => {
    const { GlobalServer } = await import('@dxtmisha/functional-basic')
    const { initCmsGlobal } = await import('../initCmsGlobal')

    initCmsGlobal({
      [CmsGlobalKey.passwordResetEmail]: false,
      [CmsGlobalKey.passwordResetSms]: true
    })

    expect(GlobalServer.get<boolean>(CmsGlobalKey.passwordResetEmail)).toBe(false)
    expect(GlobalServer.get<boolean>(CmsGlobalKey.passwordResetSms)).toBe(true)
  })

  it('preserves first-write-wins behavior from GlobalServer', async () => {
    const { GlobalServer } = await import('@dxtmisha/functional-basic')
    const { initCmsGlobal } = await import('../initCmsGlobal')

    initCmsGlobal({ [CmsGlobalKey.passwordResetSms]: true })
    initCmsGlobal({ [CmsGlobalKey.passwordResetSms]: false })

    expect(GlobalServer.get<boolean>(CmsGlobalKey.passwordResetSms)).toBe(true)
  })
})
