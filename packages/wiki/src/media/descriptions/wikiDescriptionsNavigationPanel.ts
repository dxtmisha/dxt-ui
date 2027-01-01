import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for NavigationPanel component properties
 *
 * Описания свойств компонента NavigationPanel
 */
export const wikiDescriptionsNavigationPanel: StorybookComponentsDescriptionItem = {
  name: 'NavigationPanel',
  description: {
    en: 'Side navigation panel with full and compact views, top and bottom menu lists and additional menus',
    ru: 'Боковая панель навигации с полным и компактным видом, верхним и нижним списками меню и дополнительными меню'
  },
  render: `
    <div style="height: 480px;">
      <DesignComponent
        v-bind="args"
        :list-top="args.listTop ?? [
          { label: 'Home', value: 'home', icon: 'home' },
          { label: 'Messages', value: 'messages', icon: 'mail' },
          { label: 'Favorites', value: 'favorites', icon: 'favorite' },
          { label: 'Documents', value: 'documents', icon: 'description' }
        ]"
        :list-bottom="args.listBottom ?? [
          { label: 'Settings', value: 'settings', icon: 'settings' },
          { label: 'Help', value: 'help', icon: 'help' }
        ]"
        :selected="args.selected ?? 'home'"
      />
    </div>
  `,
  play: `
const panel = canvasElement.querySelector('.design-component')
await expect(panel).toBeInTheDocument()
await expect(panel).toHaveTextContent('Home')
await expect(panel).toHaveTextContent('Settings')
  `
}
