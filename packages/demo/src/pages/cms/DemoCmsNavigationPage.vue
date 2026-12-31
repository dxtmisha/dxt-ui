<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { GeoRef } from '@dxtmisha/functional'
import {
  Registry,
  Translate,
  TRANSLATE_GLOBAL_PREFIX
} from '@dxtmisha/functional-basic'

import { CmsNavigation } from '../../../../cms/src/components/CmsNavigation'
import { useCmsNavigation } from '../../../../cms/src/composables/useCmsNavigation'
import { useCmsSections } from '../../../../cms/src/composables/useCmsSections'
import { CmsNavigationGroup } from '../../../../cms/src/types/cmsNavigationTypes'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

defineOptions({
  name: 'DemoCmsNavigationPage'
})

const DEMO_TRANSLATIONS = {
  en: {
    'cms-demo-nav-dashboard': 'Dashboard',
    'cms-demo-nav-dashboard-short': 'Home',
    'cms-demo-nav-content': 'Content',
    'cms-demo-nav-users': 'Users',
    'cms-demo-nav-docs': 'Docs',
    'cms-demo-nav-settings': 'Settings',
    'cms-demo-nav-logout': 'Logout',
    'cms-demo-nav-analytics': 'Analytics'
  },
  ru: {
    'cms-demo-nav-dashboard': 'Панель',
    'cms-demo-nav-dashboard-short': 'Главная',
    'cms-demo-nav-content': 'Контент',
    'cms-demo-nav-users': 'Пользователи',
    'cms-demo-nav-docs': 'Документация',
    'cms-demo-nav-settings': 'Настройки',
    'cms-demo-nav-logout': 'Выход',
    'cms-demo-nav-analytics': 'Аналитика'
  }
} as const

Translate.addSyncByLocation({
  [TRANSLATE_GLOBAL_PREFIX]: DEMO_TRANSLATIONS.en,
  ru: DEMO_TRANSLATIONS.ru
})

const {
  navigationSelected,
  navigationCompact,
  navigationOpen,
  resetNavigation,
  toggleNavigationCompact,
  toggleNavigationOpen
} = useCmsNavigation()

const {
  sectionsListTop,
  sectionsListBottom,
  sectionsRoutes
} = useCmsSections()

const isMounted = ref<boolean>(true)
const hasAnalytics = ref<boolean>(false)
const hasInactive = ref<boolean>(false)
const activeLanguage = ref<'en' | 'ru'>('en')
const lastAction = ref<string>('none')

const routesSummary = computed<string>(() => {
  if (sectionsRoutes.value.length === 0) {
    return '[]'
  }

  return sectionsRoutes.value
    .map(route => `${String(route.name ?? '')}:${route.path}`)
    .join(', ')
})

const seedDefaultSections = (): void => {
  Registry.removeByGroup(CmsNavigationGroup.top)
  Registry.removeByGroup(CmsNavigationGroup.bottom)

  Registry.addList([
    {
      id: 'dashboard',
      group: CmsNavigationGroup.top,
      priority: 100,
      data: {
        label: 'cms-demo-nav-dashboard',
        labelShort: 'cms-demo-nav-dashboard-short',
        icon: 'dashboard',
        path: '/dashboard'
      },
      execute: () => {
        navigationSelected.value = 'dashboard'
        lastAction.value = 'execute:dashboard'
      }
    },
    {
      id: 'content',
      group: CmsNavigationGroup.top,
      priority: 80,
      data: {
        label: 'cms-demo-nav-content',
        icon: 'article',
        path: '/content'
      }
    },
    {
      id: 'users',
      group: CmsNavigationGroup.top,
      priority: 60,
      data: {
        label: 'cms-demo-nav-users',
        icon: 'group',
        path: '/users'
      },
      execute: () => {
        navigationSelected.value = 'users'
        lastAction.value = 'execute:users'
      }
    },
    {
      id: 'docs',
      group: CmsNavigationGroup.top,
      priority: 40,
      data: {
        label: 'cms-demo-nav-docs',
        icon: 'menu_book',
        href: 'https://example.com/docs'
      }
    },
    {
      id: 'settings',
      group: CmsNavigationGroup.bottom,
      priority: 20,
      data: {
        label: 'cms-demo-nav-settings',
        icon: 'settings',
        path: '/settings'
      }
    },
    {
      id: 'logout',
      group: CmsNavigationGroup.bottom,
      priority: 10,
      data: {
        label: 'cms-demo-nav-logout',
        icon: 'logout'
      },
      execute: () => {
        lastAction.value = 'execute:logout'
      }
    }
  ])

  hasAnalytics.value = false
  hasInactive.value = false
  navigationSelected.value = 'dashboard'
  lastAction.value = 'seeded:defaults'
}

const toggleAnalyticsSection = (): void => {
  if (hasAnalytics.value) {
    Registry.remove('analytics')
    hasAnalytics.value = false
    lastAction.value = 'removed:analytics'
    return
  }

  Registry.add({
    id: 'analytics',
    group: CmsNavigationGroup.top,
    priority: 90,
    data: {
      label: 'cms-demo-nav-analytics',
      icon: 'analytics',
      path: '/analytics'
    }
  })
  hasAnalytics.value = true
  lastAction.value = 'added:analytics'
}

