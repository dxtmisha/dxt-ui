// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, type VNode, type VNodeChild } from 'vue'
import type { ConstrBind, ConstrExpose } from '@dxtmisha/functional'

import { LabelInclude } from '../../../classes/LabelInclude'
import { TextLabel } from '../TextLabel'
import { TextLabelDesign } from '../TextLabelDesign'
import type { TextLabelProps } from '../props'
import type {
  TextLabelClasses,
  TextLabelComponents,
  TextLabelExpose
} from '../types'

/** Mounted application cleanup callbacks / Обработчики очистки приложений */
const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

/**
 * Deterministic LabelInclude stub for isolating TextLabelDesign rendering.
 *
 * Детерминированная заглушка LabelInclude для изоляции рендеринга TextLabelDesign.
 */
class StubLabelInclude extends LabelInclude {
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
        'h3',
        {
          ...props,
          'data-stub-label': String(this.getProps().label ?? 'slot')
        },
        String(this.getProps().label ?? 'slot')
      )
    ]
  }
}

/**
 * Stubbed TextLabel orchestrator injecting StubLabelInclude.
 *
 * Заглушка оркестратора TextLabel, внедряющая StubLabelInclude.
 */
class StubTextLabel extends TextLabel {
  constructor(...args: ConstructorParameters<typeof TextLabel>) {
    super(
      args[0],
      args[1],
      args[2],
      args[3],
      args[4],
      args[5],
      { label: StubLabelInclude as unknown as typeof LabelInclude },
      args[7]
    )
  }
}

/** Isolated design fixture / Изолированная фикстура дизайна */
interface DesignFixture {
  /** Host container element / Элемент контейнера */
  container: HTMLDivElement
  /** Exposed API / Публичный API */
  exposed: ConstrExpose<HTMLDivElement, TextLabelExpose>
  /** Resolved label subclass from initClasses / Разрешённый подкласс label из initClasses */
  labelSubClass?: string
}

/**
 * Mounts TextLabelDesign with an injected logic orchestrator and token bindings.
 *
 * Монтирует TextLabelDesign с внедрённым оркестратором логики и привязками токенов.
 * @param props reactive properties / реактивные свойства
 * @param slot optional default slot renderer / необязательный рендерер слота по умолчанию
 * @returns mounted design fixture / смонтированная фикстура дизайна
 */
function mountDesign(
  props: TextLabelProps,
  slot?: () => VNodeChild
): DesignFixture {
  let exposed!: ConstrExpose<HTMLDivElement, TextLabelExpose>
  let labelSubClass: string | undefined

  const Component = defineComponent({
    inheritAttrs: false,
    setup() {
      const design = new TextLabelDesign<
        TextLabelComponents,
        TextLabelExpose,
        TextLabelClasses,
        TextLabelProps
      >(
        'd1.textLabel',
        props,
        {
          classes: computed(() => ({ main: { 'token-class': true } })),
          styles: computed(() => ({ '--test-weight': props.label ? '600' : '400' }))
        },
        StubTextLabel
      )

      exposed = design.expose()
      labelSubClass = design.getKeyClass('label').class

      return design.render()
    }
  })

  const container = document.createElement('div')
  const app = createApp({
    setup() {
      return () => h(
        Component,
        {
          'id': 'design-label',
          'aria-label': 'Heading label',
          'class': 'caller-class',
          'style': { marginBottom: '6px' }
        },
        slot ? { default: slot } : undefined
      )
    }
  })
  app.mount(container)
  cleanups.push(() => app.unmount())

  return { container, exposed, labelSubClass }
}

describe('TextLabelDesign (isolated design class)', () => {
  it('composes injected logic output with token and caller classes, styles, attributes, and elementHtml ref', () => {
    const { container, exposed, labelSubClass } = mountDesign({ label: 'Section title' })
    const root = container.firstElementChild as HTMLElement

    expect(labelSubClass).toBe('d1-textLabel__label')
    expect(root.tagName).toBe('H3')
    expect(root.id).toBe('design-label')
    expect(root.getAttribute('aria-label')).toBe('Heading label')
    expect(root.getAttribute('data-stub-label')).toBe('Section title')
    expect(root.classList.contains('token-class')).toBe(true)
    expect(root.classList.contains('caller-class')).toBe(true)
    expect(root.style.getPropertyValue('--test-weight')).toBe('600')
    expect(root.style.marginBottom).toBe('6px')
    expect(exposed.elementHtml?.value).toBe(root)
  })

  it('returns empty output when label and slot are absent and mounts reactively once populated', async () => {
    const props = reactive<TextLabelProps>({ label: '' })
    const { container, exposed } = mountDesign(props)

    expect(container.firstElementChild).toBeNull()
    expect(exposed.elementHtml?.value).toBeUndefined()

    props.label = 'Loaded title'
    await nextTick()

    const root = container.firstElementChild as HTMLElement
    expect(root).not.toBeNull()
    expect(root.getAttribute('data-stub-label')).toBe('Loaded title')
    expect(root.style.getPropertyValue('--test-weight')).toBe('600')
    expect(exposed.elementHtml?.value).toBe(root)
  })

  it('renders when only default slot is provided', () => {
    const { container } = mountDesign({}, () => h('strong', 'Slot heading'))
    const root = container.firstElementChild as HTMLElement

    expect(root).not.toBeNull()
    expect(root.getAttribute('data-stub-label')).toBe('slot')
  })

  it('uses the default TextLabel logic constructor when options and ItemConstructor are omitted', () => {
    let exposed!: ConstrExpose<HTMLDivElement, TextLabelExpose>

    const Component = defineComponent({
      setup() {
        const design = new TextLabelDesign<
          TextLabelComponents,
          TextLabelExpose,
          TextLabelClasses,
          TextLabelProps
        >(
          'd1.textLabel',
          reactive<TextLabelProps>({ label: 'Default logic', tag: 'h2' })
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
    expect(root.tagName).toBe('H2')
    expect(root.textContent).toBe('Default logic')
    expect(root.classList.contains('d1-textLabel__label')).toBe(true)
    expect(exposed.elementHtml?.value).toBe(root)
  })
})
