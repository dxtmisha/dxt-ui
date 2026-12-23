// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import * as functional from '@dxtmisha/functional'
import { DesignName } from '@dxtmisha/functional'
import { resetGetElementId } from '../../../../../functional-basic/src/functions/getElementId'
import { MotionTransformElement } from '../MotionTransformElement'

vi.mock('@dxtmisha/functional', async (importOriginal) => {
  const original = await importOriginal<typeof import('@dxtmisha/functional')>()
  const { getElementId } = await import('../../../../../functional-basic/src/functions/getElementId')
  return { ...original, getElementId }
})

describe('MotionTransformElement', () => {
  beforeEach(() => {
    resetGetElementId()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    resetGetElementId()
  })

  it('should test element selectors and states', () => {
    const element = document.createElement('div')
    const context = document.createElement('div')
    const item = new MotionTransformElement(
      { animationShow: true },
      ref(element),
      new DesignName('test-motion'),
      ref(context)
    )

    expect(item.getElement()).toBe(element)
    expect(item.isAnimation()).toBe(true)
    expect(item.isSection()).toBe(false)
  })

  it.each([':r0:', '101', 'row:1', 'panel:content', 'field.name'])(
    'should handle the root HTML ID %s in closest selectors',
    (id) => {
      const element = document.createElement('div')
      element.id = id
      const child = document.createElement('span')
      const close = document.createElement('button')
      const item = new MotionTransformElement(
        {},
        ref(element),
        new DesignName('test-motion'),
        ref(document.createElement('div'))
      )
      close.className = item.classes.close
      element.append(child, close)

      expect(item.idSelector).toBe(`#${CSS.escape(id)}`)
      expect(item.isOutside(child)).toBe(false)
      expect(item.isOutside(document.createElement('span'))).toBe(true)
      expect(item.isClose(close)).toBe(true)
    }
  )

  it.each([':r0:', '101', 'row:1', 'panel:content', 'field.name'])(
    'should handle the ignored element HTML ID %s',
    (id) => {
      const ignored = document.createElement('div')
      ignored.id = id
      const child = document.createElement('span')
      ignored.appendChild(child)
      const item = new MotionTransformElement(
        { ignore: ignored },
        ref(document.createElement('div')),
        new DesignName('test-motion'),
        ref(document.createElement('div'))
      )

      expect(item.isIgnore(child)).toBe(false)
      expect(item.isIgnore(document.createElement('span'))).toBe(true)
    }
  )

  it('should not treat a click on a teleported nested window as outside', () => {
    const item = new MotionTransformElement(
      {},
      ref(document.createElement('div')),
      new DesignName('test-motion')
    )
    const nested = document.createElement('div')
    const child = document.createElement('span')

    nested.className = new DesignName('test-motion').getName()
    nested.appendChild(child)

    expect(item.isOutside(child)).toBe(true)

    nested.dataset.teleport = 'teleport'

    expect(item.isOutside(child)).toBe(false)
  })

  it('should keep selector access safe when the DOM runtime and CSS API are absent', () => {
    const element = document.createElement('div')
    element.id = 'server-id'
    const item = new MotionTransformElement(
      {},
      ref(element),
      new DesignName('test-motion'),
      ref(document.createElement('div'))
    )
    vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
    vi.stubGlobal('CSS', undefined)

    expect(item.idSelector).toBe('#server-id')
    expect(item.isWindow()).toBe(false)
  })

  it('should resolve elementHead, elementBody, context element, and context rect', () => {
    const main = document.createElement('div')
    const head = document.createElement('div')
    const body = document.createElement('div')
    const context = document.createElement('div')
    const naming = new DesignName('d1.motionTransform')

    head.className = naming.getSubClass('head')
    body.className = naming.getSubClass('body')
    main.append(head, body)

    const rectMock = { top: 10, left: 20, width: 300, height: 50 } as DOMRect
    vi.spyOn(context, 'getBoundingClientRect').mockReturnValue(rectMock)

    const item = new MotionTransformElement(
      { section: true, animationShow: false },
      ref(main),
      naming,
      ref(context)
    )

    expect(item.elementHead).toBe(head)
    expect(item.elementBody).toBe(body)
    expect(item.getElementContext()).toBe(context)
    expect(item.rect).toBe(rectMock)
    expect(item.isSection()).toBe(true)
    expect(item.isAnimation()).toBe(false)
  })

  it('should evaluate click, global click, ignoreSelector, and window mode checks accurately', () => {
    const main = document.createElement('div')
    const naming = new DesignName('d1.motionTransform')
    const item = new MotionTransformElement(
      { ignoreSelector: '.ignored-zone' },
      ref(main),
      naming
    )

    const normalTarget = document.createElement('button')
    const noneWrapper = document.createElement('div')
    noneWrapper.className = item.classes.none
    const noneChild = document.createElement('span')
    const clickOverride = document.createElement('button')
    clickOverride.className = item.classes.click
    noneWrapper.append(noneChild, clickOverride)

    const globalNone = document.createElement('div')
    globalNone.className = item.classes.noneGlobal
    const globalChild = document.createElement('span')
    globalNone.appendChild(globalChild)

    const ignoredZone = document.createElement('div')
    ignoredZone.className = 'ignored-zone'
    const ignoredChild = document.createElement('span')
    ignoredZone.appendChild(ignoredChild)

    expect(item.isClick(normalTarget)).toBe(true)
    expect(item.isClick(noneChild)).toBe(false)
    expect(item.isClick(clickOverride)).toBe(true)

    expect(item.isClickGlobal(normalTarget)).toBe(true)
    expect(item.isClickGlobal(globalChild)).toBe(false)

    expect(item.isIgnore(ignoredChild)).toBe(false)
    expect(item.isIgnore(normalTarget)).toBe(true)

    // Window mode with trimmed custom property value
    const originalGetComputedStyle = window.getComputedStyle.bind(window)
    vi.spyOn(window, 'getComputedStyle').mockImplementation((target) => {
      const style = originalGetComputedStyle(target)
      return {
        ...style,
        getPropertyValue: (property: string) => (
          property === '--sys-type-body'
            ? ' "--WINDOW--" '
            : style.getPropertyValue(property)
        )
      } as CSSStyleDeclaration
    })
    expect(item.isWindow()).toBe(true)

    expect(MotionTransformElement.getClassesListByDesign('d1')).toEqual(item.classes)
  })

  it('should treat popups opened from inside, including submenus, as inside', () => {
    document.body.innerHTML = `
      <div id="panel"><div class="window--menu"></div></div>
      <div class="window--menu" data-window="window--menu"><div class="window--sub"></div><span id="item"></span></div>
      <div class="window--sub" data-window="window--sub"><span id="sub"></span></div>
      <div class="window--other" data-window="window--other"><span id="foreign"></span></div>
    `
    const panel = document.getElementById('panel') as HTMLDivElement

    class Probe extends MotionTransformElement {
      override getElement(): HTMLDivElement {
        return panel
      }

      check(id: string): boolean {
        return this.isOpenedFromInside(document.getElementById(id)!)
      }
    }

    const element = new Probe({}, ref(panel), new DesignName('test-motion'))

    expect(element.check('item')).toBe(true)
    expect(element.check('sub')).toBe(true)
    expect(element.check('foreign')).toBe(false)
    document.body.innerHTML = ''
  })
})
