// @vitest-environment jsdom
import { afterEach, assert, describe, expect, it, vi } from 'vitest'
import { createApp, createSSRApp, defineComponent, h, isVNode, nextTick, onUnmounted, ref, shallowRef, type App, type Ref, type Slots, type StyleValue, type VNode } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { DesignConstructorAbstract } from '../DesignConstructorAbstract'
import { DesignLogicAbstract } from '../DesignLogicAbstract'
import type { ConstrClass, ConstrClasses, ConstrItem, ConstrOptions, ConstrStyles } from '../../../types/constructorTypes'

/** Slot fixture properties / Свойства тестового компонента со слотами */
interface SlotProps {
  value?: string
}

/**
 * Design fixture exposing slot rendering inside a real Vue render context.
 *
 * Тестовый дизайн, открывающий рендеринг слотов в настоящем контексте рендеринга Vue.
 */
class SlotDesign extends DesignConstructorAbstract<
  HTMLElement,
  Record<string, object>,
  Record<string, never>,
  Record<string, never>,
  Slots,
  ConstrClasses,
  SlotProps
> {
  /**
   * Initializes the slot fixture.
   *
   * Инициализирует тестовый дизайн со слотами.
   * @param props reactive component properties / реактивные свойства компонента
   * @param options design configuration / конфигурация дизайна
   */
  constructor(
    props: Readonly<SlotProps> = {},
    options?: ConstrOptions<Record<string, object>, Record<string, never>, SlotProps>
  ) {
    super('d1.slot-test', props, options)
  }

  /**
   * Renders a named slot for contract assertions during rendering.
   *
   * Рендерит именованный слот для проверки контракта во время рендеринга.
   * @param name slot name / имя слота
   * @param children optional child accumulator / необязательный массив дочерних элементов
   * @param props slot properties / свойства слота
   * @returns slot fragment or undefined / фрагмент слота или undefined
   */
  getSlot(name: string, children?: VNode[], props?: ConstrItem): VNode | undefined {
    return this.initSlot(name, children, props)
  }

  /**
   * Returns the fixture classes.
   *
   * Возвращает классы тестового компонента.
   * @returns class map / карта классов
   */
  protected override initClasses(): Partial<ConstrClasses> {
    return { main: {} }
  }

  /**
   * Renders adjacent named slots using the same accumulator as FormDesign.
   *
   * Рендерит соседние именованные слоты через такой же массив, как FormDesign.
   * @returns fixture root / корень тестового компонента
   */
  protected override initRender(): VNode {
    const children: VNode[] = []
    this.initSlot('header', children)
    this.initSlot('default', children, { value: this.props.value })
    this.initSlot('footer', children)
    return h('main', { ref: this.element }, children)
  }
}

/**
 * Applies computed styles to a nested element to exclude automatic attribute inheritance.
 *
 * Применяет вычисленные стили к вложенному элементу, исключая автоматическое наследование атрибутов.
 */
class StyleDesign extends SlotDesign {
  /**
   * Returns styles from the design logic.
   *
   * Возвращает стили логики дизайна.
   * @returns logic styles / стили логики
   */
  protected override initStyles(): ConstrStyles {
    return { color: 'red', padding: '1px', display: 'block' }
  }

  /**
   * Renders computed styles inside a separate root wrapper.
   *
   * Рендерит вычисленные стили внутри отдельной корневой обёртки.
   * @returns fixture root / корень тестового компонента
   */
  protected override initRender(): VNode {
    return h('main', [h('span', { style: this.styles?.value })])
  }
}

/**
 * Applies merged classes to a nested element without automatic attribute inheritance.
 *
 * Применяет объединённые классы к вложенному элементу без автоматического наследования атрибутов.
 */
class ClassDesign extends SlotDesign {
  /**
   * Returns root and sub-element classes from the design logic.
   *
   * Возвращает классы корня и подэлементов из логики дизайна.
   * @returns class map / карта классов
   */
  protected override initClasses(): Partial<ConstrClasses> {
    return {
      main: ['base', { active: true, inactive: false }],
      label: 'base-label',
      content: 'base-content'
    }
  }

