import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for SocialItem component properties
 *
 * Описания свойств компонента SocialItem
 */
export const wikiDescriptionsSocialItem: StorybookComponentsDescriptionItem = {
  name: 'SocialItem',
  description: {
    en: 'A link to a social network profile with the address, name and icon resolved by type.',
    ru: 'Ссылка на профиль в социальной сети: адрес, название и иконка определяются по типу.'
  },
  possibilities: {
    en: [
      'link built from type and value',
      'ready href and custom icon',
      'accessible name for an icon-only link',
      'skeleton loading state'
    ],
    ru: [
      'ссылка из type и value',
      'готовый href и своя иконка',
      'доступное имя ссылки только с иконкой',
      'состояние загрузки скелетона'
    ]
  },
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
const link = canvasElement.querySelector('.design-component')
await expect(link?.tagName).toBe('A')
await expect(link).toHaveAttribute('href', 'https://github.com/dxtmisha')
  `,
  stories: [
    {
      id: 'SocialItemLabel',
      name: {
        en: 'Visible label',
        ru: 'Видимая подпись'
      },
      propsName: ['label', 'type', 'value'],
      template: `
        <DesignComponent type="github" value="dxtmisha" label="GitHub"/>
      `,
      play: `
const link = canvasElement.querySelector('.design-component')
await expect(link).toHaveTextContent('GitHub')
await expect(link).not.toHaveAttribute('aria-label')
      `
    },
    {
      id: 'SocialItemHref',
      name: {
        en: 'Ready link',
        ru: 'Готовая ссылка'
      },
      propsName: ['href', 'icon', 'target'],
      template: `
        <DesignComponent href="#profile" target="_self" icon="link" label="Profile"/>
      `,
      play: `
const link = canvasElement.querySelector('.design-component')
await expect(link).toHaveAttribute('href', '#profile')
await expect(link).toHaveAttribute('target', '_self')
await expect(link).not.toHaveAttribute('rel')
      `
    },
    {
      id: 'SocialItemTestStates',
      name: {
        en: 'Test: Icon only, without address and skeleton',
        ru: 'Тест: Только иконка, без адреса и скелетон'
      },
      propsName: ['type', 'value', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent type="github" value="dxtmisha"/>
          <DesignComponent type="github"/>
          <DesignComponent type="github" value="dxtmisha" label="GitHub" is-skeleton/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items[0]).toHaveAttribute('aria-label', 'GitHub')
await expect(items[0]).toHaveAttribute('rel', 'noopener noreferrer')
await expect(items[1]?.tagName).toBe('SPAN')
await expect(items[1]).toHaveAttribute('role', 'img')
await expect(items[2]).toBeInTheDocument()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'SocialItem'} type={'socialItem'}/>

<StorybookDescriptions componentName={'SocialItem'} type={'label'}/>
<Canvas of={Component.SocialItemLabel}/>

<StorybookDescriptions componentName={'SocialItem'} type={'href'}/>
<Canvas of={Component.SocialItemHref}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent type="github" value="dxtmisha"/>
  <DesignComponent type="telegram" value="dxtmisha" label="Telegram"/>
</div>
    `,
    description: 'SocialItem is a social network link. Set type and value (or href), optionally label and icon.'
  }
}
