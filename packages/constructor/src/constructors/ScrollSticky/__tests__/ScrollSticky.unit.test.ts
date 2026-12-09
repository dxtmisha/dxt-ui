// @vitest-environment jsdom
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  createApp,
  defineComponent,
  effectScope,
  h,
  nextTick,
  reactive,
  ref,
  type ShallowRef
} from 'vue'
import { DesignName, ScrollbarWidthRef } from '@dxtmisha/functional'

import { ScrollSticky, type ScrollStickyConstructors } from '../ScrollSticky'
import { ScrollStickyScroll } from '../ScrollStickyScroll'
import { defaultsScrollSticky, type ScrollStickyProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

/**
 * Mounts a minimal host component instantiating ScrollSticky and registers automatic unmount cleanup.
 *
 * Монтирует минимальный хост-компонент с экземпляром ScrollSticky и регистрирует автоматическую очистку.
 * @param props reactive or plain component properties / реактивные или обычные свойства компонента
 * @param constructors optional dependency overrides / необязательные переопределения зависимостей
 * @param trigger optional reactive ref rendered in DOM to trigger onUpdated / необязательная реактивная ссылка для вызова onUpdated
 * @returns mounted ScrollSticky instance and unmount helper / экземпляр ScrollSticky и функция размонтирования
 */
function mountScrollSticky(
  props: ScrollStickyProps = { ...defaultsScrollSticky },
  constructors?: Partial<ScrollStickyConstructors>,
  trigger?: { value: number }
): {
  instance: ScrollSticky
  unmount: () => void
} {
  let instance!: ScrollSticky

  const Host = defineComponent({
    setup() {
      const element = ref<HTMLDivElement | undefined>()
      const naming = new DesignName('d1.scrollSticky')
      instance = new ScrollSticky(props, element, naming, undefined, undefined, undefined, constructors)
      return () => h('div', { 'ref': element, 'data-trigger': trigger?.value })
    }
  })

  const container = document.createElement('div')
  const app = createApp(Host)
  app.mount(container)

  let isUnmounted = false
  const unmount = (): void => {
    if (!isUnmounted) {
      isUnmounted = true
      app.unmount()
    }
  }

  cleanups.push(unmount)

  return {
    instance,
    unmount
  }
}

describe('ScrollSticky (isolated class)', () => {
  it('skips creating scroll lifecycle helper when visible=false and creates it reactively when visible becomes true', async () => {
    const props = reactive<ScrollStickyProps>({ visible: false })
    const { instance } = mountScrollSticky(props)

    expectTypeOf(instance.scrollElement).toEqualTypeOf<ShallowRef<HTMLDivElement | undefined>>()
    expectTypeOf(instance.onResize).toEqualTypeOf<() => void>()

    expect(instance.hasInstance('scroll')).toBe(false)
    expect(instance.hasInstance('width')).toBe(false)

    instance.onResize()
    expect(instance.hasInstance('scroll')).toBe(false)

    props.visible = true
    await nextTick()
    expect(instance.hasInstance('scroll')).toBe(true)
  })

  it('supports DI overrides for scroll and width constructors', () => {
    const resizeSpy = vi.fn()

    /** Custom scrollbar width dependency for DI verification / Пользовательская зависимость ширины скроллбара для проверки DI */
    class CustomWidth extends ScrollbarWidthRef {}
    /** Custom scroll coordinator for DI verification / Пользовательский координатор прокрутки для проверки DI */
    class CustomScroll extends ScrollStickyScroll {
      override readonly onResize = resizeSpy
    }

    const { instance } = mountScrollSticky(
      { visible: true },
      { scroll: CustomScroll, width: CustomWidth }
    )

    expect(instance.i('scroll')).toBeInstanceOf(CustomScroll)
    expect(instance.i('width')).toBeInstanceOf(CustomWidth)
    expectTypeOf(instance.i('scroll')).toEqualTypeOf<ScrollStickyScroll>()
    expectTypeOf(instance.i('width')).toEqualTypeOf<ScrollbarWidthRef>()

    instance.onResize()
    expect(resizeSpy).toHaveBeenCalled()
  })

  it('triggers onResize after nextTick when the host component updates', async () => {
    const resizeSpy = vi.fn()
    const trigger = ref(0)

    /** Observable scroll coordinator for onUpdated verification / Наблюдаемый координатор прокрутки для проверки onUpdated */
    class CustomScroll extends ScrollStickyScroll {
      override readonly onResize = resizeSpy
    }

    mountScrollSticky({ visible: true }, { scroll: CustomScroll }, trigger)
    resizeSpy.mockClear()

    trigger.value = 1
    await nextTick()
    await nextTick()

    expect(resizeSpy).toHaveBeenCalledTimes(1)
  })

  it('skips deferred onResize from onUpdated when the component unmounts before nextTick resolves', async () => {
    const resizeSpy = vi.fn()
    const trigger = ref(0)

    /** Observable scroll coordinator for post-unmount guard verification / Наблюдаемый координатор прокрутки для проверки защиты после размонтирования */
    class CustomScroll extends ScrollStickyScroll {
      override readonly onResize = resizeSpy
    }

    const { unmount } = mountScrollSticky({ visible: true }, { scroll: CustomScroll }, trigger)
    resizeSpy.mockClear()

    trigger.value = 1
    await nextTick()
    unmount()
    await nextTick()

    expect(resizeSpy).not.toHaveBeenCalled()
  })

  it('works safely inside a standalone effectScope without a Vue component instance', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const scope = effectScope()
    let instance!: ScrollSticky

    try {
      scope.run(() => {
        instance = new ScrollSticky(
          { visible: true },
          ref<HTMLDivElement | undefined>(),
          new DesignName('d1.scrollSticky')
        )
      })

      expect(instance.scrollElement.value).toBeUndefined()
      expect(() => instance.onResize()).not.toThrow()
      expect(warnSpy).not.toHaveBeenCalled()
    } finally {
      scope.stop()
    }
  })

  it('isolates reactive state and dependency instances across separate ScrollSticky instances', () => {
    const { instance: firstInstance } = mountScrollSticky({ visible: true })
    const { instance: secondInstance } = mountScrollSticky({ visible: false })

    const firstElement = document.createElement('div')
    firstInstance.scrollElement.value = firstElement

    expect(firstInstance.hasInstance('scroll')).toBe(true)
    expect(secondInstance.hasInstance('scroll')).toBe(false)
    expect(secondInstance.scrollElement.value).toBeUndefined()
    expect(firstInstance.scrollElement.value).toBe(firstElement)
  })
})
