// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, effectScope, h, nextTick, reactive, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { AreaInclude } from '../../../classes/AreaInclude'
import { DescriptionInclude } from '../../../classes/DescriptionInclude'
import { getAreaValue } from '../../../functions/getAreaValue'
import { Section } from '../Section'
import { defaultsSection, type SectionProps } from '../props'
import type { SectionComponents, SectionSlots } from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

const MockHeader = defineComponent({
  name: 'MockHeader',
  setup() {
    return () => h('div')
  }
})

function createSection(
  props: SectionProps = { ...defaultsSection },
  slots?: SectionSlots,
  withHeaderComponent: boolean = true,
  constructors?: ConstructorParameters<typeof Section>[6]
): Section {
  let instance!: Section
  const components = withHeaderComponent
    ? new DesignComponents<SectionComponents, SectionProps>({ header: MockHeader })
    : undefined

  const Host = defineComponent({
    setup() {
      const element = ref<HTMLDivElement | undefined>(undefined)
      const naming = new DesignName('d1.section')
      instance = new Section(props, element, naming, components, slots, undefined, constructors)
      return () => h('section')
    }
  })

  const container = document.createElement('div')
  const app = createApp(Host)
  app.mount(container)
  cleanups.push(() => app.unmount())

  return instance
}

describe('Section (isolated class)', () => {
  describe('Standard functional requirements and defaults', () => {
    it('should default tag to section, area to section, and tagHeader to h2 via defaultsSection', () => {
      expect(defaultsSection).toEqual({
        area: 'section',
        tag: 'section',
        tagHeader: 'h2'
      })

      const props = reactive<SectionProps>({ ...defaultsSection })
      const instance = createSection(props)

      expect(instance.tag).toBe('section')

      props.tag = 'article'
      expect(instance.tag).toBe('article')

      props.tag = ''
      expect(instance.tag).toBe('div')

      props.tag = '   '
      expect(instance.tag).toBe('div')
    })

    it('should execute safely inside an isolated effectScope and dispose cleanly', () => {
      // Use a setup-free AreaInclude double to avoid Vue provide() warning outside component setup().
      class IsolatedArea {
        destroy(): void {}
      }

      const scope = effectScope()
      const props = reactive<SectionProps>({
        ...defaultsSection,
        headline: 'Scoped Headline',
        label: 'Scoped Label',
        description: 'Scoped Description'
      })

      let instance!: Section
      scope.run(() => {
        const element = ref<HTMLDivElement | undefined>(undefined)
        const naming = new DesignName('d1.section')
        const components = new DesignComponents<SectionComponents, SectionProps>({ header: MockHeader })
        instance = new Section(
          props,
          element,
          naming,
          components,
          undefined,
          undefined,
          { area: IsolatedArea as unknown as typeof AreaInclude }
        )

        expect(instance.tag).toBe('section')
        expect(instance.hasInstance('area')).toBe(true)
        expect(instance.hasInstance('header')).toBe(false)
        expect(instance.aria['aria-labelledby']).toBe(instance.labelId)
        expect(instance.aria['aria-describedby']).toBeTruthy()
      })

      scope.stop()
      expect(scope.active).toBe(false)
    })

    it('should encapsulate aria-labelledby and aria-describedby and propagate area context', async () => {
      const state = reactive<SectionProps>({
        ...defaultsSection,
        label: 'Billing Section',
        description: 'Manage invoices and cards'
      })
      const seenArea = ref<string | undefined>()

      const AreaProbe = defineComponent({
        setup() {
          return () => {
            seenArea.value = getAreaValue()
            return h('span', seenArea.value ?? '')
          }
        }
      })

      let instance!: Section
      const Host = defineComponent({
        setup() {
          const element = ref<HTMLDivElement | undefined>()
          const naming = new DesignName('d1.section')
          const components = new DesignComponents<SectionComponents, SectionProps>({ header: MockHeader })
          instance = new Section(state, element, naming, components)
          return () => h('section', [h(AreaProbe)])
        }
      })

      const container = document.createElement('div')
      const app = createApp(Host)
      app.mount(container)
      cleanups.push(() => app.unmount())

      expect(instance.hasInstance('area')).toBe(true)
      expect(seenArea.value).toBe('section')
      expect(instance.aria['aria-labelledby']).toBe(instance.labelId)
      expect(instance.aria['aria-describedby']).toBeTruthy()
      expect(instance.binds).toEqual(instance.aria)

      state.area = 'compact-section'
      state.labelId = 'custom-sec-label'
      state.descriptionId = 'custom-sec-desc'
      await nextTick()

      expect(seenArea.value).toBe('compact-section')
      expect(instance.aria['aria-labelledby']).toBe('custom-sec-label')
      expect(instance.aria['aria-describedby']).toBe('custom-sec-desc')
    })

    it('should resolve header label and id from headerAttrs and omit aria-labelledby without header component', () => {
      const props = reactive<SectionProps>({
        ...defaultsSection,
        headerAttrs: {
          label: 'Attrs Label',
          labelId: 'attrs-label-id'
        }
      })
      const instanceWithHeader = createSection(props, undefined, true)
      expect(instanceWithHeader.aria['aria-labelledby']).toBe('attrs-label-id')

      props.labelId = 'direct-label-id'
      expect(instanceWithHeader.aria['aria-labelledby']).toBe('direct-label-id')

      const instanceWithoutHeader = createSection(
        { ...defaultsSection, label: 'Orphan Label' },
        undefined,
        false
      )
      expect(instanceWithoutHeader.aria['aria-labelledby']).toBeUndefined()
      expect(instanceWithoutHeader.binds).toEqual({})
    })
  })

  describe('Lazy instantiation, falsy boundaries, and DI overrides', () => {
    it('should keep header and description uninstantiated until content or slots exist', () => {
      const props = reactive<SectionProps>({ ...defaultsSection })
      const instance = createSection(props)

      expect(instance.hasInstance('area')).toBe(true)
      expect(instance.hasInstance('header')).toBe(false)
      expect(instance.hasInstance('description')).toBe(false)
      expect(instance.isHeadline()).toBe(false)
      expect(instance.binds).toEqual({})

      props.headline = ''
      props.label = ''
      props.description = ''

      expect(instance.isHeadline()).toBe(false)
      expect(instance.aria['aria-labelledby']).toBeUndefined()
      expect(instance.aria['aria-describedby']).toBeUndefined()
      expect(instance.hasInstance('description')).toBe(false)

      props.headline = 0
      props.label = 0
      props.description = 0

      expect(instance.isHeadline()).toBe(true)
      expect(instance.aria['aria-labelledby']).toBe(instance.labelId)
      expect(instance.aria['aria-describedby']).toBeTruthy()
      expect(instance.hasInstance('description')).toBe(true)
    })

    it('should detect headline, label, and description provided via slots only', () => {
      const slots: SectionSlots = {
        headline: () => ['Slot Headline'],
        label: () => ['Slot Label'],
        description: () => ['Slot Description']
      }
      const instance = createSection({ ...defaultsSection }, slots)

      expect(instance.isHeadline()).toBe(true)
      expect(instance.aria['aria-labelledby']).toBe(instance.labelId)
      expect(instance.aria['aria-describedby']).toBeTruthy()
      expect(instance.hasInstance('description')).toBe(true)
    })

    it('should fall back to default labelId and generated descriptionId when empty strings are passed', () => {
      const props = reactive<SectionProps>({
        ...defaultsSection,
        label: 'Label',
        labelId: '',
        description: 'Description',
        descriptionId: ''
      })
      const instance = createSection(props)

      expect(instance.aria['aria-labelledby']).toBe(instance.labelId)
      expect(instance.aria['aria-describedby']).toBeTruthy()
      expect(instance.aria['aria-describedby']).not.toBe('')
    })

    it('should support DI constructor overrides for area and description', () => {
      const areaSpy = vi.fn()
      const descriptionSpy = vi.fn()

      class CustomArea extends AreaInclude {
        constructor(props: Readonly<SectionProps>) {
          super(props)
          areaSpy(props.area)
        }
      }

      class CustomDescription extends DescriptionInclude {
        constructor(
          props: ConstructorParameters<typeof DescriptionInclude>[0],
          naming: ConstructorParameters<typeof DescriptionInclude>[1],
          slots?: ConstructorParameters<typeof DescriptionInclude>[2]
        ) {
          super(props, naming, slots)
          descriptionSpy('created')
        }
      }

      const instance = createSection(
        { ...defaultsSection, area: 'custom-section', description: 'Custom description' },
        undefined,
        true,
        { area: CustomArea, description: CustomDescription }
      )

      expect(areaSpy).toHaveBeenCalledWith('custom-section')
      expect(descriptionSpy).not.toHaveBeenCalled()

      expect(instance.aria['aria-describedby']).toBeTruthy()
      expect(descriptionSpy).toHaveBeenCalledWith('created')
    })
  })
})
