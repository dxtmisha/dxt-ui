import { afterEach, describe, expect, it, vi } from 'vitest'
import { AiConfig } from '../AiConfig'
import { AiLogger } from '../AiLogger'

describe('AiLogger', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('logs to console by default, supports disabling, and supports custom handler', () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    const config = new AiConfig()
    const logger = new AiLogger(config)

    logger.log('Started')
    logger.error('Failed', { code: 500 })

    expect(logSpy).toHaveBeenCalledWith('[Ai] Started')
    expect(errorSpy).toHaveBeenCalledWith('[Ai] Failed', { code: 500 })

    logSpy.mockClear()
    errorSpy.mockClear()

    config.setLogger(false)
    logger.log('Silent log')
    logger.error('Silent error')

    expect(logSpy).not.toHaveBeenCalled()
    expect(errorSpy).not.toHaveBeenCalled()

    const customHandler = vi.fn()
    config.setLogger(customHandler)
    logger.log('Custom log', 1)
    logger.error('Custom error', 2)

    expect(customHandler).toHaveBeenNthCalledWith(1, 'log', '[Ai] Custom log', 1)
    expect(customHandler).toHaveBeenNthCalledWith(2, 'error', '[Ai] Custom error', 2)
    expect(logSpy).not.toHaveBeenCalled()
    expect(errorSpy).not.toHaveBeenCalled()
  })
})
