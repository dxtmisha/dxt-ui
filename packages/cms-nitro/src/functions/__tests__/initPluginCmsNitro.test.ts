import { afterEach, describe, expect, it, vi } from 'vitest'
import type { NitroApp } from 'nitro/types'
import { ErrorCenter } from '@dxtmisha/functional-basic'

const mockInitCmsNitro = vi.fn()
const mockInitCmsCsrf = vi.fn()

vi.mock('../initCmsNitro', () => ({
  initCmsNitro: (...args: unknown[]) => mockInitCmsNitro(...args)
}))

vi.mock('../initCmsCsrf', () => ({
  initCmsCsrf: (...args: unknown[]) => mockInitCmsCsrf(...args)
}))

import { initPluginCmsNitro } from '../initPluginCmsNitro'

describe('initPluginCmsNitro', () => {
  afterEach(() => {
    mockInitCmsNitro.mockReset()
    mockInitCmsCsrf.mockReset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
  })

  it('forwards csrf handling to initCmsCsrf and passes the returned initOptions to initCmsNitro', async () => {
    const expectedResult = {
      createdOrigins: ['system'],
      permissions: ['cms.read'],
      roles: ['admin']
    }
    const strippedOptions = {
      connectionString: 'postgres://user:pass@localhost:5432/cms',
      auth: {
        cookieName: 'cms_session',
        cookieOptions: { secure: false }
      }
    }
    mockInitCmsCsrf.mockReturnValue(strippedOptions)
    mockInitCmsNitro.mockResolvedValue(expectedResult)

    const mockNitro = {
      hooks: {
        hook: vi.fn()
      }
    } as unknown as NitroApp

    const options = {
      ...strippedOptions,
      csrf: true
    }

    const result = await initPluginCmsNitro(mockNitro, options)

    expect(mockInitCmsCsrf).toHaveBeenCalledTimes(1)
    expect(mockInitCmsCsrf).toHaveBeenCalledWith(mockNitro, options)
    expect(mockInitCmsNitro).toHaveBeenCalledTimes(1)
    expect(mockInitCmsNitro).toHaveBeenCalledWith(strippedOptions)
    expect(result).toEqual(expectedResult)
  })

  it('forwards custom CSRF options and default empty options', async () => {
    const expectedResult = { createdOrigins: [], permissions: [], roles: [] }
    mockInitCmsCsrf.mockReturnValue({})
    mockInitCmsNitro.mockResolvedValue(expectedResult)

    const mockNitro = { hooks: { hook: vi.fn() } } as unknown as NitroApp
    const csrfOptions = {
      allowedOrigins: ['https://admin.example.com'],
      excludePaths: ['/api/webhooks']
    }

    await initPluginCmsNitro(mockNitro)
    await initPluginCmsNitro(mockNitro, { csrf: csrfOptions })

    expect(mockInitCmsCsrf).toHaveBeenNthCalledWith(1, mockNitro, {})
    expect(mockInitCmsCsrf).toHaveBeenNthCalledWith(2, mockNitro, { csrf: csrfOptions })
    expect(mockInitCmsNitro).toHaveBeenNthCalledWith(1, {})
    expect(mockInitCmsNitro).toHaveBeenNthCalledWith(2, {})
  })

  it('reports initialization errors to ErrorCenter and rethrows', async () => {
    const error = new Error('Database connection failed')
    mockInitCmsNitro.mockRejectedValue(error)
    const errorCenterSpy = vi.spyOn(ErrorCenter, 'on')

    const mockNitro = { hooks: { hook: vi.fn() } } as unknown as NitroApp

    await expect(initPluginCmsNitro(mockNitro, { csrf: false })).rejects.toThrow('Database connection failed')

    expect(errorCenterSpy).toHaveBeenCalledTimes(1)
    expect(errorCenterSpy).toHaveBeenCalledWith({
      group: 'cms',
      code: 'initPlugin',
      details: error
    })
  })
})
