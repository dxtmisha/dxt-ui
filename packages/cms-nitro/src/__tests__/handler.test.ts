import { afterEach, describe, expect, it, vi } from 'vitest'

let mockRuntimeConfig: Record<string, unknown> = {}

vi.mock('nitro/runtime-config', () => ({
  useRuntimeConfig: () => mockRuntimeConfig
}))

import handler from '../handler'

describe('handler', () => {
  afterEach(() => {
    mockRuntimeConfig = {}
    vi.restoreAllMocks()
  })

  it('exports default Nitro handler configured from runtimeConfig.cms', async () => {
    mockRuntimeConfig = {
      cms: { basePath: '/api/cms' }
    }

    const response = await handler.fetch('https://example.com/api/cms/test')
    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toMatchObject({
      status: 'success',
      data: {
        basePath: '/api/cms'
      }
    })
  })
})
