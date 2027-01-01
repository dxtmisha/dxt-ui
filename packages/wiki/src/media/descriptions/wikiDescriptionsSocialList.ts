import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for SocialList component properties
 *
 * Описания свойств компонента SocialList
 */
export const wikiDescriptionsSocialList: StorybookComponentsDescriptionItem = {
  name: 'SocialList',
  description: {
    en: 'A group of social network links built from a list.',
    ru: 'Группа ссылок на социальные сети, построенная из списка.'
  },
  possibilities: {
    en: [
      'items built from the list prop',
      'shared itemAttrs for every item',
      'group role with aria-label',
      'default slot after the list'
    ],
    ru: [
      'элементы из пропа list',
      'общие itemAttrs для всех элементов',
      'роль group с aria-label',
      'слот default после списка'
    ]
  },
  render: `
    <DesignComponent v-bind="args" aria-label="Social networks"/>
  `,
  play: `
const group = canvasElement.querySelector('.design-component')
await expect(group).toHaveAttribute('role', 'group')
await expect(canvasElement.querySelectorAll('.design-component__item').length).toBeGreaterThan(0)
  `,
  stories: [
    {
      id: 'SocialListItemAttrs',
      name: {
        en: 'Shared item attributes',
        ru: 'Общие атрибуты элементов'
      },
      propsName: ['list', 'itemAttrs'],
      template: `
        <DesignComponent
          :list="[{ type: 'github', value: 'dxtmisha' }, { type: 'telegram', value: 'dxtmisha' }]"
          :item-attrs="{ target: '_self' }"
        />
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component__item')
await expect(items.length).toBe(2)
await expect(items[0]).toHaveAttribute('target', '_self')
await expect(items[1]).toHaveAttribute('target', '_self')
      `
    },
    {
      id: 'SocialListSlotDefault',
      name: {
        en: 'Default slot',
        ru: 'Слот по умолчанию'
      },
      components: ['SocialItem'],
      propsName: ['list'],
      template: `
        <DesignComponent :list="[{ type: 'github', value: 'dxtmisha' }]">
          <DesignSocialItem href="#rss" icon="rss_feed" aria-label="RSS"/>
        </DesignComponent>
      `,
      play: `
await expect(canvasElement.querySelector('[aria-label="RSS"]')).toBeInTheDocument()
await expect(canvasElement.querySelectorAll('.design-component__item').length).toBe(1)
      `
    },
    {
      id: 'SocialListTestAccessibility',
      name: {
        en: 'Test: Group name, custom role and empty list',
        ru: 'Тест: Имя группы, своя роль и пустой список'
      },
      propsName: ['ariaLabel', 'role', 'list'],
      template: `
        <div>
          <DesignComponent aria-label="Profiles" role="navigation" :list="[]"/>
        </div>
      `,
      play: `
const group = canvasElement.querySelector('.design-component')
await expect(group).toHaveAttribute('role', 'navigation')
await expect(group).toHaveAttribute('aria-label', 'Profiles')
await expect(group?.children.length).toBe(0)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'SocialList'} type={'socialList'}/>

<StorybookDescriptions componentName={'SocialList'} type={'itemAttrs'}/>
<Canvas of={Component.SocialListItemAttrs}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<Canvas of={Component.SocialListSlotDefault}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent aria-label="Social networks" :list="[{ type: 'github', value: 'dxtmisha' }]"/>
</div>
    `,
    description: 'SocialList renders a group of social network links from the list prop; itemAttrs is shared by all items.'
  }
}