  /**
   * Renders root and sub-element classes inside a separate wrapper.
   *
   * Рендерит классы корня и подэлементов внутри отдельной обёртки.
   * @returns fixture root / корень тестового компонента
   */
  protected override initRender(): VNode {
    return h('main', [
      h('span', { ...this.getAttrs(), class: this.classes?.value.main }, [
        h('b', this.getKeyClass('label'), 'label'),
        h('i', this.getKeyClass('content'), 'content')
      ])
    ])
  }
}

/** Mounted application cleanup callbacks / Обработчики очистки смонтированных приложений */
const applications: App[] = []

/**
 * Mounts and tracks a Vue application for cleanup.
 *
 * Монтирует приложение Vue и регистрирует его для очистки.
 * @param application application instance / экземпляр приложения
 * @returns application container / контейнер приложения
 */
function mountApplication(application: App): HTMLDivElement {
  const container = document.createElement('div')
  applications.push(application)
  application.mount(container)
  return container
}

afterEach(() => {
  applications.splice(0).forEach(application => application.unmount())
})

describe('DesignConstructorAbstract external styles', () => {
  it.each<{ name: string, initial: StyleValue, updated: StyleValue }>([
    {
      name: 'object',
      initial: { 'color': 'green', '--external-style': 'first' },
      updated: { 'color': 'blue', 'padding': '4px', '--external-style': 'second' }
    },
    {
      name: 'string',
      initial: 'color: green; --external-style: first',
      updated: 'color: blue; padding: 4px; --external-style: second'
    },
    {
      name: 'nested array',
      initial: [{ color: 'green' }, ['--external-style: first']],
      updated: [{ color: 'blue' }, ['padding: 4px; --external-style: second']]
    }
  ])('merges, updates and removes external $name styles after logic and token styles', async ({ initial, updated }) => {
    const externalStyle = shallowRef<StyleValue>(initial)
    const stylesToken = shallowRef<ConstrStyles>({ color: 'orange', padding: '2px' })
    const host = defineComponent({
      inheritAttrs: false,
      setup() {
        return new StyleDesign({}, { styles: stylesToken }).render()
      }
    })
    const container = mountApplication(createApp({
      setup: () => () => h(host, { style: externalStyle.value })
    }))
    const element = container.querySelector('span')
    if (!element) throw new Error('The styled fixture element was not mounted')

    expect(element.style.color).toBe('green')
    expect(element.style.padding).toBe('2px')
    expect(element.style.display).toBe('block')
    expect(element.style.getPropertyValue('--external-style')).toBe('first')

    externalStyle.value = updated
    await nextTick()
    expect(element.style.color).toBe('blue')
    expect(element.style.padding).toBe('4px')
    expect(element.style.getPropertyValue('--external-style')).toBe('second')

    externalStyle.value = undefined
    await nextTick()
    expect(element.style.color).toBe('orange')
    expect(element.style.padding).toBe('2px')
    expect(element.style.display).toBe('block')
    expect(element.style.getPropertyValue('--external-style')).toBe('')
  })
})

