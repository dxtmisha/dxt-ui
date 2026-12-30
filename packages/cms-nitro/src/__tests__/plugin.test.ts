import { afterEach, describe, expect, it, vi } from 'vitest'
import type { NitroApp } from 'nitro/types'

let mockRuntimeConfig: Record<string, unknown> = {}
const mockInitPluginCms = vi.fn()

vi.mock('nitro/runtime-config', () => ({
  useRuntimeConfig: () => mockRuntimeConfig
}))

vi.mock('../functions/initPluginCmsNitro', () => ({
  initPluginCmsNitro: (...args: unknown[]) => mockInitPluginCms(...args)
}))

import plugin from '../plugin'

describe('plugin', () => {
  afterEach(() => {
    mockRuntimeConfig = {}
    mockInitPluginCms.mockReset()
    vi.restoreAllMocks()
  })

  it('exports default Nitro runtime plugin calling initPluginCmsNitro', async () => {
    mockRuntimeConfig = {
      cms: {
        connectionString: 'postgres://localhost:5432/cms',
        csrf: true
      }
    }
    mockInitPluginCms.mockResolvedValue({ permissions: [], roles: [] })

    const nitroApp = { hooks: {} } as NitroApp & { hooks: NonNullable<NitroApp['hooks']> }
    await plugin(nitroApp)

    expect(mockInitPluginCms).toHaveBeenCalledWith(nitroApp, {
      connectionString: 'postgres://localhost:5432/cms',
      csrf: true
    })
  })
})
