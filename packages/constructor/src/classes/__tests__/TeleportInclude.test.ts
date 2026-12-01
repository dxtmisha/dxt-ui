// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, provide, ref, Teleport, type VNode } from 'vue'
import { renderToString, type SSRContext } from 'vue/server-renderer'

import { TeleportInclude } from '../TeleportInclude'

describe('TeleportInclude', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should resolve default, custom, ref, and getter targets while preserving return types', () => {
      const defaultTeleport = new TeleportInclude()
      expect(defaultTeleport.to).toBe('body')

      const customTeleport = new TeleportInclude('#custom-target')
      expect(customTeleport.to).toBe('#custom-target')

      const targetRef = ref<string | undefined>('#ref-target')
      const refTeleport = new TeleportInclude(targetRef)
      expect(refTeleport.to).toBe('#ref-target')

      targetRef.value = '#updated-target'
      expect(refTeleport.to).toBe('#updated-target')

      let dynamicTarget: string | undefined = '#getter-target'
      const getterTeleport = new TeleportInclude(() => dynamicTarget)
      expect(getterTeleport.to).toBe('#getter-target')

      dynamicTarget = 'body'
      expect(getterTeleport.to).toBe('body')

      expectTypeOf(defaultTeleport.to).toEqualTypeOf<string>()
      expectTypeOf(defaultTeleport.isTeleportElement(document.body)).toEqualTypeOf<boolean>()
      expectTypeOf(defaultTeleport.render(['hello'])).toEqualTypeOf<VNode[]>()
    })

    it('should resolve injected SSR teleport target via Vue provide/inject only when target defaults to body', async () => {
      let resolvedDefault = ''
      let resolvedCustom = ''
      let resolvedRefInject = ''

      const ChildComponent = defineComponent({
        setup() {
          const defaultTeleport = new TeleportInclude()
          const customTeleport = new TeleportInclude('#explicit-target')
          resolvedDefault = defaultTeleport.to
          resolvedCustom = customTeleport.to

          return () => h('div')
        }
      })

      const RootComponent = defineComponent({
        setup() {
          provide('__ui-teleport-ssr-body__', '#ssr-body')
          return () => h(ChildComponent)
        }
      })

      await renderToString(createSSRApp(RootComponent))
      expect(resolvedDefault).toBe('#ssr-body')
      expect(resolvedCustom).toBe('#explicit-target')

      const RefChildComponent = defineComponent({
        setup() {
          const teleport = new TeleportInclude()
          resolvedRefInject = teleport.to
          return () => h('div')
        }
      })

      const RefRootComponent = defineComponent({
        setup() {
          provide('__ui-teleport-ssr-body__', ref('#ssr-ref-body'))
          return () => h(RefChildComponent)
        }
      })

      await renderToString(createSSRApp(RefRootComponent))
      expect(resolvedRefInject).toBe('#ssr-ref-body')
    })

    it('should verify isTeleportElement against DOM targets and handle nullish inputs safely', () => {
      const targetElement = document.createElement('div')
      targetElement.id = 'my-target'
      document.body.appendChild(targetElement)

      const teleport = new TeleportInclude('#my-target')
      expect(teleport.isTeleportElement(targetElement)).toBe(true)

      const otherElement = document.createElement('div')
      expect(teleport.isTeleportElement(otherElement)).toBe(false)
      expect(teleport.isTeleportElement(null)).toBe(false)
      expect(teleport.isTeleportElement(undefined)).toBe(false)

      const missingTargetTeleport = new TeleportInclude('#non-existent')
      expect(missingTargetTeleport.isTeleportElement(undefined)).toBe(false)
      expect(missingTargetTeleport.isTeleportElement(targetElement)).toBe(false)
    })

    it('should render Teleport VNode with children and support non-destructive prop overrides', () => {
      const teleport = new TeleportInclude('#my-target')
      const children = ['hello']
      const nodes = teleport.render(children, { disabled: true })

      expect(nodes).toHaveLength(1)
      expect(nodes[0]?.type).toBe(Teleport)
      expect(nodes[0]?.props).toEqual({
        disabled: true,
        key: 'teleport',
        to: '#my-target'
      })
      expect(nodes[0]?.children).toEqual(children)

      const overriddenNodes = teleport.render(h('span', 'content'), {
        key: 'custom-key',
        to: '#override-target'
      })
      expect(overriddenNodes[0]?.props).toEqual({
        key: 'custom-key',
        to: '#override-target'
      })

      const undefinedPropsNodes = teleport.render('text', {
        key: undefined,
        to: undefined
      })
      expect(undefinedPropsNodes[0]?.props).toEqual({
        key: 'teleport',
        to: '#my-target'
      })

      const emptyToPropsNodes = teleport.render('text', {
        to: '   '
      })
      expect(emptyToPropsNodes[0]?.props).toEqual({
        key: 'teleport',
        to: '#my-target'
      })

      const domTarget = document.createElement('div')
      const domTargetNodes = teleport.render('text', {
        to: domTarget
      })
      expect(domTargetNodes[0]?.props?.to).toBe(domTarget)
    })
  })

  describe('Boundary values, zero/falsy traps, and empty inputs', () => {
    it('should fall back safely to body when target or injected SSR target is empty or whitespace-only', async () => {
      const emptyTeleport = new TeleportInclude('')
      expect(emptyTeleport.to).toBe('body')
      expect(() => emptyTeleport.isTeleportElement(document.body)).not.toThrow()
      expect(emptyTeleport.isTeleportElement(document.body)).toBe(true)

      const whitespaceTeleport = new TeleportInclude('   \t\n  ')
      expect(whitespaceTeleport.to).toBe('body')

      const undefinedRefTeleport = new TeleportInclude(ref<string | undefined>(undefined))
      expect(undefinedRefTeleport.to).toBe('body')

      let injectedEmptyResolved = ''
      const ChildComponent = defineComponent({
        setup() {
          const teleport = new TeleportInclude()
          injectedEmptyResolved = teleport.to
          return () => h('div')
        }
      })

      const RootComponent = defineComponent({
        setup() {
          provide('__ui-teleport-ssr-body__', '   ')
          return () => h(ChildComponent)
        }
      })

      await renderToString(createSSRApp(RootComponent))
      expect(injectedEmptyResolved).toBe('body')
    })

    it('should render numeric 0, string "0", and string "false", while returning [] for empty or nullish children', () => {
      const teleport = new TeleportInclude('#target')

      expect(teleport.render()).toEqual([])
      expect(teleport.render(undefined)).toEqual([])
      expect(teleport.render(null as unknown as string)).toEqual([])
      expect(teleport.render('')).toEqual([])
      expect(teleport.render(false)).toEqual([])
      expect(teleport.render([])).toEqual([])

      const zeroNodes = teleport.render(0)
      expect(zeroNodes).toHaveLength(1)
      expect((zeroNodes[0]?.children as VNode[])[0]?.children).toBe('0')

      const stringZeroNodes = teleport.render('0')
      expect(stringZeroNodes).toHaveLength(1)
      expect((stringZeroNodes[0]?.children as VNode[])[0]?.children).toBe('0')

      const stringFalseNodes = teleport.render('false')
      expect(stringFalseNodes).toHaveLength(1)
      expect((stringFalseNodes[0]?.children as VNode[])[0]?.children).toBe('false')
    })

    it('should keep state isolated across independent TeleportInclude instances outside component setup', () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

      const firstTeleport = new TeleportInclude('#first')
      const secondTeleport = new TeleportInclude('#second')

      expect(firstTeleport.to).toBe('#first')
      expect(secondTeleport.to).toBe('#second')
      expect(warnSpy).not.toHaveBeenCalled()
    })
  })

  describe('Security, multilingual Unicode, and SSR isomorphism', () => {
    it('should teleport escaped XSS payloads and Unicode content into SSR context teleports', async () => {
      const ChildComponent = defineComponent({
        setup() {
          const teleport = new TeleportInclude()
          return () => h('div', { class: 'host' }, teleport.render(
            h('span', { class: 'payload' }, '<script>alert(1)</script> • Tiếng Việt / Привет 🚀')
          ))
        }
      })

      const RootComponent = defineComponent({
        setup() {
          provide('__ui-teleport-ssr-body__', '#ssr-teleports')
          return () => h(ChildComponent)
        }
      })

      const ssrContext: SSRContext = {}
      const html = await renderToString(createSSRApp(RootComponent), ssrContext)

      expect(html).toBe('<div class="host"><!--teleport start--><!--teleport end--></div>')
      expect(ssrContext.teleports?.['#ssr-teleports']).toBe(
        '<!--teleport start anchor--><span class="payload">&lt;script&gt;alert(1)&lt;/script&gt; • Tiếng Việt / Привет 🚀</span><!--teleport anchor-->'
      )
    })
  })
})
