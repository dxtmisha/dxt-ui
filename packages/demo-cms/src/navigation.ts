import { CmsNavigationGroup, type CmsNavigationItemData } from '@dxtmisha/cms'
import { Registry, type RegistryItem } from '@dxtmisha/functional-basic'

import HomePage from './pages/HomePage.vue'

/**
 * Demo sections of the left menu. Every section renders the CMS page, as the demo has no section screens yet.
 *
 * Демонстрационные разделы левого меню. Каждый раздел показывает страницу CMS, так как экранов разделов в демо пока нет.
 */
export const sections: RegistryItem<CmsNavigationItemData>[] = [
  {
    id: 'home',
    group: CmsNavigationGroup.top,
    priority: 100,
    data: { label: 'Dashboard', icon: 'dashboard', to: '/', component: HomePage }
  },
  {
    id: 'users',
    group: CmsNavigationGroup.top,
    priority: 80,
    data: { label: 'Users', icon: 'group', to: '/users', component: HomePage }
  },
  {
    id: 'roles',
    group: CmsNavigationGroup.top,
    priority: 60,
    data: { label: 'Roles', icon: 'badge', to: '/roles', component: HomePage }
  },
  {
    id: 'permissions',
    group: CmsNavigationGroup.top,
    priority: 40,
    data: { label: 'Permissions', icon: 'key', to: '/permissions', component: HomePage }
  },
  {
    id: 'settings',
    group: CmsNavigationGroup.bottom,
    priority: 20,
    data: { label: 'Settings', icon: 'settings', to: '/settings', component: HomePage }
  }
]

/**
 * Adds the demo sections to the CMS menu.
 *
 * Добавляет демонстрационные разделы в меню CMS.
 */
export function initNavigation(): void {
  Registry.addList(sections)
}