describe('DesignConstructorAbstract external classes', () => {
  describe.each(['omitted options', 'empty options', 'token classes'] as const)('%s', (configuration) => {
    it.each<{ name: string, initial: ConstrClass, updated: ConstrClass }>([
      { name: 'string', initial: 'first shared', updated: 'second shared' },
      {
        name: 'object',
        initial: { first: true, shared: true, ignored: false },
        updated: { first: false, second: true, shared: true }
      },
      {
        name: 'nested array',
        initial: ['first', ['shared', { ignored: false }]],
        updated: [['second'], { shared: true, first: false }]
      }
    ])('merges, updates and removes $name classes with inheritAttrs disabled', async ({ initial, updated }) => {
      const externalClass = shallowRef<ConstrClass | undefined>(initial)
      const classesToken = shallowRef<ConstrClasses>({
        main: ['token', { 'token-active': true, 'token-inactive': false }],
        label: 'token-label'
      })
      const options = configuration === 'omitted options'
        ? undefined
        : configuration === 'empty options' ? {} : { classes: classesToken }
      const host = defineComponent({
        inheritAttrs: false,
        setup() {
          return new ClassDesign({}, options).render()
        }
      })
      const container = mountApplication(createApp({
        setup: () => () => h(host, { class: externalClass.value, title: 'retained' })
      }))
      const element = container.querySelector('span')
      if (!element) throw new Error('The class fixture element was not mounted')
      const expectedClasses = configuration === 'token classes'
        ? ['base', 'active', 'token', 'token-active']
        : ['base', 'active']

      expect(Array.from(element.classList)).toEqual([...expectedClasses, 'first', 'shared'])
      expect(container.querySelector('main')?.className).toBe('')
      expect(element.title).toBe('retained')
      expect(element.querySelector('b')?.className)
        .toBe(configuration === 'token classes' ? 'token-label' : 'base-label')
      expect(element.querySelector('i')?.className).toBe('base-content')

      externalClass.value = updated
      await nextTick()

      expect(Array.from(element.classList)).toEqual([...expectedClasses, 'second', 'shared'])

      externalClass.value = undefined
      await nextTick()

      expect(Array.from(element.classList)).toEqual(expectedClasses)
      expect(element.title).toBe('retained')
    })
  })

  it('updates token classes while preserving logic and external classes', async () => {
    const classesToken = shallowRef<ConstrClasses>({ main: 'token-first', label: 'token-label' })
    const host = defineComponent({
      inheritAttrs: false,
      setup() {
        return new ClassDesign({}, { classes: classesToken }).render()
      }
    })
    const container = mountApplication(createApp({
      setup: () => () => h(host, { class: 'external' })
    }))
    const element = container.querySelector('span')
    if (!element) throw new Error('The class fixture element was not mounted')
    expect(Array.from(element.classList)).toEqual(['base', 'active', 'token-first', 'external'])
    expect(element.querySelector('b')?.className).toBe('token-label')

    classesToken.value = { main: { 'token-second': true }, label: 'next-label' }
    await nextTick()

    expect(Array.from(element.classList)).toEqual(['base', 'active', 'token-second', 'external'])
    expect(element.querySelector('b')?.className).toBe('next-label')
    expect(element.querySelector('i')?.className).toBe('base-content')
  })

  it('includes external classes during server rendering without options', async () => {
    const host = defineComponent({
      inheritAttrs: false,
      setup() {
        return new ClassDesign().render()
      }
    })
    const markup = await renderToString(createSSRApp({
      setup: () => () => h(host, { class: ['server', { external: true }] })
    }))

    expect(markup).toContain('<span class="base active server external">')
    expect(markup).toContain('<b class="base-label">label</b>')
    expect(markup).toContain('<i class="base-content">content</i>')
  })

  it('does not duplicate external classes when host uses inheritAttrs: false and returns design.render() directly', async () => {
    class RootClassDesign extends SlotDesign {
      protected override initClasses(): Partial<ConstrClasses> {
        return { main: 'd1-icon' }
      }

      protected override initRender(): VNode {
        return h('span', { ...this.getAttrs(), class: this.classes?.value.main }, 'icon')
      }
    }

    const host = defineComponent({
      inheritAttrs: false,
      setup() {
        return new RootClassDesign().render()
      }
    })
    const markup = await renderToString(createSSRApp({
      setup: () => () => h(host, { id: 'icon-1', class: 'd1-palette--red' })
    }))

    expect(markup).toBe('<span id="icon-1" class="d1-icon d1-palette--red">icon</span>')
  })
})

