import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiInstance, ErrorCenter } from '@dxtmisha/functional-basic'

import { createCirclePolygon } from '../createCirclePolygon'
import { createMapApiClient, requestMapJson } from '../createMapApiClient'
import { formatCoordinates } from '../formatCoordinates'
import { isSafeMapUrl } from '../isSafeMapUrl'
import { loadExternalScript, resetExternalScriptCache } from '../loadExternalScript'
import { loadExternalStylesheet, resetExternalStylesheetCache } from '../loadExternalStylesheet'
import { resolveMapZoom } from '../resolveMapZoom'
import { convertGcj02ToWgs84, convertWgs84ToGcj02 } from '../convertCoordinates'
import { calculateDistance } from '../calculateDistance'
import { MapZoomLevel } from '../../types/mapsTypes'

describe('security and edge-case regressions (functions)', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    resetExternalScriptCache()
    resetExternalStylesheetCache()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('blocks SVG data URIs, control chars, backslash protocol-relative URLs, and allows uppercase HTTPS', () => {
    expect(isSafeMapUrl('data:image/svg+xml;base64,PHN2Zz48c2NyaXB0Pjwvc2NyaXB0Pjwvc3ZnPg==')).toBe(false)
    expect(isSafeMapUrl('data:image/png;base64,iVBORw0KGgo=', false)).toBe(false)
    expect(isSafeMapUrl('/\\evil.example.com/icon.png')).toBe(false)
    expect(isSafeMapUrl('https://example.com/\nfoo.png')).toBe(false)
    expect(isSafeMapUrl('HTTPS://example.com/icon.png')).toBe(true)
  })

  it('normalizes circle longitudes near the antimeridian, guards NaN steps, and closes the ring exactly', () => {
    const ring = createCirclePolygon({ latitude: 0, longitude: 179.99 }, 50_000, Number.NaN)
    expect(ring).toHaveLength(65)
    expect(ring[0]).toEqual(ring[ring.length - 1])
    for (const point of ring) {
      expect(point.longitude).toBeGreaterThanOrEqual(-180)
      expect(point.longitude).toBeLessThanOrEqual(180)
      expect(Number.isFinite(point.latitude)).toBe(true)
    }
  })

  it('achieves sub-millimeter precision on GCJ-02 to WGS-84 inversion', () => {
    const beijing = { latitude: 39.9042, longitude: 116.4074 }
    const gcj02 = convertWgs84ToGcj02(beijing)
    const restored = convertGcj02ToWgs84(gcj02)
    expect(calculateDistance(beijing, restored)).toBeLessThan(0.01)
  })

  it('normalizes base URL trailing slash and rejects HTTP >= 400 with ErrorCenterError', async () => {
    const client = createMapApiClient('https://api.example.com/v1')
    expect(client.getOrigin()).toBe('https://api.example.com/v1/')

    vi.spyOn(client, 'get').mockResolvedValue({ message: 'Unauthorized' })
    vi.spyOn(client.getStatus(), 'getStatus').mockReturnValue(401)

    await expect(requestMapJson(client, '/search', { q: 'test' })).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: 'Map provider request failed with HTTP 401'
    })
  })

  it('rejects unsafe URLs in script/stylesheet loaders and strips query strings from error messages', async () => {
    const appended: Array<{ addEventListener: ReturnType<typeof vi.fn>, removeEventListener: ReturnType<typeof vi.fn>, remove: ReturnType<typeof vi.fn>, dataset: Record<string, string>, src?: string, href?: string, rel?: string, async?: boolean, defer?: boolean }> = []
    const fakeDocument = {
      getElementById: () => null,
      querySelectorAll: () => [],
      createElement: () => {
        const listeners: Record<string, (event: unknown) => void> = {}
        const node = {
          dataset: {},
          addEventListener: vi.fn((name: string, fn: (event: unknown) => void) => {
            listeners[name] = fn
          }),
          removeEventListener: vi.fn(),
          remove: vi.fn(),
          triggerError: () => listeners.error?.({ type: 'error' })
        }
        appended.push(node)
        return node
      },
      head: {
        appendChild: (node: { triggerError?: () => void }) => {
          node.triggerError?.()
        }
      }
    }
    vi.stubGlobal('window', { document: fakeDocument })
    vi.stubGlobal('document', fakeDocument)

    await expect(loadExternalScript('javascript:alert(1)')).rejects.toMatchObject({
      name: 'ErrorCenterError'
    })
    await expect(loadExternalStylesheet('data:text/css,body{}')).rejects.toMatchObject({
      name: 'ErrorCenterError'
    })

    const errorCenter = ErrorCenter.getItem()
    await expect(
      loadExternalScript('https://maps.example.com/sdk.js?apikey=SUPER_SECRET_KEY', {}, errorCenter)
    ).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: 'Failed to load map script: https://maps.example.com/sdk.js'
    })
  })

  it('handles non-finite precision and unknown zoom preset safely', () => {
    expect(formatCoordinates({ latitude: Number.NaN, longitude: 10 })).toBe('')
    expect(formatCoordinates({ latitude: 16.0544, longitude: 108.2022 }, Number.NaN)).toBe('16.054400, 108.202200')
    expect(resolveMapZoom('unknown' as MapZoomLevel)).toBe(11)
    expect(ApiInstance).toBeDefined()
  })
})
