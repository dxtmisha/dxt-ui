import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Hero component properties
 *
 * Описания свойств компонента Hero
 */
export const wikiDescriptionsHero: StorybookComponentsDescriptionItem = {
  name: 'Hero',
  description: {
    en: 'First screen of a page with a headline, title, description, action buttons and media',
    ru: 'Первый экран страницы с надзаголовком, заголовком, описанием, кнопками действий и медиа'
  },
  possibilities: {
    en: [
      'places the media at the start, end, top, bottom or behind the content',
      'aligns the content at the start, center or end',
      'renders the title as h1 and links it to the section with aria-labelledby',
      'accepts custom headline, extra content, actions and media through slots'
    ],
    ru: [
      'ставит медиа с начала, с конца, сверху, снизу или фоном под содержимым',
      'выравнивает содержимое по началу, центру или концу',
      'выводит заголовок как h1 и связывает его с секцией через aria-labelledby',
      'принимает свои надзаголовок, дополнительное содержимое, действия и медиа через слоты'
    ]
  },
  render: `
    <DesignComponent
      v-bind="args"
      label="Interfaces in days, not months"
      description="A component library with one architecture for every design system."
      :actions-list="[{ label: 'Get started', value: 'start' }]"
      :image="image1"
    />
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root?.tagName).toBe('SECTION')
await expect(root?.querySelector('h1')).toHaveTextContent('Interfaces in days, not months')
await expect(root).toHaveAttribute('aria-labelledby')
await expect(root).toHaveTextContent('Get started')
  `,
  import: [
    'import { ref } from \'vue\'',
    'import { image1 } from \'@dxtmisha/wiki/media\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'HeroMediaPosition',
      name: {
        en: 'Media position',
        ru: 'Положение медиа'
      },
      propsName: ['mediaPosition'],
      setup: `
      return { image1 }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent data-testid="end" media-position="end" tag-header="h2" label="end" :image="image1"/>
          <DesignComponent data-testid="start" media-position="start" tag-header="h2" label="start" :image="image1"/>
          <DesignComponent data-testid="top" media-position="top" tag-header="h2" label="top" :image="image1"/>
          <DesignComponent data-testid="bottom" media-position="bottom" tag-header="h2" label="bottom" :image="image1"/>
          <DesignComponent data-testid="background" media-position="background" tag-header="h2" label="background" :image="image1"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const mediaFirst = { end: false, start: true, top: true, bottom: false, background: false }

for (const [position, isFirst] of Object.entries(mediaFirst)) {
  const root = canvas.getByTestId(position)
  await expect(root).toHaveClass('design-component--mediaPosition--' + position)
  await expect(root).toHaveClass('design-component--media')
  await expect(root.firstElementChild?.classList.contains('design-component__media')).toBe(isFirst)
}
      `
    },
    {
      id: 'HeroAlign',
      name: {
        en: 'Alignment',
        ru: 'Выравнивание'
      },
      propsName: ['align'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent align="start" tag-header="h2" label="start" description="Content at the start" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
          <DesignComponent align="center" tag-header="h2" label="center" description="Content at the center" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
          <DesignComponent align="end" tag-header="h2" label="end" description="Content at the end" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(3)
await expect(items[0]).toHaveClass('design-component--align--start')
await expect(items[1]).toHaveClass('design-component--align--center')
await expect(items[2]).toHaveClass('design-component--align--end')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'HeroTestContent',
      name: {
        en: 'Test: Tags, identifiers, zero and empty content',
        ru: 'Тест: теги, идентификаторы, ноль и пустое содержимое'
      },
      propsName: ['tag', 'tagHeader', 'headline', 'labelId', 'descriptionId', 'imageAttrs', 'actionsHide'],
      setup: `
      return { image1 }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            data-testid="custom"
            tag="div"
            tag-header="h3"
            :headline="0"
            label="Title"
            label-id="hero-title"
            description="Text"
            description-id="hero-text"
            :image="image1"
            :image-attrs="{ alt: 'Landscape' }"
            :actions-list="[{ label: 'Hidden', value: 'hidden' }]"
            actions-hide
          />
          <DesignComponent data-testid="empty"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const root = canvas.getByTestId('custom')
await expect(root.tagName).toBe('DIV')
// A div root is not named: ARIA forbids aria-labelledby on it
await expect(root).not.toHaveAttribute('aria-labelledby')
await expect(root).toHaveAttribute('aria-describedby', 'hero-text')
await expect(root.querySelector('h3')).toHaveTextContent('Title')
await expect(root.querySelector('.design-component__headline')).toHaveTextContent('0')
await expect(root.querySelector('img')).toHaveAttribute('alt', 'Landscape')
await expect(root).not.toHaveTextContent('Hidden')
await expect(canvas.getByTestId('empty').children.length).toBe(0)
      `
    },
    {
      id: 'HeroTestSlots',
      name: {
        en: 'Test: Slots replace the props',
        ru: 'Тест: слоты заменяют свойства'
      },
      template: `
        <DesignComponent data-testid="slots" headline="Prop headline" :actions-list="[{ label: 'Prop button', value: 'prop' }]">
          <template #headline>Slot headline</template>
          <template #label>Slot title</template>
          <template #description>Slot text</template>
          <template #default><div class="wiki-storybook-card">Extra content</div></template>
          <template #actions><button class="wiki-storybook-button">Slot button</button></template>
          <template #media><div class="wiki-storybook-card">Slot media</div></template>
        </DesignComponent>
      `,
      play: `
const root = within(canvasElement).getByTestId('slots')
await expect(root.querySelector('.design-component__headline')).toHaveTextContent('Slot headline')
await expect(root.querySelector('h1')).toHaveTextContent('Slot title')
await expect(root.querySelector('.design-component__description')).toHaveTextContent('Slot text')
await expect(root.querySelector('.design-component__extra')).toHaveTextContent('Extra content')
await expect(root.querySelector('.design-component__actions')).toHaveTextContent('Slot button')
await expect(root.querySelector('.design-component__media')).toHaveTextContent('Slot media')
await expect(root).not.toHaveTextContent('Prop headline')
await expect(root).not.toHaveTextContent('Prop button')
      `
    },
    {
      id: 'HeroTestActions',
      name: {
        en: 'Test: Buttons emit the actions event',
        ru: 'Тест: кнопки испускают событие actions'
      },
      propsName: ['actionsList', 'actionsSecondary'],
      setup: `
      const count = ref<number>(0)
      const onActions = () => {
        count.value++
      }

      return { count, onActions }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            label="Buttons"
            :actions-list="[{ label: 'Primary', value: 'primary' }]"
            :actions-secondary="[{ label: 'Secondary', value: 'secondary' }]"
            @actions="onActions"
          />
          <div class="wiki-storybook-card" data-testid="count">{{ count }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'Primary' }))
await userEvent.click(canvas.getByRole('button', { name: 'Secondary' }))
await expect(canvas.getByTestId('count')).toHaveTextContent('2')
      `
    },
    {
      id: 'HeroTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      propsName: ['isSkeleton'],
      setup: `
      return { image1 }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <DesignComponent data-testid="skeleton" is-skeleton headline="New" label="Loading" :image="image1"/>
          </DesignSkeleton>
          <DesignComponent data-testid="ready" label="Ready"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Hero'} type={'hero'}/>

<StorybookDescriptions componentName={'Hero'} type={'mediaPosition'}/>
<Canvas of={Component.HeroMediaPosition}/>

<StorybookDescriptions componentName={'Hero'} type={'align'}/>
<Canvas of={Component.HeroAlign}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'actions'}/>
<StorybookDescriptions componentName={'Image'} type={'event.load'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'headline'}/>
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
<StorybookDescriptions componentName={'Slot'} type={'description'}/>
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Hero'} type={'slot'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent label="Interfaces in days" description="One architecture for every design system." :actions-list="[{ label: 'Get started', value: 'start' }]"/>
</div>
    `,
    description: 'Hero is the first screen of a page: headline, label (h1), description, actionsList and actionsSecondary buttons, image. mediaPosition (start, end, top, bottom, background) places the media, align (start, center, end) places the content. Slots: headline, label, description, default, actions, media.'
  }
}
