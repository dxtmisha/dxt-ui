// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, type Ref } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { ResultDesign } from '../ResultDesign'
import { defaultsResult, type ResultProps } from '../props'
import type { ResultClasses, ResultComponents, ResultExpose } from '../types'
import { MockActions, MockIcon, MockImage, TestResult, TestResultWithoutComponents } from './testComponents'

describe('ResultDesign', () => {
  const cleanups: (() => void)[] = []

  const mountComponent = (render: () => ReturnType<typeof h>) => {
    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp({ render })
    app.mount(host)

    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    return host
  }

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('initializes all BEM subclasses in initClasses, exposes elementHtml ref, and merges external attrs', async () => {
    let designClasses!: Partial<ResultClasses>
    let elementHtmlRef!: Ref<HTMLDivElement | undefined>

    const Host = defineComponent({
      inheritAttrs: false,
      setup() {
        const props = reactive<ResultProps>({
          ...(defaultsResult as ResultProps),
          label: 'Order confirmed',
          subtitle: 'Order #42',
          description: 'Receipt sent'
        })
        const classes = computed<ConstrClasses>(() => ({
          main: { 'd1-result': true }
        }))

        const design = new ResultDesign<
          ResultComponents,
          ResultExpose,
          ResultClasses,
          ResultProps
        >('d1.result', props, {
          classes,
          components: {
            actions: MockActions,
            icon: MockIcon,
            image: MockImage
          }
        })

        designClasses = (design as unknown as { initClasses(): Partial<ResultClasses> }).initClasses()
        elementHtmlRef = (design.expose() as ResultExpose & { elementHtml: Ref<HTMLDivElement | undefined> }).elementHtml

        return design.render()
      }
    })

    const host = mountComponent(() => h(Host, {
      'class': 'external-result-class',
      'data-testid': 'result-design-root',
      'style': { marginTop: '8px' }
    }))
    await nextTick()

    const root = host.querySelector<HTMLDivElement>('.d1-result')
    expect(root).not.toBeNull()
    expect(elementHtmlRef.value).toBe(root)
    expect(root?.classList.contains('external-result-class')).toBe(true)
    expect(root?.getAttribute('data-testid')).toBe('result-design-root')
    expect(root?.style.marginTop).toBe('8px')

    expect(designClasses).toMatchObject({
      media: 'd1-result__media',
      icon: 'd1-result__icon',
      image: 'd1-result__image',
      header: 'd1-result__header',
      label: 'd1-result__label',
      subtitle: 'd1-result__subtitle',
      description: 'd1-result__description',
      extra: 'd1-result__extra',
      actions: 'd1-result__actions'
    })
  })

  it('renders sections in canonical order: media -> header -> description -> extra -> actions', () => {
    const host = mountComponent(() => h(
      TestResult,
      {
        status: 'success',
        label: 'Done',
        subtitle: 'Ref #1',
        description: 'Details',
        actionsList: [{ label: 'Continue' }]
      },
      {
        default: () => h('p', { class: 'extra-block' }, 'Summary')
      }
    ))

    const root = host.querySelector('.d1-result')
    const childClasses = Array.from(root?.children ?? []).map(element => element.className)

    expect(childClasses).toEqual([
      'd1-result__media',
      'd1-result__header',
      'd1-result__description',
      'd1-result__extra',
      'd1-actions d1-actions--align--center d1-result__actions'
    ])
  })

  it('never duplicates #default slot inside #label when both label prop and #default slot are provided', () => {
    const host = mountComponent(() => h(
      TestResult,
      {
        status: 'success',
        label: 'Order placed'
      },
      {
        default: () => h('div', { class: 'summary-card' }, 'Total paid: $47.40')
      }
    ))

    const summaryCards = host.querySelectorAll('.summary-card')
    expect(summaryCards).toHaveLength(1)
    expect(host.querySelector('.d1-result__label')?.textContent).toBe('Order placed')
    expect(host.querySelector('.d1-result__label .summary-card')).toBeNull()
    expect(host.querySelector('.d1-result__extra .summary-card')?.textContent).toBe('Total paid: $47.40')
  })

  it('renders status icon without duplicate .d1-result__icon wrapper and respects dynamic aria-hidden', () => {
    const staticHost = mountComponent(() => h(TestResult, { status: 'success' }))

    expect(staticHost.querySelectorAll('.d1-result__icon')).toHaveLength(1)
    expect(staticHost.querySelector('.d1-result__media')?.getAttribute('aria-hidden')).toBe('true')
    expect(staticHost.querySelector('.d1-result__icon')?.getAttribute('data-icon')).toBe('check_circle')

    const dynamicHost = mountComponent(() => h(TestResult, {
      status: 'error',
      iconAttrs: {
        dynamic: true,
        ariaLabel: 'Refresh status'
      }
    }))

    expect(dynamicHost.querySelectorAll('.d1-result__icon')).toHaveLength(1)
    expect(dynamicHost.querySelector('.d1-result__media')?.getAttribute('aria-hidden')).toBeNull()
    expect(dynamicHost.querySelector('.d1-result__icon')?.getAttribute('role')).toBe('button')
    expect(dynamicHost.querySelector('.d1-result__icon')?.getAttribute('aria-label')).toBe('Refresh status')
  })

  it('enforces media precedence: #image slot > image prop > #icon slot > status icon, and omits empty media wrappers', () => {
    const imageSlotHost = mountComponent(() => h(
      TestResult,
      { image: '/ignored.png', icon: 'star' },
      {
        image: () => h('img', { class: 'slot-image', src: '/slot.png', alt: 'Slot image' }),
        icon: () => h('span', { class: 'slot-icon' }, '!')
      }
    ))

    expect(imageSlotHost.querySelector('.slot-image')).not.toBeNull()
    expect(imageSlotHost.querySelector('.d1-image')).toBeNull()
    expect(imageSlotHost.querySelector('.slot-icon')).toBeNull()

    const imagePropHost = mountComponent(() => h(
      TestResult,
      { image: '/prop.png', icon: 'star' },
      {
        icon: () => h('span', { class: 'slot-icon' }, '!')
      }
    ))

    expect(imagePropHost.querySelector('.d1-image')?.getAttribute('data-value')).toBe('/prop.png')
    expect(imagePropHost.querySelector('.slot-icon')).toBeNull()
    expect(imagePropHost.querySelector('.d1-icon')).toBeNull()

    const iconSlotHost = mountComponent(() => h(
      TestResult,
      { icon: 'star' },
      {
        icon: () => h('span', { class: 'slot-icon' }, 'Custom')
      }
    ))

    expect(iconSlotHost.querySelector('.d1-result__icon')?.getAttribute('aria-hidden')).toBe('true')
    expect(iconSlotHost.querySelector('.slot-icon')?.textContent).toBe('Custom')
    expect(iconSlotHost.querySelector('.d1-icon')).toBeNull()

    const missingComponentsHost = mountComponent(() => h(TestResultWithoutComponents, {
      image: '/missing.png',
      actionsList: [{ label: 'Ignored' }]
    }))

    expect(missingComponentsHost.querySelector('.d1-result__media')).toBeNull()
    expect(missingComponentsHost.querySelector('.d1-result__image')).toBeNull()
    expect(missingComponentsHost.querySelector('.d1-result__actions')).toBeNull()
  })

  it('omits header when neither label nor subtitle exists and prioritizes #subtitle and #actions slots', () => {
    const emptyHeaderHost = mountComponent(() => h(TestResult, {
      iconInfo: ''
    }))

    expect(emptyHeaderHost.querySelector('.d1-result__header')).toBeNull()
    expect(emptyHeaderHost.querySelector('.d1-result__media')).toBeNull()
    expect(emptyHeaderHost.querySelector('.d1-result__extra')).toBeNull()
    expect(emptyHeaderHost.querySelector('.d1-result__actions')).toBeNull()

    const slottedHost = mountComponent(() => h(
      TestResult,
      {
        subtitle: 'Prop subtitle',
        actionsList: [{ label: 'Prop action' }]
      },
      {
        subtitle: () => h('em', { class: 'custom-subtitle' }, 'Slot subtitle'),
        actions: () => h('button', { class: 'custom-action' }, 'Slot action')
      }
    ))

    expect(slottedHost.querySelector('.d1-result__header')).not.toBeNull()
    expect(slottedHost.querySelector('.custom-subtitle')?.textContent).toBe('Slot subtitle')
    expect(slottedHost.querySelector('.d1-result__subtitle')?.textContent).toBe('Slot subtitle')
    expect(slottedHost.querySelector('.d1-result__actions .custom-action')?.textContent).toBe('Slot action')
    expect(slottedHost.querySelector('.d1-actions')).toBeNull()
  })
})
