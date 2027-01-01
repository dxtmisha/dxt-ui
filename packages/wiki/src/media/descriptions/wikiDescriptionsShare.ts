import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Share component properties
 *
 * Описания свойств компонента Share
 */
export const wikiDescriptionsShare: StorybookComponentsDescriptionItem = {
  name: 'Share',
  description: {
    en: 'Buttons that share a page to social networks, the system dialog or the clipboard',
    ru: 'Кнопки отправки страницы в социальные сети, системное окно или буфер обмена'
  },
  possibilities: {
    en: [
      'Facebook, X, LinkedIn, Telegram, VK, WhatsApp and email',
      'system share dialog',
      'copying of the link with an announcement',
      'vertical layout',
      'skeleton state'
    ],
    ru: [
      'Facebook, X, LinkedIn, Telegram, VK, WhatsApp и почта',
      'системное окно «Поделиться»',
      'копирование ссылки с объявлением для скринридеров',
      'вертикальная раскладка',
      'состояние скелетона'
    ]
  },
  render: `
<DesignComponent v-bind="args" url="https://example.com/news" title="News"/>
      `,
  play: `
await expect(canvasElement.querySelector('.design-component')).toHaveAttribute('role', 'group')
await expect(canvasElement.querySelectorAll('.design-component__list li').length).toBeGreaterThanOrEqual(7)
      `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    {
      id: 'ShareSlots',
      name: {
        en: 'Slot',
        ru: 'Слот'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent url="https://example.com/">
  <span data-testid="counter">12</span>
</DesignComponent>
</div>
      `,
      play: `
await expect(within(canvasElement).getByTestId('counter')).toHaveTextContent('12')
      `
    },
    {
      id: 'ShareEventCopy',
      name: {
        en: 'Event copy',
        ru: 'Событие copy'
      },
      setup: `
const copied = ref('')
const onCopy = (value: string) => {
  copied.value = value
}
Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => undefined } })
return { copied, onCopy }
      `,
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent url="https://example.com/news" :networks="[]" native-hide @copy="onCopy"/>
<div class="wiki-storybook-card" data-testid="result">{{ copied }}</div>
</div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button'))
await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('https://example.com/news'))
      `
    },
    {
      id: 'ShareEventShare',
      name: {
        en: 'Event share',
        ru: 'Событие share'
      },
      setup: `
const shared = ref('')
const onShare = (network: string) => {
  shared.value = network
}
const onLink = (event: Event) => event.preventDefault()
return { shared, onShare, onLink }
      `,
      template: `
<div class="wiki-storybook-flex-column">
<div @click="onLink"><DesignComponent url="https://example.com/news" :networks="['telegram']" native-hide copy-hide @share="onShare"/></div>
<div class="wiki-storybook-card" data-testid="result">{{ shared }}</div>
</div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvasElement.querySelector('.design-component a') as HTMLElement)
await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('telegram'))
      `
    },
    {
      id: 'ShareVertical',
      name: {
        en: 'Vertical layout',
        ru: 'Вертикальная раскладка'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent vertical url="https://example.com/" :networks="['email']"/>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component')).toHaveClass('design-component--vertical')
await expect(canvasElement.querySelector('.design-component a')?.getAttribute('href')).toContain('mailto:')
      `
    },
    {
      id: 'ShareTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent url="https://example.com/" is-skeleton/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent url="https://example.com/"/></div>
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
<StorybookDescriptions componentName={'Share'} type={'share'}/>

<StorybookDescriptions componentName={'Share'} type={'slots'}/>
<Canvas of={Component.ShareSlots}/>

<StorybookDescriptions componentName={'Share'} type={'event.copy'}/>
<Canvas of={Component.ShareEventCopy}/>

<StorybookDescriptions componentName={'Share'} type={'event.share'}/>
<Canvas of={Component.ShareEventShare}/>

<StorybookDescriptions componentName={'Share'} type={'vertical'}/>
<Canvas of={Component.ShareVertical}/>
    `
  },
  ai: {
    description: 'Buttons that share a page to social networks, the system dialog or the clipboard'
  }
}
