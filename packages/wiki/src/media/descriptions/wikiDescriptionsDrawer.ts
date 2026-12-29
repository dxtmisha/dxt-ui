import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Drawer component properties
 *
 * Описания свойств компонента Drawer
 */
export const wikiDescriptionsDrawer: StorybookComponentsDescriptionItem = {
  name: 'Drawer',
  description: {
    en: 'Edge-attached sliding panel built on ModalAbstract and Window for side filters, mini-carts, detail previews, and secondary navigation',
    ru: 'Выезжающая от края экрана панель на базе ModalAbstract и Window для фильтров, мини-корзины, просмотра деталей и навигации'
  },
  possibilities: {
    en: [
      'slides in from right, left, top, or bottom viewport edges',
      'integrates Bars header and Actions footer with optional divider lines',
      'supports two-way binding via v-model:open, v-model:modelOpen, and trigger control slot',
      'inherits modal focus trapping, Escape dismissal, scrim close, and exposed open/close methods'
    ],
    ru: [
      'выезжает с краёв экрана: right, left, top или bottom',
      'интегрирует шапку Bars и подвал Actions с опциональными разделителями divider',
      'поддерживает v-model:open, v-model:modelOpen и слот control',
      'наследует захват фокуса, закрытие по Escape, клик по фону и методы expose'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { DrawerExpose as DrawerExposeType } from \'@dxtmisha/constructor/Drawer\''
  ],
  render: `
    <DesignComponent v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" v-bind="binds">Open Drawer</button>
      </template>
      <template #title>
        <h3>Drawer Panel</h3>
      </template>
      <template #default>
        <p>Panel content rendered inside Drawer.</p>
      </template>
    </DesignComponent>
  `,
  play: `
const triggerButton = canvasElement.querySelector<HTMLButtonElement>('.wiki-storybook-button')
await expect(triggerButton).toBeInTheDocument()
await userEvent.click(triggerButton!)
await waitFor(async () => {
  const panel = document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
  await expect(panel).toBeInTheDocument()
  await expect(panel).toHaveTextContent('Drawer Panel')
})
await userEvent.keyboard('{Escape}')
await waitFor(async () => {
  const panel = document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
  await expect(panel).toBeNull()
})
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'DrawerPositions',
      name: {
        en: 'Panel positions (right, left, top, bottom)',
        ru: 'Стороны открытия (right, left, top, bottom)'
      },
      propsName: ['position'],
      template: `
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <DesignComponent position="right">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-right-trigger" v-bind="binds">Right</button>
            </template>
            <template #title><h3>Right Drawer</h3></template>
            <p>Slides in from the right edge.</p>
          </DesignComponent>
          <DesignComponent position="left">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-left-trigger" v-bind="binds">Left</button>
            </template>
            <template #title><h3>Left Drawer</h3></template>
            <p>Slides in from the left edge.</p>
          </DesignComponent>
          <DesignComponent position="top">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-top-trigger" v-bind="binds">Top</button>
            </template>
            <template #title><h3>Top Drawer</h3></template>
            <p>Slides in from the top edge.</p>
          </DesignComponent>
          <DesignComponent position="bottom">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-bottom-trigger" v-bind="binds">Bottom</button>
            </template>
            <template #title><h3>Bottom Drawer</h3></template>
            <p>Slides in from the bottom edge.</p>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByTestId('drawer-left-trigger'))
await waitFor(async () => {
  const panel = document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
  await expect(panel).toBeInTheDocument()
  await expect(panel).toHaveClass('design-component--position--left')
})
await userEvent.keyboard('{Escape}')
await waitFor(async () => {
  const panel = document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
  await expect(panel).toBeNull()
})
      `
    },
    {
      id: 'DrawerVModel',
      name: {
        en: 'Two-way binding (v-model:open & v-model:modelOpen)',
        ru: 'Двусторонняя привязка (v-model:open и v-model:modelOpen)'
      },
      propsName: ['open', 'modelOpen'],
      setup: `
      const openState = ref(false)
      const modelOpenState = ref(false)
      return { openState, modelOpenState }
      `,
      template: `
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <button class="wiki-storybook-button" data-testid="open-vmodel" @click="openState = true">
            Open v-model:open ({{ openState }})
          </button>
          <button class="wiki-storybook-button" data-testid="open-model" @click="modelOpenState = true">
            Open v-model:modelOpen ({{ modelOpenState }})
          </button>

          <DesignComponent v-model:open="openState">
            <template #title><h3>Controlled Drawer (open)</h3></template>
            <p>Synced with v-model:open.</p>
            <template #footer="{ classesWindow }">
              <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="close-vmodel">Close</button>
            </template>
          </DesignComponent>

          <DesignComponent v-model:model-open="modelOpenState" position="left">
            <template #title><h3>Controlled Drawer (modelOpen)</h3></template>
            <p>Synced with v-model:modelOpen.</p>
            <template #footer="{ classesWindow }">
              <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="close-model">Close</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByTestId('open-vmodel'))
