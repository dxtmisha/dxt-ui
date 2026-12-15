import { jsonSchema, stepCountIs, tool, type ToolSet } from 'ai'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { AiTools } from '../AiTools'

describe('AiTools', () => {
  const sampleTool = tool({
    description: 'Check order status by ID',
    inputSchema: jsonSchema<{ orderId: string }>({
      type: 'object',
      properties: { orderId: { type: 'string' } },
      required: ['orderId']
    }),
    execute: async ({ orderId }) => ({ orderId, status: 'shipped' })
  })

  describe('Standard functional requirements (CRUD, toolChoice, stopWhen, and toCallParams)', () => {
    it('manages tools, resolves default multi-step stopWhen when tools are active, and resets cleanly', () => {
      const manager = new AiTools()

      expect(manager.isEmpty()).toBe(true)
      expect(manager.get()).toEqual({})
      expect(manager.getNames()).toEqual([])
      expect(manager.getStopWhen()).toBeUndefined()
      expect(manager.getToolChoice()).toBeUndefined()
      expect(manager.toCallParams()).toEqual({})

      manager.add('checkOrder', sampleTool)
      expect(manager.isEmpty()).toBe(false)
      expect(manager.has('checkOrder')).toBe(true)
      expect(manager.has('unknown')).toBe(false)
      expect(manager.getNames()).toEqual(['checkOrder'])
      expectTypeOf(manager.get()).toEqualTypeOf<ToolSet>()

      // Default stopWhen is applied automatically when tools are present
      const defaultParams = manager.toCallParams()
      expect(defaultParams.tools).toEqual({ checkOrder: sampleTool })
      expect(typeof defaultParams.stopWhen).toBe('function')

      // Numeric stopWhen floors positive integers and converts via stepCountIs
      manager.setStopWhen(3.8).setToolChoice({ type: 'tool', toolName: 'checkOrder' })
      expect(manager.getStopWhen()).toBe(3)
      expect(manager.getToolChoice()).toEqual({ type: 'tool', toolName: 'checkOrder' })

      const customParams = manager.toCallParams()
      expect(customParams.toolChoice).toEqual({ type: 'tool', toolName: 'checkOrder' })
      expect(typeof customParams.stopWhen).toBe('function')

      // Invalid numeric stopWhen clears explicit limit and falls back to default when tools exist
      for (const invalid of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
        manager.setStopWhen(invalid)
        expect(manager.getStopWhen()).toBeUndefined()
      }

      // Custom StopCondition array is defensively cloned
      const conditions = [stepCountIs(2)]
      manager.setStopWhen(conditions)
      conditions.push(stepCountIs(10))
      expect(manager.getStopWhen()).toHaveLength(1)

      // addList, remove, set, and reset
      manager.addList({ secondTool: sampleTool })
      expect(manager.getNames()).toEqual(['checkOrder', 'secondTool'])

      manager.remove('checkOrder')
      expect(manager.has('checkOrder')).toBe(false)
      expect(manager.getNames()).toEqual(['secondTool'])

      expect(manager.reset()).toBe(manager)
      expect(manager.isEmpty()).toBe(true)
      expect(manager.getStopWhen()).toBeUndefined()
      expect(manager.getToolChoice()).toBeUndefined()
      expect(manager.toCallParams()).toEqual({})
    })

    it('isolates internal state from external mutations on constructor and getters', () => {
      const initialTools: ToolSet = { checkOrder: sampleTool }
      const choice = { type: 'tool' as const, toolName: 'checkOrder' }
      const manager = new AiTools(initialTools, 4, choice)

      delete initialTools.checkOrder
      choice.toolName = 'mutated'

      expect(manager.has('checkOrder')).toBe(true)
      expect(manager.getStopWhen()).toBe(4)
      expect(manager.getToolChoice()).toEqual({ type: 'tool', toolName: 'checkOrder' })

      const snapshot = manager.get()
      delete snapshot.checkOrder
      expect(manager.has('checkOrder')).toBe(true)
    })

    it('supports readonly as const StopCondition tuples, suppresses toolChoice without tools, and blocks prototype pollution keys', () => {
      const readonlyConditions = [stepCountIs(3)] as const
      const manager = new AiTools(undefined, readonlyConditions, 'required')

      // toolChoice is suppressed when no tools are registered, while explicit stopWhen is preserved
      expect(manager.toCallParams()).toEqual({
        stopWhen: readonlyConditions
      })

      // Prototype-polluting keys are rejected across add, addList, set, has, and remove
      manager
        .add('__proto__', sampleTool)
        .add('constructor', sampleTool)
        .add('prototype', sampleTool)

      expect(manager.isEmpty()).toBe(true)
      expect(manager.has('__proto__')).toBe(false)
      expect(manager.has('constructor')).toBe(false)
      expect(manager.has('prototype')).toBe(false)

      const untrustedPayload = JSON.parse('{"__proto__":{"polluted":true}}') as ToolSet
      manager.set(untrustedPayload).addList(untrustedPayload)
      expect(manager.isEmpty()).toBe(true)
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()

      manager.remove('__proto__').remove('toString')
      expect(typeof ({}).toString).toBe('function')
    })
  })
})
