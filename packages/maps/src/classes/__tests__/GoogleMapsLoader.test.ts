import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { GoogleMapsLoader } from '../GoogleMapsLoader'

vi.mock('@googlemaps/js-api-loader', () => {
  throw new Error('Cannot find package')
})

class InspectableGoogleMapsLoader extends GoogleMapsLoader {
  exposeInitSdk() {
    return this.initSdk()
  }
}

describe('GoogleMapsLoader without its SDK', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('rejects with a hint to install the loader package', async () => {
    const loader = new InspectableGoogleMapsLoader({ apiKey: 'test' })

    await expect(loader.exposeInitSdk()).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: 'Failed to load "@googlemaps/js-api-loader". Make sure it is installed: npm install @googlemaps/js-api-loader'
    })
  })
})