await waitFor(async () => {
  await expect(document.querySelector('.design-component[data-status="open"], .design-component[data-status="flash"]')).toBeInTheDocument()
})
await userEvent.keyboard('{Escape}')
await waitFor(async () => {
  await expect(canvas.getByTestId('open-vmodel')).toHaveTextContent('false')
})
      `
    },
    {
      id: 'DrawerBarsAndActions',
      name: {
        en: 'Header, footer, and divider control',
        ru: 'Шапка, подвал и управление разделителями'
      },
      propsName: ['divider'],
      template: `
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <DesignComponent :divider="true" bars-label="Cart summary" bars-description="2 items selected">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-divider-on" v-bind="binds">With divider</button>
            </template>
            <p>Body separated by header and footer dividers.</p>
            <template #footer="{ classesWindow }">
              <button :class="classesWindow.close" class="wiki-storybook-button">Checkout</button>
            </template>
          </DesignComponent>
          <DesignComponent :divider="false" bars-label="Filters">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="drawer-divider-off" v-bind="binds">Without divider</button>
            </template>
            <p>Minimal drawer without divider lines.</p>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByTestId('drawer-divider-off'))
await waitFor(async () => {
  const panel = document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
  await expect(panel).toBeInTheDocument()
  await expect(panel).not.toHaveClass('design-component--divider')
})
await userEvent.keyboard('{Escape}')
await waitFor(async () => {
  await expect(document.querySelector('.design-component[data-status="open"], .design-component[data-status="flash"]')).toBeNull()
})
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (NOT included in documentation)
    // =========================================================================
    {
      id: 'DrawerTestMethods',
      name: {
        en: 'Test: Exposed methods (open, getOpen)',
        ru: 'Тест: экспортируемые методы (open, getOpen)'
      },
      setup: `
      const drawerReference = ref<DrawerExposeType>()
      const statusText = ref('closed')
      const openDrawer = () => {
        drawerReference.value?.setOpen(true)
        statusText.value = drawerReference.value?.getOpen() ? 'open' : 'closed'
      }
      return { drawerReference, statusText, openDrawer }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" data-testid="expose-open" @click="openDrawer">Open via expose</button>
          <div class="wiki-storybook-card" data-testid="expose-status">{{ statusText }}</div>
          <DesignComponent ref="drawerReference">
            <template #title><h3>Exposed Drawer</h3></template>
            <p>Opened programmatically.</p>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByTestId('expose-open'))
await waitFor(async () => {
  await expect(document.querySelector('.design-component[data-status="open"], .design-component[data-status="flash"]')).toBeInTheDocument()
})
await userEvent.keyboard('{Escape}')
await waitFor(async () => {
  await expect(document.querySelector('.design-component[data-status="open"], .design-component[data-status="flash"]')).toBeNull()
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Drawer'} type={'drawer'}/>

<StorybookDescriptions componentName={'Drawer'} type={'positions'}/>
<Canvas of={Component.DrawerPositions}/>

<StorybookDescriptions componentName={'Drawer'} type={'vModel'}/>
<Canvas of={Component.DrawerVModel}/>

<StorybookDescriptions componentName={'Drawer'} type={'barsAndActions'}/>
<Canvas of={Component.DrawerBarsAndActions}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'bars'}/>
<StorybookDescriptions componentName={'Event'} type={'actions'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'open'}/>
<StorybookDescriptions componentName={'Expose'} type={'getOpen'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'control'}/>
<StorybookDescriptions componentName={'Slot'} type={'header'}/>
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<StorybookDescriptions componentName={'Slot'} type={'footer'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent position="right">
    <template #control="{ binds }">
      <button v-bind="binds">Open Drawer</button>
    </template>
    <p>Panel content</p>
  </DesignComponent>
</div>
    `,
    description: 'Edge-attached sliding panel extending ModalAbstract for side filters, mini-carts, and detail drawers with right/left/top/bottom positions and divider control.'
  }
}
