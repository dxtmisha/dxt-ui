// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Accordion, type AccordionConstructors } from '../Accordion'
import { AccordionDesign } from '../AccordionDesign'
import { AccordionHead } from '../AccordionHead'
import type {
  AccordionClasses,
  AccordionComponents,
  AccordionExpose,
  AccordionProps,
  AccordionSlots
} from '../index'

/** Active DOM and app cleanup callbacks / Колбэки очистки DOM и приложений */
const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
})

const CellMock = defineComponent({
  name: 'CellMock',
  inheritAttrs: false,
  props: {
    ariaDescribedby: String,
    ariaLabelledby: String,
    caption: [String, Number],
    class: [String, Array, Object],
    description: [String, Number],
    descriptionId: String,
    dynamic: Boolean,
    icon: [String, Object],
    iconTrailing: [String, Object],
    iconTurn: Boolean,
    label: [String, Number],
    labelId: String,
    onClick: Function,
    onKeydown: Function
  },
  setup(props, { attrs, slots }) {
    return () => h(
      'div',
      {
        ...attrs,
        'class': props.class,
        'aria-labelledby': props.labelId ?? props.ariaLabelledby,
        'aria-describedby': props.descriptionId ?? props.ariaDescribedby,
        'data-icon-turn': props.iconTurn ? 'true' : undefined,
        'onClick': props.onClick,
        'onKeydown': props.onKeydown
      },
      [
        slots.default ? slots.default() : props.label,
        slots.caption ? slots.caption() : props.caption,
        slots.description ? slots.description() : props.description,
        slots.trailing ? slots.trailing() : undefined,
        slots.body ? slots.body() : undefined
      ]
    )
  }
})

const MotionTransformMock = defineComponent({
  name: 'MotionTransformMock',
  inheritAttrs: false,
  props: {
    'aria-expanded': [Boolean, String],
    'adaptive': String,
    'ariaDescribedby': String,
    'ariaLabelledby': String,
    'autoClose': Boolean,
    'class': [String, Array, Object],
    'clickOpen': { type: Boolean, default: true },
    'dataDivider': [Boolean, String],
    'inDom': Boolean,
    'modelOpen': Boolean,
    'open': Boolean,
    'section': Boolean,
    'style': [Object, String, Array],
    'tag': String
  },
  emits: ['transform', 'transformLite'],
  setup(props, { attrs, emit, slots }) {
    const toggle = (event: Event) => {
      if (props.clickOpen !== false) {
        emit('transform', event, { type: 'head', open: !props.open })
      }
    }

    return () => h(
      props.tag ?? 'div',
      {
        ...attrs,
        'class': props.class,
        'style': props.style,
        'data-divider': props.dataDivider ? String(props.dataDivider) : undefined
      },
      [
        h(
          'div',
          {
            'class': 'd1-motionTransform__head',
            'id': 'mock-head-id',
            'role': props.clickOpen === false ? undefined : 'button',
            'tabindex': props.clickOpen === false ? undefined : 0,
            'aria-expanded': props.clickOpen === false ? undefined : (props.open ? 'true' : 'false'),
            'onClick': (event: MouseEvent) => toggle(event),
            'onKeydown': (event: KeyboardEvent) => {
              if (event.key === 'Enter') {
                toggle(event)
              }
            }
          },
          slots.head?.({
            isOpen: props.open,
            binds: {
              'id': 'mock-head-id',
              'aria-expanded': props.open ? 'true' : 'false'
            }
          })
        ),
        props.inDom || props.open
          ? slots.body?.({
              isOpen: props.open,
              binds: {
                'role': 'region',
                'aria-labelledby': props.ariaLabelledby,
                'aria-describedby': props.ariaDescribedby
              }
            })
          : undefined
      ]
    )
  }
})

const defaultComponents: AccordionComponents = {
  cell: CellMock,
  motionTransform: MotionTransformMock
}

/**
 * Mounts the complete unified Accordion component inside an active DOM container.
 *
 * Монтирует полный единый компонент Accordion внутри активного DOM-контейнера.
 * @param properties accordion properties / свойства аккордеона
 * @param slots accordion slots / слоты аккордеона
 * @param emitListener optional emit listener / опциональный слушатель событий
 * @returns mounted container and exposed API / смонтированный контейнер и экспортируемый API
 */
