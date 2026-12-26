import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

const documentation = `
<StorybookDescriptions componentName={'Sidebar'} type={'sidebar'}/>

<StorybookDescriptions componentName={'Sidebar'} type={'side'}/>
<Canvas of={Component.SidebarSide}/>

<StorybookDescriptions componentName={'Sidebar'} type={'static'}/>
<Canvas of={Component.SidebarStatic}/>
`

/**
 * Descriptions for Sidebar component properties
 *
 * Описания свойств компонента Sidebar
 */
export const wikiDescriptionsSidebar: StorybookComponentsDescriptionItem = {
  name: 'Sidebar',
  description: {
    en: 'Side menu facade which hides and opens any content and stays visible on the chosen screens',
    ru: 'Фасад бокового меню: скрывает и открывает любое содержимое и остаётся видимым на выбранных экранах'
  },
  possibilities: {
    en: [
      'any content in the default slot',
      'left or right side with right-to-left mirroring',
      'controlled open state through v-model:open',
      'always visible adaptive view',
      'closing by the backdrop and the Escape key',
      'focus trap and focus return while the panel covers the page'
    ],
    ru: [
      'любое содержимое в основном слоте',
      'левая или правая сторона с зеркалированием справа налево',
      'управляемое открытое состояние через v-model:open',
      'всегда видимый адаптивный вид',
      'закрытие по клику на подложку и клавише Escape',
      'захват и возврат фокуса, пока панель перекрывает страницу'
    ]
  },
  render: `
    <DesignComponent v-bind="args" adaptive="staticAlways">
      <p>Menu</p>
    </DesignComponent>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveClass('design-component--adaptive--staticAlways')
  `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'SidebarSide',
      name: {
        en: 'Opening from the left and the right',
        ru: 'Открытие слева и справа'
      },
      setup: `
      const left = ref(false)
      const right = ref(false)

      return { left, right }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <button class="wiki-storybook-button" type="button" @click="left = true">Left</button>
          <button class="wiki-storybook-button" type="button" @click="right = true">Right</button>
          <DesignComponent v-model:open="left" aria-label="Left menu">
            <button type="button" @click="left = false">Close left</button>
          </DesignComponent>
          <DesignComponent v-model:open="right" side="right" aria-label="Right menu">
            <button type="button" @click="right = false">Close right</button>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const panels = canvasElement.querySelectorAll('.design-component')
await expect(panels[0]).toHaveClass('design-component--side--left')
await expect(panels[1]).toHaveClass('design-component--side--right')

await step('Open and close the left panel', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Left' }))
  await waitFor(() => expect(panels[0]).toHaveClass('design-component--open'))
  await userEvent.click(canvas.getByRole('button', { name: 'Close left' }))
  await waitFor(() => expect(panels[0]).not.toHaveClass('design-component--open'))
})
      `
    },
    {
      id: 'SidebarStatic',
      name: {
        en: 'Always visible panel',
        ru: 'Всегда видимая панель'
      },
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent adaptive="staticAlways" aria-label="Menu">
            <p>Menu</p>
          </DesignComponent>
          <p>Page content</p>
        </div>
      `,
      play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toHaveClass('design-component--adaptive--staticAlways')
await expect(component?.querySelector('[role="dialog"]')).toBeNull()
      `
    },
    {
      id: 'SidebarEventOpen',
      name: {
        en: 'Event update:open',
        ru: 'Событие update:open'
      },
      setup: `
      const open = ref(false)
      const events = ref<string[]>([])

      const onUpdate = (value: boolean) => {
        open.value = value
        events.value.push(String(value))
      }

      return { open, events, onUpdate }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" type="button" @click="open = true">Open</button>
          <div class="wiki-storybook-card">update:open: {{ events.join(', ') }}</div>
          <DesignComponent :open="open" aria-label="Menu" @update:open="onUpdate">
            <button type="button">Item</button>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await step('Escape requests closing', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
  await waitFor(() => expect(canvasElement.querySelector('.design-component')?.contains(document.activeElement)).toBe(true))
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('false'))
})
      `
    },
    {
      id: 'SidebarExpose',
      name: {
        en: 'Methods toOpen, toClose and toggle',
        ru: 'Методы toOpen, toClose и toggle'
      },
      setup: `
      const sidebar = ref()
      const open = ref(false)

      return { sidebar, open }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" type="button" @click="sidebar.toggle()">toggle()</button>
          <div class="wiki-storybook-card">open: {{ open }}</div>
          <DesignComponent ref="sidebar" v-model:open="open" aria-label="Menu">
            <button type="button" @click="sidebar.toClose()">toClose()</button>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await step('Toggle and close', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'toggle()' }))
  await waitFor(() => expect(canvasElement.querySelector('.design-component')).toHaveClass('design-component--open'))
  await userEvent.click(canvas.getByRole('button', { name: 'toClose()' }))
  await waitFor(() => expect(canvasElement.querySelector('.design-component')).not.toHaveClass('design-component--open'))
})
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES
    // =========================================================================
    {
      id: 'SidebarTestProps',
      name: {
        en: 'Test: model property, tag, label and backdrop',
        ru: 'Тест: свойство модели, тег, подпись и подложка'
      },
      setup: `
      const open = ref(true)

      return { open }
      `,
      template: `
        <DesignComponent v-model:model-open="open" tag="section" aria-label="Filters">
          <p>Filters</p>
        </DesignComponent>
      `,
      play: `
const component = canvasElement.querySelector('.design-component')
await expect(component?.querySelector('section')).toHaveAttribute('aria-label', 'Filters')

await step('Backdrop closes the panel', async () => {
  await waitFor(() => expect(component).toHaveClass('design-component--open'))
  await userEvent.click(component?.querySelector('[aria-hidden="true"]') as Element)
  await waitFor(() => expect(component).not.toHaveClass('design-component--open'))
})
      `
    }
  ],
  documentation: {
    body: `
<Story of={Component.Sidebar}/>
<Controls />
${documentation}`,
    events: `
<StorybookDescriptions componentName={'Sidebar'} type={'event.open'}/>
<Canvas of={Component.SidebarEventOpen}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Sidebar'} type={'expose'}/>
<Canvas of={Component.SidebarExpose}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" adaptive="staticAlways" aria-label="Menu">
    <p>Menu</p>
  </DesignComponent>
</div>
    `,
    description: 'Side menu facade with a default slot. Use v-model:open to open it over the page, side="left|right" to pick the edge and adaptive to keep it always visible.'
  }
}