describe('DesignConstructorAbstract slot rendering', () => {
  it('returns one VNode for every slot group while preserving all child nodes and their order', () => {
    const host = defineComponent({
      setup() {
        const design = new SlotDesign()
        return (): VNode => {
          const children = [h('span', 'before')]
          const slot = design.getSlot('default', children)
          expect(isVNode(slot)).toBe(true)
          expect(children).toHaveLength(2)
          expect(children[1]).toBe(slot)
          children.push(h('span', 'after'))
          return h('main', children)
        }
      }
    })
    const container = mountApplication(createApp({
      setup: () => () => h(host, {}, { default: () => [h('b', 'first'), h('i', 'second')] })
    }))

    expect(Array.from(container.querySelector('main')?.children ?? [], element => element.textContent))
      .toEqual(['before', 'first', 'second', 'after'])
  })

  it('returns undefined and leaves accumulated children unchanged when a slot is absent', () => {
    const container = mountApplication(createApp({
      setup() {
        const design = new SlotDesign()
        return (): VNode => {
          const child = h('span', 'retained')
          const children = [child]
          expect(design.getSlot('missing', children)).toBeUndefined()
          expect(design.getSlot('missing')).toBeUndefined()
          expect(children).toEqual([child])
          return h('main', children)
        }
      }
    }))

    expect(container.textContent).toBe('retained')
  })

  it('handles empty slot content without removing adjacent slots', () => {
    const host = defineComponent({
      setup() {
        return new SlotDesign().render()
      }
    })
    const container = mountApplication(createApp({
      setup: () => () => h(host, {}, {
        header: () => [h('b', 'header')],
        default: () => [],
        footer: () => [h('i', 'footer')]
      })
    }))

    expect(container.textContent).toBe('headerfooter')
  })

  it('passes default and scoped slot properties and updates reactive values', async () => {
    const value = ref('first')
    const header = vi.fn(() => [h('b', 'header')])
    const body = vi.fn((props: SlotProps) => [h('span', props.value)])
    const host = defineComponent({
      props: { value: String },
      setup(props) {
        return new SlotDesign(props).render()
      }
    })
    const container = mountApplication(createApp({
      setup: () => () => h(host, { value: value.value }, { header, default: body })
    }))

    expect(header).toHaveBeenCalledWith({})
    expect(body).toHaveBeenCalledWith({ value: 'first' })
    value.value = 'second'
    await nextTick()
    expect(body).toHaveBeenLastCalledWith({ value: 'second' })
    expect(container.querySelector('span')?.textContent).toBe('second')
  })

  it('updates slots while preserving child instances and local state', async () => {
    const showHeader = ref(false)
    const initialized = vi.fn()
    const unmounted = vi.fn()
    const statefulChild = defineComponent({
      setup() {
        const value = ref('unsaved')
        initialized()
        onUnmounted(unmounted)
        return (): VNode => h('input', {
          value: value.value,
          onInput: (event: Event): void => {
            const target = event.target
            if (target instanceof HTMLInputElement) value.value = target.value
          }
        })
      }
    })
    const host = defineComponent({
      setup() {
        return new SlotDesign().render()
      }
    })
    const container = mountApplication(createApp({
      setup: () => () => h(host, {}, {
        ...(showHeader.value ? { header: () => [h('b', 'header')] } : {}),
        default: () => [h(statefulChild)],
        footer: () => [h('i', 'footer')]
      })
    }))
    const input = container.querySelector('input')
    expect(input).not.toBeNull()
    if (!input) throw new Error('The stateful slot input was not mounted')
    input.value = 'edited'
    input.dispatchEvent(new Event('input'))
    await nextTick()

    for (const visible of [true, false, true]) {
      showHeader.value = visible
      await nextTick()
      expect(Boolean(container.querySelector('b'))).toBe(visible)
      expect(container.querySelector('input')).toBe(input)
      expect(input.value).toBe('edited')
      expect(container.querySelector('i')?.textContent).toBe('footer')
    }

    expect(initialized).toHaveBeenCalledTimes(1)
    expect(unmounted).not.toHaveBeenCalled()
  })

  it('updates when a slot function changes under the same name', async () => {
    const replacement = ref(false)
    const first = (): VNode[] => [h('span', 'first')]
    const second = (): VNode[] => [h('span', 'second')]
    const host = defineComponent({
      setup() {
        return new SlotDesign().render()
      }
    })
    const container = mountApplication(createApp({
      setup: () => () => h(host, {}, { default: replacement.value ? second : first })
    }))

    expect(container.textContent).toBe('first')
    replacement.value = true
    await nextTick()
    expect(container.textContent).toBe('second')
  })

  it('does not rerender when unrelated parent state updates with unchanged compiled slots', async () => {
    const unrelated = ref(false)
    const rendered = vi.fn(() => 'stable')
    const host = defineComponent({
      setup() {
        return new SlotDesign().render()
      }
    })
    const container = mountApplication(createApp({
      components: { SlotHost: host },
      setup: () => ({ unrelated, rendered }),
      template: '<div><p>{{ unrelated }}</p><SlotHost><span>{{ rendered() }}</span></SlotHost></div>'
    }))

    expect(rendered).toHaveBeenCalledTimes(1)

    for (const value of [true, false, true]) {
      unrelated.value = value
      await nextTick()
      expect(container.querySelector('main')?.textContent).toBe('stable')
    }

    expect(rendered).toHaveBeenCalledTimes(1)
  })

  it('renders compiled scoped slot groups during server rendering', async () => {
    const host = defineComponent({
      props: { value: String },
      setup(props) {
        return new SlotDesign(props).render()
      }
    })
    const markup = await renderToString(createSSRApp({
      components: { SlotHost: host },
      template: '<SlotHost value="server"><template #header><b>header</b></template><template #default="{ value }"><span>{{ value }}</span><i>tail</i></template></SlotHost>'
    }))

    expect(markup).toContain('<b>header</b>')
    expect(markup).toContain('<span>server</span><i>tail</i>')
    expect(markup.indexOf('<b>')).toBeLessThan(markup.indexOf('<span>'))
  })
})

