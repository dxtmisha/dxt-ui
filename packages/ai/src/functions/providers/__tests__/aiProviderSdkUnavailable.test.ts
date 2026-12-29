import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'
import { aiProviderClaude } from '../aiProviderClaude'
import { aiProviderDeepSeek } from '../aiProviderDeepSeek'
import { aiProviderGoogle } from '../aiProviderGoogle'
import { aiProviderGroq } from '../aiProviderGroq'
import { aiProviderOpenAi } from '../aiProviderOpenAi'
import { aiProviderOpenRouter } from '../aiProviderOpenRouter'
import { aiProviderQwen } from '../aiProviderQwen'
import { aiProviderXai } from '../aiProviderXai'
import { aiProviderZai } from '../aiProviderZai'

vi.mock('@ai-sdk/anthropic', () => {
  throw new Error('Cannot find package')
})
vi.mock('@ai-sdk/google', () => {
  throw new Error('Cannot find package')
})
vi.mock('@ai-sdk/openai', () => {
  throw new Error('Cannot find package')
})
vi.mock('@ai-sdk/xai', () => {
  throw new Error('Cannot find package')
})

describe('cloud providers without their SDK', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it.each([
    { name: 'aiProviderClaude', provider: aiProviderClaude, packageName: '@ai-sdk/anthropic' },
    { name: 'aiProviderDeepSeek', provider: aiProviderDeepSeek, packageName: '@ai-sdk/openai' },
    { name: 'aiProviderGoogle', provider: aiProviderGoogle, packageName: '@ai-sdk/google' },
    { name: 'aiProviderGroq', provider: aiProviderGroq, packageName: '@ai-sdk/openai' },
    { name: 'aiProviderOpenAi', provider: aiProviderOpenAi, packageName: '@ai-sdk/openai' },
    { name: 'aiProviderOpenRouter', provider: aiProviderOpenRouter, packageName: '@ai-sdk/openai' },
    { name: 'aiProviderQwen', provider: aiProviderQwen, packageName: '@ai-sdk/openai' },
    { name: 'aiProviderXai', provider: aiProviderXai, packageName: '@ai-sdk/xai' },
    { name: 'aiProviderZai', provider: aiProviderZai, packageName: '@ai-sdk/openai' }
  ])('$name rejects with a hint to install $packageName', async ({ provider, packageName }) => {
    await expect(provider({ key: 'test' })).rejects.toMatchObject({
      name: 'ErrorCenterError',
      message: `Failed to load "${packageName}". Make sure it is installed: npm install ${packageName}`
    })
  })
})
