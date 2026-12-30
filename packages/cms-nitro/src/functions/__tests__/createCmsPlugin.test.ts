import { afterEach, describe, expect, it, vi } from 'vitest'
import type { NitroApp } from 'nitro/types'

let mockRuntimeConfig: Record<string, unknown> = {}
const mockInitPluginCms = vi.fn()

vi.mock('nitro/runtime-config', () => ({
  useRuntimeConfig: () => mockRuntimeConfig
}))

vi.mock('../initPluginCmsNitro', () => ({
  initPluginCmsNitro: (...args: unknown[]) => mockInitPluginCms(...args)
}))

import { createCmsPlugin } from '../createCmsPlugin'

describe('createCmsPlugin', () => {
  const originalDatabaseUrl = process.env.DATABASE_URL

  afterEach(() => {
    mockRuntimeConfig = {}
    mockInitPluginCms.mockReset()
    if (originalDatabaseUrl === undefined) {
      delete process.env.DATABASE_URL
    } else {
      process.env.DATABASE_URL = originalDatabaseUrl
    }
    vi.restoreAllMocks()
  })

  it('initializes CMS plugin from runtimeConfig.cms options', async () => {
    mockRuntimeConfig = {
      cms: {
        baseUrl: 'https://admin.example.com/cms',
        connectionString: 'postgres://user:pass@localhost:5432/cms',
        csrf: { allowedOrigins: ['https://admin.example.com'] }
      }
    }
    mockInitPluginCms.mockResolvedValue({ permissions: [], roles: [] })

    const plugin = createCmsPlugin()
    const nitroApp = { hooks: {} } as NitroApp & { hooks: NonNullable<NitroApp['hooks']> }

    await plugin(nitroApp)

    expect(mockInitPluginCms).toHaveBeenCalledTimes(1)
    expect(mockInitPluginCms).toHaveBeenCalledWith(nitroApp, {
      baseUrl: 'https://admin.example.com/cms',
      connectionString: 'postgres://user:pass@localhost:5432/cms',
      csrf: { allowedOrigins: ['https://admin.example.com'] }
    })
  })

  it('falls back to process.env.DATABASE_URL when runtimeConfig.cms.connectionString is omitted', async () => {
    process.env.DATABASE_URL = 'postgres://env:pass@localhost:5432/cms_env'
    mockRuntimeConfig = {
      cms: { csrf: true }
    }
    mockInitPluginCms.mockResolvedValue({ permissions: [], roles: [] })

    const plugin = createCmsPlugin()
    const nitroApp = { hooks: {} } as NitroApp & { hooks: NonNullable<NitroApp['hooks']> }

    await plugin(nitroApp)

    expect(mockInitPluginCms).toHaveBeenCalledWith(nitroApp, {
      connectionString: 'postgres://env:pass@localhost:5432/cms_env',
      csrf: true
    })
  })

  it('falls back to process.env.DATABASE_URL when runtimeConfig.cms.connectionString is empty or runtimeConfig.cms is not an object', async () => {
    process.env.DATABASE_URL = 'postgres://env:pass@localhost:5432/cms_fallback'
    mockInitPluginCms.mockResolvedValue({ permissions: [], roles: [] })

    const plugin = createCmsPlugin()
    const nitroApp = { hooks: {} } as NitroApp & { hooks: NonNullable<NitroApp['hooks']> }

    mockRuntimeConfig = {
      cms: { connectionString: '   ', csrf: false }
    }
    await plugin(nitroApp)

    expect(mockInitPluginCms).toHaveBeenNthCalledWith(1, nitroApp, {
      connectionString: 'postgres://env:pass@localhost:5432/cms_fallback',
      csrf: false
    })

    mockRuntimeConfig = {
      cms: 'invalid-non-object'
    }
    await plugin(nitroApp)

    expect(mockInitPluginCms).toHaveBeenNthCalledWith(2, nitroApp, {
      connectionString: 'postgres://env:pass@localhost:5432/cms_fallback',
      csrf: undefined
    })
  })

  it('propagates errors thrown by initPluginCmsNitro', async () => {
    mockInitPluginCms.mockRejectedValue(new Error('Init failed'))

    const plugin = createCmsPlugin()
    const nitroApp = { hooks: {} } as NitroApp & { hooks: NonNullable<NitroApp['hooks']> }

    await expect(plugin(nitroApp)).rejects.toThrow('Init failed')
  })
})