/** Exposed test state / Экспортируемое тестовое состояние */
export interface ExposedState {
  /** Reactive test value / Реактивное тестовое значение */
  value: Ref<number>
}

/**
 * Concrete constructor for testing the public expose contract.
 *
 * Конкретный конструктор для проверки публичного контракта expose.
 */
class ExposeDesign extends DesignConstructorAbstract<HTMLElement, {}, {}, ExposedState, {}, { main: string }, {}> {
  /** Reactive exposed value / Экспортируемое реактивное значение */
  readonly value = ref(0)

  /**
   * Initializes the expose fixture during component setup.
   *
   * Инициализирует тестовый конструктор во время setup компонента.
   */
  constructor() {
    super('d1.expose', {})
  }

  /**
   * Returns the exposed ref without unwrapping it.
   *
   * Возвращает экспортируемую ссылку без распаковки.
   * @returns exposed state / экспортируемое состояние
   */
  protected override initExpose(): ExposedState {
    return { value: this.value }
  }

  /**
   * Returns the root class.
   *
   * Возвращает класс корня.
   * @returns root class map / карта классов корня
   */
  protected initClasses(): { main: string } {
    return { main: 'd1-expose' }
  }

  /**
   * Renders the element assigned to the exposed root ref.
   *
   * Рендерит элемент, присваиваемый экспортируемой ссылке корня.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    return h('main', { ref: this.element })
  }
}

describe('DesignConstructorAbstract public state', () => {
  it('exposes only the root ref and merges option and external styles by default', () => {
    class DefaultDesign extends SlotDesign {
      protected override initRender(): VNode {
        return h('main', this.getRootBindings())
      }
    }

    let design: DefaultDesign | undefined
    const container = mountApplication(createApp({
      inheritAttrs: false,
      setup() {
        design = new DefaultDesign({}, {
          styles: shallowRef<ConstrStyles>({ padding: '4px', color: 'red' })
        })
        return design.render()
      }
    }, { style: { color: 'blue' } }))

    assert(design)
    const root = container.querySelector('main')
    assert(root)
    expect(Object.keys(design.expose())).toEqual(['elementHtml'])
    expect(design.expose().elementHtml?.value).toBe(root)
    expect(root.style.padding).toBe('4px')
    expect(root.style.color).toBe('blue')
  })

  it('passes the design context to replacement logic and omits the root ref on request', () => {
    class Logic extends DesignLogicAbstract<HTMLElement, Record<string, object>, Record<string, never>, Slots, SlotProps> {
      protected readonly constructorItems = {}

      get content(): VNode[] | undefined {
        return this.slots?.default?.({ value: this.props.value })
      }
    }

    class Replacement extends Logic {
      override get content(): VNode[] {
        return [h('strong', this.naming.getName()), ...(super.content ?? [])]
      }
    }

    class HostDesign extends SlotDesign {
      private readonly logic: Logic

      constructor(ItemConstructor: typeof Logic, private readonly includeRef: boolean) {
        super({ value: 'scoped' })
        this.logic = this.createLogic(ItemConstructor)
      }

      protected override initRender(): VNode {
        const bindings = this.getRootBindings(this.includeRef)
        expect(Object.hasOwn(bindings, 'ref')).toBe(this.includeRef)
        return h('main', bindings, this.logic.content)
      }
    }

    const host = defineComponent({
      setup() {
        const first = new HostDesign(Replacement, true)
        const second = new HostDesign(Logic, false)
        return () => [first.render()(), second.render()()]
      }
    })
    const container = mountApplication(createApp({
      setup: () => () => h(host, {}, { default: (props: SlotProps) => h('span', props.value) })
    }))
    expect(container.querySelector('strong')?.textContent).toBe('d1-slotTest')
    expect(Array.from(container.querySelectorAll('span'), element => element.textContent))
      .toEqual(['scoped', 'scoped'])
  })

  it('exposes custom refs and the actual root element while retaining naming identity', () => {
    let design: ExposeDesign | undefined
    const container = mountApplication(createApp({
      setup() {
        design = new ExposeDesign()
        return design.render()
      }
    }))
    assert(design)
    const exposed = design.expose()
    assert(exposed.elementHtml)
    expect(exposed.elementHtml.value).toBe(container.querySelector('main'))
    expect(exposed.value).toBe(design.value)
    design.value.value = 42
    expect(exposed.value.value).toBe(42)
    expect(design.expose().elementHtml).toBe(exposed.elementHtml)
    expect(design.getNaming()).toBe(design.getNaming())
    expect(design.getNaming().getName()).toBe('d1-expose')
  })

  it('strips only class and style attrs while preserving zero and false attribute values', () => {
    let design: ExposeDesign | undefined
    mountApplication(createApp({
      inheritAttrs: false,
      setup() {
        design = new ExposeDesign()
        return design.render()
      }
    }, { 'id': 'fixture', 'class': 'external', 'style': 'color:red', 'data-zero': 0, 'data-active': false }))
    assert(design)
    expect(design.getAttrs()).toEqual({ 'id': 'fixture', 'data-zero': 0, 'data-active': false })
  })

  it('initializes DesignComponents registry when non-empty components option is provided and skips when empty', () => {
    class ComponentHostDesign extends DesignConstructorAbstract {
      constructor(options?: ConstrOptions<{ button?: object }, ConstrItem, { button?: { type?: string } }>) {
        super('d1.host', {}, options)
      }

      getComponents() {
        return this.components
      }

      protected initClasses(): Partial<ConstrClasses> {
        return { main: 'd1-host' }
      }

      protected initRender(): VNode {
        return h('div', { ref: this.element }, this.components?.render('button'))
      }
    }

    let withComponents: ComponentHostDesign | undefined
    let withoutComponents: ComponentHostDesign | undefined

    const container = mountApplication(createApp({
      setup() {
        withComponents = new ComponentHostDesign({
          components: { button: { render: () => h('button', 'child') } },
          compMod: { button: { type: 'button' } }
        })
        withoutComponents = new ComponentHostDesign({ components: {} })
        return withComponents.render()
      }
    }))

    assert(withComponents)
    assert(withoutComponents)
    expect(withComponents.getComponents()?.is('button')).toBe(true)
    expect(withoutComponents.getComponents()).toBeUndefined()
    expect(container.querySelector('button')?.getAttribute('type')).toBe('button')
    expect(container.querySelector('button')?.textContent).toBe('child')
  })
})
