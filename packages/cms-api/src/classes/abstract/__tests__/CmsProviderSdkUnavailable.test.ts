import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { CmsFileAmazon } from '../../file/CmsFileAmazon'
import { CmsFileGoogle } from '../../file/CmsFileGoogle'
import { CmsStorageCloudflareKv } from '../../storage/CmsStorageCloudflareKv'

vi.mock('@aws-sdk/client-s3', () => {
  throw new Error('Cannot find package')
})
vi.mock('@google-cloud/storage', () => {
  throw new Error('Cannot find package')
})
vi.mock('cloudflare', () => {
  throw new Error('Cannot find package')
})

class InspectableFileAmazon extends CmsFileAmazon {
  exposeGetClient() {
    return this.getClient()
  }
}

class InspectableFileGoogle extends CmsFileGoogle {
  exposeGetClient() {
    return this.getClient()
  }
}

class InspectableStorageCloudflareKv extends CmsStorageCloudflareKv {
  exposeGetClient() {
    return this.getClient()
  }
}

describe('CMS providers without their SDK', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it.each([
    {
      packageName: '@aws-sdk/client-s3',
      load: () => new InspectableFileAmazon({ bucket: 'bucket' }).exposeGetClient()
    },
    {
      packageName: '@google-cloud/storage',
      load: () => new InspectableFileGoogle({ bucket: 'bucket' }).exposeGetClient()
    },
    {
      packageName: 'cloudflare',
      load: () => new InspectableStorageCloudflareKv({
        accountId: 'account',
        namespaceId: 'namespace',
        apiToken: 'token'
      }).exposeGetClient()
    }
  ])('reports that $packageName is required', async ({ load, packageName }) => {
    await expect(load()).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: `Optional package "${packageName}" is required for this provider.`
    })
  })
})
