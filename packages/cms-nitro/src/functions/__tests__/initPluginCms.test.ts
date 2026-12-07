import { afterEach, describe, expect, it, vi } from 'vitest'
import type { NitroApp } from 'nitro/types'
import { ErrorCenter } from '@dxtmisha/functional-basic'

const mockInitPluginCmsCsrf = vi.fn()
const mockSeedCms = vi.fn()

vi.mock('../initPluginCmsCsrf', () => ({
  initPluginCmsCsrf: (...args: unknown[]) => mockInitPluginCmsCsrf(...args)
}))

vi.mock('../seedCms', () => ({
  seedCms: (...args: unknown[]) => mockSeedCms(...args)
}))

import { initPluginCms } from '../initPluginCms'

describe('initPluginCms', () => {
  afterEach(() => {
    mockInitPluginCmsCsrf.mockReset()
    mockSeedCms.mockReset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
  })

  it('registers default CSRF hook when csrf is true and seeds CMS database', async () => {
    const expectedResult = {
      createdOrigins: ['system'],
      permissions: ['cms.read'],
      roles: ['admin']
    }
    mockSeedCms.mockResolvedValue(expectedResult)

    const mockNitro = {
      hooks: {
        hook: vi.fn()
      }
    } as unknown as NitroApp

    const result = await initPluginCms(mockNitro, {
      connectionString: 'postgres://user:pass@localhost:5432/cms',
      csrf: true
    })

    expect(mockInitPluginCmsCsrf).toHaveBeenCalledTimes(1)
    expect(mockInitPluginCmsCsrf).toHaveBeenCalledWith(mockNitro, {})
    expect(mockSeedCms).toHaveBeenCalledTimes(1)
    expect(mockSeedCms).toHaveBeenCalledWith({
      connectionString: 'postgres://user:pass@localhost:5432/cms',
      csrf: true
    })
    expect(result).toEqual(expectedResult)
  })

  it('forwards custom CSRF options object to initPluginCmsCsrf', async () => {
    const expectedResult = { createdOrigins: [], permissions: [], roles: [] }
    mockSeedCms.mockResolvedValue(expectedResult)

    const mockNitro = { hooks: { hook: vi.fn() } } as unknown as NitroApp
    const csrfOptions = {
      allowedOrigins: ['https://admin.example.com'],
      excludePaths: ['/api/webhooks']
    }

    await initPluginCms(mockNitro, { csrf: csrfOptions })

    expect(mockInitPluginCmsCsrf).toHaveBeenCalledTimes(1)
    expect(mockInitPluginCmsCsrf).toHaveBeenCalledWith(mockNitro, csrfOptions)
    expect(mockSeedCms).toHaveBeenCalledWith({ csrf: csrfOptions })
  })

  it('skips CSRF registration when csrf is false or omitted', async () => {
    const expectedResult = { createdOrigins: [], permissions: [], roles: [] }
    mockSeedCms.mockResolvedValue(expectedResult)

    const mockNitro = { hooks: { hook: vi.fn() } } as unknown as NitroApp

    await initPluginCms(mockNitro)
    await initPluginCms(mockNitro, { csrf: false })

    expect(mockInitPluginCmsCsrf).not.toHaveBeenCalled()
    expect(mockSeedCms).toHaveBeenCalledTimes(2)
  })

  it('reports initialization errors to ErrorCenter and rethrows', async () => {
    const error = new Error('Database connection failed')
    mockSeedCms.mockRejectedValue(error)
    const errorCenterSpy = vi.spyOn(ErrorCenter, 'on')

    const mockNitro = { hooks: { hook: vi.fn() } } as unknown as NitroApp

    await expect(initPluginCms(mockNitro, { csrf: false })).rejects.toThrow('Database connection failed')

    expect(errorCenterSpy).toHaveBeenCalledTimes(1)
    expect(errorCenterSpy).toHaveBeenCalledWith({
      group: 'cms',
      code: 'initPlugin',
      details: error
    })
  })
})