function mountAccordion(
  properties: AccordionProps = {},
  slots?: AccordionSlots,
  emitListener?: (event: string, ...args: unknown[]) => void
): { container: HTMLElement, exposed: AccordionExpose, props: AccordionProps } {
  const container = document.createElement('div')
  document.body.appendChild(container)
  cleanups.push(() => container.remove())

  const props = reactive<AccordionProps>({ ...properties })
  let exposed!: AccordionExpose

  const Component = defineComponent({
    setup(_props, { emit }) {
      const design = new AccordionDesign<
        AccordionComponents,
        AccordionExpose,
        AccordionClasses,
        AccordionProps
      >('d1.accordion', props, {
        components: defaultComponents,
        emits: (event: string, ...args: unknown[]) => {
          emit(event, ...args)
          emitListener?.(event, ...args)
        }
      })

      exposed = design.expose()
      return design.render()
    }
  })

  const Root = defineComponent({
    setup() {
      return () => h(Component, null, slots ? (slots as Record<string, unknown>) : undefined)
    }
  })

  const app = createApp(Root)
  app.mount(container)
  cleanups.push(() => app.unmount())

  return { container, exposed, props }
}

/**
 * Inspectable subclass of Accordion exposing internal lazy-instantiated instances.
 *
 * Проверяемый подкласс Accordion, предоставляющий доступ к внутренним лениво созданным экземплярам.
 */
class InspectableAccordion extends Accordion {
  /**
   * Returns internal instances map for lazy-evaluation verification.
   *
   * Возвращает внутреннюю карту экземпляров для проверки ленивой инициализации.
   * @returns instantiated constructors map / карта созданных экземпляров конструкторов
   */
  get instantiatedItems(): Partial<Record<keyof AccordionConstructors, unknown>> {
    return this.instances
  }
}