const toggleInactiveSection = (): void => {
  if (hasInactive.value) {
    Registry.remove('hidden-secret')
    hasInactive.value = false
    lastAction.value = 'removed:inactive'
    return
  }

  Registry.add({
    id: 'hidden-secret',
    group: CmsNavigationGroup.top,
    priority: 95,
    isActive: () => false,
    data: {
      label: 'Hidden Secret',
      icon: 'lock',
      path: '/secret'
    }
  })
  hasInactive.value = true
  lastAction.value = 'added:inactive'
}

const clearSections = (): void => {
  Registry.removeByGroup(CmsNavigationGroup.top)
  Registry.removeByGroup(CmsNavigationGroup.bottom)
  hasAnalytics.value = false
  hasInactive.value = false
  lastAction.value = 'cleared:all'
}

const handleResetState = (): void => {
  resetNavigation()
  lastAction.value = 'resetNavigation()'
}

const switchLanguage = (language: 'en' | 'ru'): void => {
  GeoRef.set(language)
  activeLanguage.value = language
  lastAction.value = `language:${language}`
}

seedDefaultSections()

onUnmounted(() => {
  Registry.removeByGroup(CmsNavigationGroup.top)
  Registry.removeByGroup(CmsNavigationGroup.bottom)
})
</script>

<template>
  <D1Page label="CmsNavigation">
    <D1Section description="Interactive visual testing page for @dxtmisha/cms CmsNavigation, useCmsNavigation, and useCmsSections">
      <D1Group label="Interactive Navigation Panel">
        <DemoBox
          class="demo-cms-navigation__stage"
          data-testid="cms-navigation-demo-stage"
        >
          <CmsNavigation v-if="isMounted" />
        </DemoBox>

        <DemoFlex>
          <D1Button
            label="Toggle Compact"
            size="sm"
            outline
            data-testid="btn-toggle-compact"
            @click="toggleNavigationCompact"
          />
          <D1Button
            label="Toggle Mobile Drawer"
            size="sm"
            outline
            data-testid="btn-toggle-open"
            @click="toggleNavigationOpen"
          />
          <D1Button
            label="Select Dashboard"
            size="sm"
            outline
            data-testid="btn-select-dashboard"
            @click="navigationSelected = 'dashboard'"
          />
          <D1Button
            label="Select Settings"
            size="sm"
            outline
            data-testid="btn-select-settings"
            @click="navigationSelected = 'settings'"
          />
          <D1Button
            label="Reset State"
            size="sm"
            outline
            data-testid="btn-reset-navigation"
            @click="handleResetState"
          />
        </DemoFlex>

        <DemoFlex>
          <DemoValue label="selected" :value="navigationSelected ?? 'undefined'" data-testid="val-selected" />
          <DemoValue label="compact" :value="String(navigationCompact)" data-testid="val-compact" />
          <DemoValue label="open" :value="String(navigationOpen)" data-testid="val-open" />
          <DemoValue label="top items" :value="String(sectionsListTop.length)" data-testid="val-top-count" />
          <DemoValue label="bottom items" :value="String(sectionsListBottom.length)" data-testid="val-bottom-count" />
          <DemoValue label="routes" :value="routesSummary" data-testid="val-routes" />
          <DemoValue label="last action" :value="lastAction" data-testid="val-action" />
        </DemoFlex>
      </D1Group>

      <D1Group label="Dynamic Registry Sections">
        <DemoFlex>
          <D1Button
            :label="hasAnalytics ? 'Remove Analytics (priority 90)' : 'Add Analytics (priority 90)'"
            size="sm"
            outline
            data-testid="btn-toggle-analytics"
            @click="toggleAnalyticsSection"
          />
          <D1Button
            :label="hasInactive ? 'Remove Inactive Entry' : 'Add Inactive Entry (isActive: false)'"
            size="sm"
            outline
            data-testid="btn-toggle-inactive"
            @click="toggleInactiveSection"
          />
          <D1Button
            label="Clear All Sections"
            size="sm"
            outline
            data-testid="btn-clear-sections"
            @click="clearSections"
          />
          <D1Button
            label="Restore Default Sections"
            size="sm"
            outline
            data-testid="btn-restore-sections"
            @click="seedDefaultSections"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Localization & Lifecycle">
        <DemoFlex>
          <D1Button
            label="Language: EN"
            size="sm"
            :outline="activeLanguage !== 'en'"
            data-testid="btn-lang-en"
            @click="switchLanguage('en')"
          />
          <D1Button
            label="Language: RU"
            size="sm"
            :outline="activeLanguage !== 'ru'"
            data-testid="btn-lang-ru"
            @click="switchLanguage('ru')"
          />
          <D1Button
            :label="isMounted ? 'Unmount CmsNavigation' : 'Mount CmsNavigation'"
            size="sm"
            outline
            data-testid="btn-toggle-mount"
            @click="isMounted = !isMounted"
          />
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-cms-navigation {
  &__stage {
    position: relative;
    min-height: 440px;
  }
}
</style>
