import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiConfig } from '../AiConfig'
import { AiLogger } from '../AiLogger'
import type { AiLoggerHandler } from '../../../types/aiTypes'

describe('AiLogger', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Console output, disabling, and custom handlers)', () => {
    it('logs prefixed messages and extra arguments to console.log and console.error by default', () => {
      const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
      const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

      const logger = new AiLogger(new AiConfig())

      logger.log('Started')
      logger.error('Failed', { code: 500 }, 0, false)

      expect(logSpy).toHaveBeenCalledTimes(1)
      expect(logSpy).toHaveBeenCalledWith('[Ai] Started')
      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith('[Ai] Failed', { code: 500 }, 0, false)
    })

    it('suppresses all output when logger is disabled in AiConfig and resumes when re-enabled', () => {
      const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
      const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

      const config = new AiConfig({ logger: false })
      const logger = new AiLogger(config)

      logger.log('Silent log')
      logger.error('Silent error')

      expect(logSpy).not.toHaveBeenCalled()
      expect(errorSpy).not.toHaveBeenCalled()

      config.setLogger(true)
      logger.log('Resumed')

      expect(logSpy).toHaveBeenCalledWith('[Ai] Resumed')
    })

    it('delegates log and error entries to a custom AiLoggerHandler without invoking console', () => {
      const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
      const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const customHandler = vi.fn<AiLoggerHandler>()

      const config = new AiConfig({ logger: customHandler })
      const logger = new AiLogger(config)

      logger.log('Custom log', 1)
      logger.error('Custom error', 2, undefined)

      expect(customHandler).toHaveBeenNthCalledWith(1, 'log', '[Ai] Custom log', 1)
      expect(customHandler).toHaveBeenNthCalledWith(2, 'error', '[Ai] Custom error', 2, undefined)
      expect(logSpy).not.toHaveBeenCalled()
      expect(errorSpy).not.toHaveBeenCalled()
    })

    it('exposes exact return types for public methods', () => {
      const logger = new AiLogger(new AiConfig({ logger: false }))

      expectTypeOf(logger.log('msg')).toEqualTypeOf<void>()
      expectTypeOf(logger.error('err')).toEqualTypeOf<void>()
    })
  })

  describe('Boundary values, Unicode messages, and instance isolation', () => {
    it('handles empty messages and multilingual Unicode strings cleanly', () => {
      const customHandler = vi.fn<AiLoggerHandler>()
      const logger = new AiLogger(new AiConfig({ logger: customHandler }))

      logger.log('')
      logger.log('Привет — Học tiếng Việt 🚀')

      expect(customHandler).toHaveBeenNthCalledWith(1, 'log', '[Ai] ')
      expect(customHandler).toHaveBeenNthCalledWith(2, 'log', '[Ai] Привет — Học tiếng Việt 🚀')
    })

    it('reacts dynamically to its own AiConfig without affecting other AiLogger instances', () => {
      const firstHandler = vi.fn<AiLoggerHandler>()
      const secondHandler = vi.fn<AiLoggerHandler>()

      const firstConfig = new AiConfig({ logger: firstHandler })
      const secondConfig = new AiConfig({ logger: secondHandler })

      const firstLogger = new AiLogger(firstConfig)
      const secondLogger = new AiLogger(secondConfig)

      firstConfig.setLogger(false)
      firstLogger.log('Muted')
      secondLogger.log('Active')

      expect(firstHandler).not.toHaveBeenCalled()
      expect(secondHandler).toHaveBeenCalledWith('log', '[Ai] Active')
    })
  })
})