describe('Accordion (Unified Component)', () => {
  const naming = new DesignName('d1.accordion')

  describe('Component Rendering & DOM Structure', () => {
    it('should mount and render the complete component hierarchy with BEM classes', async () => {
      const { container, exposed } = mountAccordion({
        label: 'My Accordion Header',
        description: 'Header Description'
      })
      await nextTick()

      expect(container.querySelector('.d1-accordion__head')).not.toBeNull()
      expect(container.querySelector('.d1-accordion__body')).not.toBeNull()
      expect(container.textContent).toContain('My Accordion Header')
      expect(container.textContent).toContain('Header Description')

      expect(exposed).toBeDefined()
      expect(typeof exposed.getMotionTransformElement).toBe('function')
    })

    it('should generate all required subclasses in initClasses within component setup', () => {
      let classes!: Partial<AccordionClasses>

      const Component = defineComponent({
        setup() {
          const props: AccordionProps = reactive({})
          const design = new AccordionDesign<
            AccordionComponents,
            AccordionExpose,
            AccordionClasses,
            AccordionProps
          >('d1.accordion', props, {
            components: defaultComponents
          })

          classes = (design as unknown as { initClasses: () => Partial<AccordionClasses> }).initClasses()
          return () => null
        }
      })

      const container = document.createElement('div')
      const app = createApp(Component)
      app.mount(container)
      cleanups.push(() => {
        app.unmount()
        container.remove()
      })

      expect(classes.main).toBeDefined()
      expect(classes.head).toBe('d1-accordion__head')
      expect(classes.body).toBe('d1-accordion__body')
    })
  })

  describe('Properties, Open State & Reactivity', () => {
    it('should initialize closed by default (open: false) and keep single trigger id and aria-expanded on outer head', async () => {
      const { container } = mountAccordion({
        open: false,
        label: 'Closed Accordion'
      })
      await nextTick()

      const outerHead = container.querySelector('.d1-motionTransform__head')
      const innerHead = container.querySelector('.d1-accordion__head')
      expect(outerHead?.getAttribute('aria-expanded')).toBe('false')
      expect(innerHead?.getAttribute('id')).toBeNull()
      expect(innerHead?.getAttribute('aria-expanded')).toBeNull()
      expect(container.querySelectorAll('#mock-head-id')).toHaveLength(1)
      expect(innerHead?.getAttribute('data-icon-turn')).toBeNull()
    })

    it('should initialize open when open: true is passed in props', async () => {
      const { container } = mountAccordion({
        open: true,
        label: 'Open Accordion'
      })
      await nextTick()

      const outerHead = container.querySelector('.d1-motionTransform__head')
      const innerHead = container.querySelector('.d1-accordion__head')
      expect(outerHead?.getAttribute('aria-expanded')).toBe('true')
      expect(innerHead?.getAttribute('aria-expanded')).toBeNull()
      expect(innerHead?.getAttribute('data-icon-turn')).toBe('true')
    })

    it('should reactively synchronize open state when props.open changes', async () => {
      const { container, props } = mountAccordion({
        open: false,
        label: 'Toggle Accordion'
      })
      await nextTick()

      let outerHead = container.querySelector('.d1-motionTransform__head')
      expect(outerHead?.getAttribute('aria-expanded')).toBe('false')

      props.open = true
      await nextTick()

      outerHead = container.querySelector('.d1-motionTransform__head')
      expect(outerHead?.getAttribute('aria-expanded')).toBe('true')

      props.open = false
      await nextTick()

      outerHead = container.querySelector('.d1-motionTransform__head')
      expect(outerHead?.getAttribute('aria-expanded')).toBe('false')
    })

    it('should apply divider attribute when divider prop is set to true and omit when false', async () => {
      const { container, props } = mountAccordion({
        divider: true,
        label: 'Divider Accordion'
      })
      await nextTick()

      expect(container.querySelector('[data-divider="divider"]')).not.toBeNull()

      props.divider = false
      await nextTick()

      expect(container.querySelector('[data-divider]')).toBeNull()
    })
  })

  describe('User Interaction & Event Emission', () => {
    it('should emit click events once when the header is clicked or Enter is pressed', async () => {
      const emitSpy = vi.fn()
      const { container } = mountAccordion(
        {
          label: 'Interactive Accordion'
        },
        undefined,
        emitSpy
      )
      await nextTick()

      const head = container.querySelector('.d1-accordion__head') as HTMLElement
      expect(head).not.toBeNull()

      head.click()
      await nextTick()

      expect(emitSpy.mock.calls.filter(([name]) => name === 'click')).toHaveLength(1)
      expect(emitSpy.mock.calls.filter(([name]) => name === 'clickLite')).toHaveLength(1)

      emitSpy.mockClear()
      head.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
      await nextTick()

      expect(emitSpy).toHaveBeenCalledWith('click', expect.anything(), expect.anything())
      expect(emitSpy).toHaveBeenCalledWith('clickLite', expect.anything())
    })
  })

  describe('Slots Mapping & Content Projection', () => {
    it('should project default slot inside accordion body', async () => {
      const { container } = mountAccordion(
        {
          label: 'Slots Accordion'
        },
        {
          default: () => h('p', { class: 'custom-body-content' }, 'Injected Body Content')
        }
      )
      await nextTick()

      const bodyContent = container.querySelector('.custom-body-content')
      expect(bodyContent).not.toBeNull()
      expect(bodyContent?.textContent).toBe('Injected Body Content')
    })

    it('should project head slots (label, caption, description, trailing, body) to head cell', async () => {
      const { container } = mountAccordion(
        {},
        {
          label: () => h('span', { class: 'custom-label' }, 'Custom Label'),
          caption: () => h('span', { class: 'custom-caption' }, 'Custom Caption'),
          description: () => h('span', { class: 'custom-description' }, 'Custom Description'),
          trailing: () => h('span', { class: 'custom-trailing' }, 'Custom Trailing'),
          body: () => h('span', { class: 'custom-head-body' }, 'Custom Head Body')
        }
      )
      await nextTick()

      expect(container.querySelector('.custom-label')?.textContent).toBe('Custom Label')
      expect(container.querySelector('.custom-caption')?.textContent).toBe('Custom Caption')
      expect(container.querySelector('.custom-description')?.textContent).toBe('Custom Description')
      expect(container.querySelector('.custom-trailing')?.textContent).toBe('Custom Trailing')
      expect(container.querySelector('.custom-head-body')?.textContent).toBe('Custom Head Body')
    })
  })

  describe('Lazy Dependency Injection & Lifecycle Isolation', () => {
    it('should lazily instantiate all dependencies on demand via .i() within component lifecycle', () => {
      let accordion!: InspectableAccordion
      let event: unknown
      let head: unknown
      let model: unknown
      let motionTransform: unknown

      const Component = defineComponent({
        setup() {
          const element = ref<HTMLDivElement>()
          const props: AccordionProps = reactive({})
          accordion = new InspectableAccordion(
            props,
            element,
            naming
          )

          // Should not eagerly instantiate optional dependencies before access
          expect(accordion.instantiatedItems.event).toBeUndefined()
          expect(accordion.instantiatedItems.head).toBeUndefined()
          expect(accordion.instantiatedItems.motionTransform).toBeUndefined()
          expect(accordion.instantiatedItems.model).toBeDefined()

          event = accordion.i('event')
          head = accordion.i('head')
          model = accordion.i('model')
          motionTransform = accordion.i('motionTransform')

          return () => null
        }
      })

      const container = document.createElement('div')
      const app = createApp(Component)
      app.mount(container)
      cleanups.push(() => {
        app.unmount()
        container.remove()
      })

      expect(event).toBeDefined()
      expect(accordion.instantiatedItems.event).toBe(event)

      expect(head).toBeDefined()
      expect(accordion.instantiatedItems.head).toBe(head)

      expect(model).toBeDefined()
      expect(accordion.instantiatedItems.model).toBe(model)

      expect(motionTransform).toBeDefined()
      expect(accordion.instantiatedItems.motionTransform).toBe(motionTransform)
    })

    it('should provide accessibility identifiers on AccordionHead and bind them', () => {
      let accordion!: InspectableAccordion
      let head: AccordionHead

      const Component = defineComponent({
        setup() {
          const element = ref<HTMLDivElement>()
          const props: AccordionProps = reactive({
            label: 'Accessible Header',
            description: 'Accessible Description'
          })
          accordion = new InspectableAccordion(
            props,
            element,
            naming
          )
          head = accordion.i('head')
          return () => null
        }
      })

      const container = document.createElement('div')
      const app = createApp(Component)
      app.mount(container)
      cleanups.push(() => {
        app.unmount()
        container.remove()
      })

      expect(head!.labelId).toBeDefined()
      expect(head!.descriptionId).toBeDefined()
      expect(head!.labelId).not.toBe(head!.descriptionId)

      const binds = head!.binds
      expect(binds.labelId).toBe(head!.labelId)
      expect(binds.descriptionId).toBe(head!.descriptionId)
    })

    it('should support dependency injection override via constructors option', () => {
      class CustomHead extends AccordionHead {}
      let accordion!: InspectableAccordion
      let head: unknown

      const Component = defineComponent({
        setup() {
          const element = ref<HTMLDivElement>()
          const props: AccordionProps = reactive({})
          accordion = new InspectableAccordion(
            props,
            element,
            naming,
            undefined,
            undefined,
            undefined,
            { head: CustomHead }
          )
          head = accordion.i('head')
          return () => null
        }
      })

      const container = document.createElement('div')
      const app = createApp(Component)
      app.mount(container)
      cleanups.push(() => {
        app.unmount()
        container.remove()
      })

      expect(head).toBeInstanceOf(CustomHead)
    })

    it('should emit Question and Answer microdata when schema is enabled with label and answer slot', async () => {
      const { container, props } = mountAccordion(
        { label: 'What is DXT UI?' },
        { default: () => h('p', 'A modular Vue UI library.') }
      )
      await nextTick()

      expect(container.querySelector('[itemprop], [itemscope]')).toBeNull()

      props.schema = true
      await nextTick()

      const question = container.querySelector('[itemtype="https://schema.org/Question"]')
      expect(question?.getAttribute('itemprop')).toBe('mainEntity')
      expect(question?.getAttribute('itemscope')).toBe('')
      expect(question?.querySelector('meta[itemprop="name"]')?.getAttribute('content')).toBe('What is DXT UI?')

      const answer = question?.querySelector('[itemtype="https://schema.org/Answer"]')
      expect(answer?.getAttribute('itemprop')).toBe('acceptedAnswer')
      expect(answer?.querySelector('[itemprop="text"]')?.textContent).toBe('A modular Vue UI library.')

      props.cellAttrs = { isSkeleton: true }
      await nextTick()

      expect(container.querySelector('[itemprop], [itemscope]')).toBeNull()
    })

    it('should mark slotted label with itemprop name without rendering a duplicate meta tag', async () => {
      const { container } = mountAccordion(
        { schema: true },
        {
          label: () => 'Slotted question?',
          default: () => 'Slotted answer.'
        }
      )
      await nextTick()

      expect(container.querySelector('meta[itemprop="name"]')).toBeNull()
      expect(container.querySelector('[itemprop="name"]')?.textContent).toBe('Slotted question?')
      expect(container.querySelector('[itemprop="text"]')?.textContent).toBe('Slotted answer.')
    })

    it('should suppress microdata when answer slot or label is missing', async () => {
      const { container: withoutAnswer } = mountAccordion({
        label: 'No answer?',
        schema: true
      })
      const { container: withoutLabel } = mountAccordion(
        { schema: true },
        { default: () => 'Answer without question.' }
      )
      await nextTick()

      expect(withoutAnswer.querySelector('[itemprop], [itemscope]')).toBeNull()
      expect(withoutLabel.querySelector('[itemprop], [itemscope]')).toBeNull()
    })
  })
})
