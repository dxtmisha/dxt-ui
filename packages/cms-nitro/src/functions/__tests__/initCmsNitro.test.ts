import { afterEach, describe, expect, it, vi } from 'vitest'

const mockInitCms = vi.fn()

vi.mock('@dxtmisha/cms-api', () => ({
  initCmsApi: (...args: unknown[]) => mockInitCms(...args)
}))

import { initCmsNitro } from '../initCmsNitro'

describe('initCmsNitro', () => {
  afterEach(() => {
    mockInitCms.mockReset()
    vi.restoreAllMocks()
  })

  it('trims connectionString and forwards remaining options to initCmsApi', async () => {
    const expectedResult = {
      createdOrigins: ['system'],
      permissions: ['cms.read'],
      roles: ['admin']
    }
    mockInitCms.mockResolvedValue(expectedResult)

    const authConfig = {
      cookieName: 'cms_session',
      cookieOptions: { secure: false }
    }

    const result = await initCmsNitro({
      connectionString: '  postgres://user:pass@localhost:5432/cms  ',
      auth: authConfig
    })

    expect(mockInitCms).toHaveBeenCalledTimes(1)
    expect(mockInitCms).toHaveBeenCalledWith({
      connectionString: 'postgres://user:pass@localhost:5432/cms',
      auth: authConfig
    })
    expect(result).toEqual(expectedResult)
  })

  it('omits empty or whitespace-only connectionString and handles default options', async () => {
    const expectedResult = { createdOrigins: [], permissions: [], roles: [] }
    mockInitCms.mockResolvedValue(expectedResult)

    await initCmsNitro()
    await initCmsNitro({ connectionString: '' })
    await initCmsNitro({ connectionString: '   \t\n  ' })

    expect(mockInitCms).toHaveBeenCalledTimes(3)
    expect(mockInitCms).toHaveBeenNthCalledWith(1, {})
    expect(mockInitCms).toHaveBeenNthCalledWith(2, {})
    expect(mockInitCms).toHaveBeenNthCalledWith(3, {})
  })
})
