<script setup lang="ts">
import { computed } from 'vue'
import { ComponentStorageOutlet, useTranslateRef } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { useCmsNavigation } from '../composables/useCmsNavigation'
import { useCmsUser } from '../composables/useCmsUser'
import { CmsIcon } from '../classes/CmsIcon'
import { CMS_GLOBAL_DEFAULTS } from '../functions/initCms/initCmsGlobal'

import CmsThemeSwitch from '../components/CmsThemeSwitch/CmsThemeSwitch.vue'
import CmsLayoutDefault from '../layout/CmsLayoutDefault.vue'

import { CmsGlobalKey } from '../types/cmsInitTypes'

defineOptions({
  name: 'CmsPage'
})

const { userItem } = useCmsUser()

const { navigationOpen, toggleNavigationOpen } = useCmsNavigation()

const translate = useTranslateRef([
  'cms-auth-already_authenticated',
  'cms-navigation-open'
] as const)

/** Page title resolved from `GlobalServer` / Заголовок страницы из `GlobalServer` */
const title = GlobalServer.get(CmsGlobalKey.title, CMS_GLOBAL_DEFAULTS[CmsGlobalKey.title])

/** Authenticated user display name or email / Отображаемое имя или email авторизованного пользователя */
const userLabel = computed(() => userItem.value.getFullName() || userItem.value.getEmail() || '')
</script>

<template>
  <CmsLayoutDefault>
    <main class="cms-page">
      <header class="cms-page__header">
        <ComponentStorageOutlet
          name="button-text"
          class="cms-page__menu"
          :aria-label="translate['cms-navigation-open']"
          :aria-expanded="navigationOpen"
          :props="{
            icon: CmsIcon.get('menu')
          }"
          @click="toggleNavigationOpen(true)"
        />

        <ComponentStorageOutlet
          v-if="title"
          name="header"
          class="cms-page__title"
          :props="{
            label: title
          }"
        />

        <CmsThemeSwitch class="cms-page__theme" />
      </header>

      <section class="cms-page__content">
        <ComponentStorageOutlet
          name="surface-card"
          class="cms-page__card"
        >
          <ComponentStorageOutlet
            name="alert-success"
            class="cms-page__status"
            :props="{
              label: translate['cms-auth-already_authenticated'],
              description: userLabel
            }"
          />
        </ComponentStorageOutlet>
      </section>
    </main>
  </CmsLayoutDefault>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.cms-page {
  display: flex;
  flex-direction: column;
  gap: var(--cms-page-gap);
  flex: 1 1 0;
  padding-block: var(--cms-page-padding-block);
  padding-inline: var(--cms-page-padding-inline);
  box-sizing: border-box;

  &__header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--cms-header-gap);
  }

  // The side menu is a drawer below this width, so it needs a button to open it
  &__menu {
    flex: none;

    @include ui.mediaMinWidth('md') {
      display: none;
    }
  }

  &__title {
    flex: 1 1 auto;
  }

  &__theme {
    flex: none;
    margin-inline-start: auto;
    white-space: nowrap;
  }

  &__content {
    display: flex;
    justify-content: center;
    align-items: flex-start;
  }

  &__card {
    width: 100%;
    max-width: var(--cms-card-max-width);
  }
}
</style>
