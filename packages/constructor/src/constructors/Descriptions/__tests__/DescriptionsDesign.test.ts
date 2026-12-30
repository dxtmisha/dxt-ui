// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, createCommentVNode, h, nextTick, ref } from 'vue'

import { TestDescriptions } from './testComponents'
import type { DescriptionsExpose, DescriptionsSlots } from '../types'
import type { DescriptionsProps } from '../props'

describe('DescriptionsDesign', () => {
  const cleanups: (() => void)[] = []

  const mountDesign = (
    props: DescriptionsProps & Record<string, unknown> = {},
    slots?: DescriptionsSlots
  ) => {
    const host = document.createElement('div')
    document.body.append(host)
    const exposed = ref<DescriptionsExpose & { elementHtml?: HTMLDivElement }>()

    const app = createApp({
      render: () => h(
        TestDescriptions,
        {
          ref: exposed,
          ...props
        },
        slots as Record<string, () => unknown>
      )
    })

    app.mount(host)
    cleanups.push(() => {
      app.unmount()
      host.remove()
    })

    return { host, exposed }
  }

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('binds elementHtml ref, merges external attrs, and sets column CSS variable', () => {
    const { host, exposed } = mountDesign({
      'columns': 3,
      'data-testid': 'specs-root',
      'class': 'custom-wrapper',
      'items': [{ label: 'SKU', value: 'APL-4092' }]
    })

    const root = host.querySelector<HTMLDivElement>('.d1-descriptions')
    expect(root).not.toBeNull()
    expect(exposed.value?.elementHtml).toBe(root)
    expect(root?.getAttribute('data-testid')).toBe('specs-root')
    expect(root?.classList.contains('custom-wrapper')).toBe(true)
    expect(root?.style.getPropertyValue('--d1-descriptions-sys-columns')).toBe('3')
  })

  it('renders header with label, description, and extra slots and omits empty comment-only header', () => {
    const { host: emptyHeader } = mountDesign(
      { items: [{ label: 'Weight', value: '1 kg' }] },
      { extra: () => createCommentVNode('v-if') }
    )
    expect(emptyHeader.querySelector('.d1-descriptions__header')).toBeNull()
    expect(emptyHeader.querySelector('.d1-descriptions__extra')).toBeNull()

    const { host: fullHeader } = mountDesign(
      {
        label: 'Specifications',
        labelId: 'spec-title',
        description: 'Physical dimensions',
        items: [{ label: 'Weight', value: '1 kg' }]
      },
      {
        extra: () => h('span', { class: 'badge-extra' }, 'Verified')
      }
    )

    const root = fullHeader.querySelector('.d1-descriptions')
    expect(root?.getAttribute('role')).toBe('region')
    expect(root?.getAttribute('aria-labelledby')).toBe('spec-title')
    expect(fullHeader.querySelector('.d1-descriptions__header')).not.toBeNull()
    expect(fullHeader.querySelector('.d1-descriptions__heading')).not.toBeNull()
    expect(fullHeader.querySelector('.d1-descriptions__label')?.id).toBe('spec-title')
    expect(fullHeader.querySelector('.d1-descriptions__label')?.textContent).toBe('Specifications')
    expect(fullHeader.querySelector('.d1-descriptions__description')?.textContent).toBe('Physical dimensions')
    expect(fullHeader.querySelector('.d1-descriptions__extra .badge-extra')?.textContent).toBe('Verified')

    const { host: extraOnly } = mountDesign(
      { items: [{ label: 'Weight', value: '1 kg' }] },
      { extra: () => h('button', 'Edit') }
    )
    expect(extraOnly.querySelector('.d1-descriptions__header')).not.toBeNull()
    expect(extraOnly.querySelector('.d1-descriptions__heading')).toBeNull()
    expect(extraOnly.querySelector('.d1-descriptions__extra button')?.textContent).toBe('Edit')
  })

  it('renders semantic dl/dt/dd structure, dotted leaders, and copy buttons with icon attributes', () => {
    const { host } = mountDesign({
      dotted: true,
      iconCopy: 'content_copy',
      iconAttrs: { 'data-size': 'sm' } as Record<string, unknown>,
      items: [
        { label: 'SKU', value: 'APL-4092', copyable: true },
        { label: 'Count', value: 0, copyable: true },
        { label: 'Missing', copyable: true },
        { label: 'Nullish', value: null as unknown as string, copyable: true }
      ]
    })

    expect(host.querySelector('dl.d1-descriptions__list')).not.toBeNull()
    expect(host.querySelectorAll('dt.d1-descriptions__term')).toHaveLength(4)
    expect(host.querySelectorAll('dd.d1-descriptions__detail')).toHaveLength(4)

    const leaders = host.querySelectorAll('.d1-descriptions__leader')
    expect(leaders).toHaveLength(4)
    expect(leaders[0]?.getAttribute('aria-hidden')).toBe('true')

    // Copy buttons only rendered for non-nullish values (SKU and numeric 0)
    const copyButtons = host.querySelectorAll<HTMLButtonElement>('button.d1-descriptions__copy')
    expect(copyButtons).toHaveLength(2)
    expect(copyButtons[0]?.getAttribute('type')).toBe('button')
    expect(copyButtons[0]?.getAttribute('aria-label')).toBe('Copy: SKU')

    const copyIcon = copyButtons[0]?.querySelector('[data-icon]')
    expect(copyIcon?.getAttribute('data-icon')).toBe('content_copy')
    expect(copyIcon?.getAttribute('aria-hidden')).toBe('true')
    expect(copyIcon?.getAttribute('data-size')).toBe('sm')

    // Nullish value renders empty string instead of "null"
    const values = host.querySelectorAll('.d1-descriptions__value')
    expect(values[1]?.textContent).toBe('0')
    expect(values[2]?.textContent).toBe('')
    expect(values[3]?.textContent).toBe('')

    // Empty iconCopy still renders an accessible button without an inner icon
    const { host: noIconHost } = mountDesign({
      iconCopy: '',
      items: [{ label: 'Code', value: 'XYZ', copyable: true }]
    })
    const iconlessButton = noIconHost.querySelector<HTMLButtonElement>('button.d1-descriptions__copy')
    expect(iconlessButton).not.toBeNull()
    expect(iconlessButton?.getAttribute('aria-label')).toBe('Copy: Code')
    expect(iconlessButton?.querySelector('[data-icon]')).toBeNull()
  })

  it('supports #item, #itemLabel, #itemValue, #label, #description, and #default slots', () => {
    const { host: customItem } = mountDesign(
      {
        columns: 2,
        items: [
          { label: 'A', value: '1' },
          { label: 'B', value: '2', span: 2 }
        ]
      },
      {
        item: ({ item, index }) => h('div', { class: 'custom-item' }, `${index}:${item.label}=${item.value}`),
        default: () => h('footer', { class: 'below-list' }, 'Footer text')
      }
    )

    const renderedItems = customItem.querySelectorAll<HTMLDivElement>('.d1-descriptions__item')
    expect(renderedItems).toHaveLength(2)
    expect(renderedItems[0]?.querySelector('.custom-item')?.textContent).toBe('0:A=1')
    expect(renderedItems[1]?.style.getPropertyValue('--d1-descriptions-sys-span')).toBe('2')
    expect(renderedItems[1]?.classList.contains('d1-descriptions--even')).toBe(true)
    expect(customItem.querySelector('.d1-descriptions__header')).toBeNull()
    expect(customItem.querySelector('.below-list')?.textContent).toBe('Footer text')

    const { host: customParts } = mountDesign(
      {
        items: [{ label: 'Status', value: 'In stock' }]
      },
      {
        label: () => h('span', { class: 'slot-heading' }, 'Heading from slot'),
        description: () => h('span', { class: 'slot-description' }, 'Desc from slot'),
        itemLabel: ({ item }) => h('strong', item.label),
        itemValue: ({ item }) => h('em', String(item.value))
      }
    )

    expect(customParts.querySelector('.d1-descriptions__label .slot-heading')?.textContent).toBe('Heading from slot')
    expect(customParts.querySelector('.d1-descriptions__description .slot-description')?.textContent).toBe('Desc from slot')
    expect(customParts.querySelector('dt strong')?.textContent).toBe('Status')
    expect(customParts.querySelector('dd em')?.textContent).toBe('In stock')
  })

  it('applies structured skeleton classes to label, description, bordered list, term, value, leader, and copy button', async () => {
    const { host: borderedSkeleton } = mountDesign({
      label: 'Details',
      description: 'Subtitle',
      bordered: true,
      dotted: true,
      isSkeleton: true,
      items: [{ label: 'SKU', value: 'APL-4092', copyable: true }]
    })
    await nextTick()

    expect(borderedSkeleton.querySelector('.d1-descriptions')?.classList.contains('d1-skeleton__background')).toBe(false)
    expect(borderedSkeleton.querySelector('.d1-descriptions__label')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(borderedSkeleton.querySelector('.d1-descriptions__description')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(borderedSkeleton.querySelector('.d1-descriptions__list')?.classList.contains('d1-skeleton__border')).toBe(true)
    expect(borderedSkeleton.querySelector('.d1-descriptions__term')?.classList.contains('d1-skeleton__textVariant')).toBe(true)
    expect(borderedSkeleton.querySelector('.d1-descriptions__value')?.classList.contains('d1-skeleton__text')).toBe(true)
    expect(borderedSkeleton.querySelector('.d1-descriptions__leader')?.classList.contains('d1-skeleton__none')).toBe(true)
    expect(borderedSkeleton.querySelector('.d1-descriptions__copy')?.classList.contains('d1-skeleton__none')).toBe(true)

    const { host: unborderedSkeleton } = mountDesign({
      bordered: false,
      isSkeleton: true,
      items: [{ label: 'SKU', value: 'APL-4092' }]
    })
    expect(unborderedSkeleton.querySelector('.d1-descriptions__list')?.classList.contains('d1-skeleton__border')).toBe(false)
  })
})
