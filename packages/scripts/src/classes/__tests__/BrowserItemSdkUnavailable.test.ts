import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { BrowserItem } from '../BrowserItem'

vi.mock('puppeteer', () => {
  throw new Error('Cannot find package')
})

describe('BrowserItem without puppeteer', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('rejects with a hint to install puppeteer', async () => {
    const item = new BrowserItem('http://localhost:5173')

    await expect(item.getBrowser()).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: 'Failed to load "puppeteer". Make sure it is installed: npm install puppeteer'
    })
  })
})
