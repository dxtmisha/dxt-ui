// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, type VNode, type VNodeChild } from 'vue'
import type { ConstrBind, ConstrExpose } from '@dxtmisha/functional'

import { DescriptionInclude } from '../../../classes/DescriptionInclude'
import { TextDescription } from '../TextDescription'
import { TextDescriptionDesign } from '../TextDescriptionDesign'
import type { TextDescriptionProps } from '../props'
import type {
  TextDescriptionClasses,
  TextDescriptionComponents,
  TextDescriptionExpose
} from '../types'

/** Mounted application cleanup callbacks / Обработчики очистки приложений */
const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

/**
 * Deterministic DescriptionInclude stub for isolating TextDescriptionDesign rendering.
 *
 * Детерминированная заглушка DescriptionInclude для изоляции рендеринга TextDescriptionDesign.
 */
class StubDescriptionInclude extends DescriptionInclude {
  /**
   * Renders a marker node forwarding merged design props.
   *
   * Рендерит узел-маркер с передачей объединённых свойств дизайна.
   * @param _slotsChildren ignored children / игнорируемые дочерние узлы
   * @param props merged props from design / объединённые свойства из дизайна
   * @returns rendered VNode list / список отрендеренных VNode
   */
  override render(_slotsChildren?: unknown, props: ConstrBind = {}): VNode[] {
    if (!this.is) {
      return []
    }

    return [
      h(
        'section',
        {
          ...props,
          'data-stub-description': String(this.getProps().description ?? 'slot')
        },
        String(this.getProps().description ?? 'slot')
      )
    ]
  }
}

/**
 * Stubbed TextDescription orchestrator injecting StubDescriptionInclude.
 *
 * Заглушка оркестратора TextDescription, внедряющая StubDescriptionInclude.
 */
class StubTextDescription extends TextDescription {
  constructor(...args: ConstructorParameters<typeof TextDescription>) {
    super(
      args[0],
      args[1],
      args[2],
      args[3],
      args[4],
      args[5],
      { description: StubDescriptionInclude },
      args[7]
    )
  }
}

/** Isolated design fixture / Изолированная фикстура дизайна */
interface DesignFixture {
  /** Host container element / Элемент контейнера */
  container: HTMLDivElement
  /** Exposed API / Публичный API */
  exposed: ConstrExpose<HTMLDivElement, TextDescriptionExpose>
  /** Resolved description subclass from initClasses / Разрешённый подкласс description из initClasses */
  descriptionSubClass?: string
}

/**
 * Mounts TextDescriptionDesign with an injected logic orchestrator and token bindings.
 *
 * Монтирует TextDescriptionDesign с внедрённым оркестратором логики и привязками токенов.
 * @param props reactive properties / реактивные свойства
 * @param slot optional description slot renderer / необязательный рендерер слота описания
 * @returns mounted design fixture / смонтированная фикстура дизайна
 */
function mountDesign(
  props: TextDescriptionProps,
  slot?: () => VNodeChild
): DesignFixture {
  let exposed!: ConstrExpose<HTMLDivElement, TextDescriptionExpose>
  let descriptionSubClass: string | undefined

  const Component = defineComponent({
    inheritAttrs: false,
    setup() {
      const design = new TextDescriptionDesign<
        TextDescriptionComponents,
        TextDescriptionExpose,
        TextDescriptionClasses,
        TextDescriptionProps
      >(
        'd1.textDescription',
        props,
        {
          classes: computed(() => ({ main: { 'token-class': true } })),
          styles: computed(() => ({ '--test-color': props.description ? 'blue' : 'gray' }))
        },
        StubTextDescription
      )

      exposed = design.expose()
      descriptionSubClass = design.getKeyClass('description').class

      return design.render()
    }
  })

  const container = document.createElement('div')
  const app = createApp({
    setup() {
      return () => h(
        Component,
        {
          id: 'design-description',
          role: 'note',
          class: 'caller-class',
          style: { marginTop: '4px' }
        },
        slot ? { description: slot } : undefined
      )
    }
  })
  app.mount(container)
  cleanups.push(() => app.unmount())

  return { container, exposed, descriptionSubClass }
}

describe('TextDescriptionDesign (isolated design class)', () => {
  it('composes injected logic output with token and caller classes, styles, attributes, and elementHtml ref', () => {
    const { container, exposed, descriptionSubClass } = mountDesign({ description: 'Hint text' })
    const root = container.firstElementChild as HTMLElement

    expect(descriptionSubClass).toBe('d1-textDescription__description')
    expect(root.tagName).toBe('SECTION')
    expect(root.id).toBe('design-description')
    expect(root.getAttribute('role')).toBe('note')
    expect(root.getAttribute('data-stub-description')).toBe('Hint text')
    expect(root.classList.contains('token-class')).toBe(true)
    expect(root.classList.contains('caller-class')).toBe(true)
    expect(root.style.getPropertyValue('--test-color')).toBe('blue')
    expect(root.style.marginTop).toBe('4px')
    expect(exposed.elementHtml?.value).toBe(root)
  })

  it('returns empty output when description and slot are absent and mounts reactively once populated', async () => {
    const props = reactive<TextDescriptionProps>({ description: '' })
    const { container, exposed } = mountDesign(props)

    expect(container.firstElementChild).toBeNull()
    expect(exposed.elementHtml?.value).toBeUndefined()

    props.description = 'Loaded description'
    await nextTick()

    const root = container.firstElementChild as HTMLElement
    expect(root).not.toBeNull()
    expect(root.getAttribute('data-stub-description')).toBe('Loaded description')
    expect(root.style.getPropertyValue('--test-color')).toBe('blue')
    expect(exposed.elementHtml?.value).toBe(root)
  })

  it('renders when only description slot is provided', () => {
    const { container } = mountDesign({}, () => h('span', 'Slot body'))
    const root = container.firstElementChild as HTMLElement

    expect(root).not.toBeNull()
    expect(root.getAttribute('data-stub-description')).toBe('slot')
  })

  it('uses the default TextDescription logic constructor when options and ItemConstructor are omitted', () => {
    let exposed!: ConstrExpose<HTMLDivElement, TextDescriptionExpose>

    const Component = defineComponent({
      setup() {
        const design = new TextDescriptionDesign<
          TextDescriptionComponents,
          TextDescriptionExpose,
          TextDescriptionClasses,
          TextDescriptionProps
        >(
          'd1.textDescription',
          reactive<TextDescriptionProps>({ description: 'Default logic', tag: 'p' })
        )

        exposed = design.expose()
        return design.render()
      }
    })

    const container = document.createElement('div')
    const app = createApp(Component)
    app.mount(container)
    cleanups.push(() => app.unmount())

    const root = container.firstElementChild as HTMLElement
    expect(root.tagName).toBe('P')
    expect(root.textContent).toBe('Default logic')
    expect(root.classList.contains('d1-textDescription__description')).toBe(true)
    expect(exposed.elementHtml?.value).toBe(root)
  })
})
